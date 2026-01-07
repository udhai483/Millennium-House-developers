import { NextRequest, NextResponse } from 'next/server';
import { verifyCaptcha } from '@/lib/captcha';

// Edge Runtime for better performance
export const runtime = 'edge';

// Rate limiting store (in-memory, for production use Redis/Database)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

/**
 * Inquiry Form API Route
 * Handles form submissions and sends email notifications
 * 
 * Features:
 * - Edge runtime for faster response
 * - Rate limiting (5 requests per 15 minutes per IP)
 * - Audit logging
 * - Email validation
 * 
 * For production deployment:
 * 1. Add email service (SendGrid, AWS SES, Resend, etc.)
 * 2. Add database storage (MongoDB, PostgreSQL, etc.)
 * 3. Set up environment variables
 * 4. Replace in-memory rate limiting with Redis
 */

interface InquiryData {
  name: string;
  email: string;
  phone: string;
  inquiryType: string;
  userType: string;
  location: string;
  propertyType: string;
  budget?: string;
  message?: string;
  consent: boolean;
  captchaToken?: string; // reCAPTCHA token
}

// Validation function
function validateInquiryData(data: InquiryData): { valid: boolean; error?: string } {
  // Required field validation
  if (!data.name || data.name.trim().length < 2) {
    return { valid: false, error: 'Valid name is required' };
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email || !emailRegex.test(data.email)) {
    return { valid: false, error: 'Valid email address is required' };
  }

  // Phone validation
  const phoneRegex = /^[\d\s\-\+\(\)]+$/;
  if (!data.phone || !phoneRegex.test(data.phone)) {
    return { valid: false, error: 'Valid phone number is required' };
  }

  // Dropdown validations
  if (!data.inquiryType) {
    return { valid: false, error: 'Inquiry type is required' };
  }
  if (!data.userType) {
    return { valid: false, error: 'User type is required' };
  }
  if (!data.location) {
    return { valid: false, error: 'Location is required' };
  }
  if (!data.propertyType) {
    return { valid: false, error: 'Property type is required' };
  }

  // Consent validation
  if (!data.consent) {
    return { valid: false, error: 'Consent is required' };
  }

  return { valid: true };
}

// Format data for email
function formatEmailBody(data: InquiryData): string {
  return `
New Property Inquiry - Millennium Housing Developers

CONTACT INFORMATION:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name:           ${data.name}
Email:          ${data.email}
Phone:          ${data.phone}

INQUIRY DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Inquiry Type:   ${data.inquiryType}
User Type:      ${data.userType}
Location:       ${data.location}
Property Type:  ${data.propertyType}
Budget:         ${data.budget || 'Not specified'}

${data.message ? `MESSAGE:\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n${data.message}\n` : ''}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Submitted: ${new Date().toLocaleString('en-US', { timeZone: 'Asia/Colombo' })}
IP Address: [To be captured from request]

This inquiry was submitted through the MHD Premium Homes website.
Please respond within 24 hours.
  `.trim();
}

// Rate limiting helper
function checkRateLimit(ip: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const limit = 5; // 5 requests
  const windowMs = 15 * 60 * 1000; // 15 minutes
  
  const userLimit = rateLimitMap.get(ip);
  
  if (!userLimit || now > userLimit.resetTime) {
    // New window or expired window
    rateLimitMap.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: limit - 1 };
  }
  
  if (userLimit.count >= limit) {
    return { allowed: false, remaining: 0 };
  }
  
  userLimit.count++;
  return { allowed: true, remaining: limit - userLimit.count };
}

// Audit logging helper
function logAudit(action: string, data: any, ip: string) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    action,
    ip,
    userAgent: data.userAgent || 'unknown',
    details: data,
  };
  
  // In production, send to logging service (DataDog, LogRocket, etc.)
  console.log('[AUDIT]', JSON.stringify(logEntry));
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 
               request.headers.get('x-real-ip') || 
               'unknown';
    
    // Check rate limit
    const rateLimit = checkRateLimit(ip);
    if (!rateLimit.allowed) {
      logAudit('RATE_LIMIT_EXCEEDED', { ip }, ip);
      return NextResponse.json(
        { error: 'Too many requests. Please try again in 15 minutes.' },
        { 
          status: 429,
          headers: {
            'X-RateLimit-Limit': '5',
            'X-RateLimit-Remaining': '0',
            'X-RateLimit-Reset': new Date(Date.now() + 15 * 60 * 1000).toISOString(),
          }
        }
      );
    }
    
    // Parse request body
    const data: InquiryData = await request.json();

    // Verify reCAPTCHA if token provided
    if (data.captchaToken) {
      const captchaResult = await verifyCaptcha(data.captchaToken, 'inquiry_submit');
      if (!captchaResult.success) {
        logAudit('CAPTCHA_FAILED', { 
          error: captchaResult.error, 
          score: captchaResult.score 
        }, ip);
        return NextResponse.json(
          { error: 'Security verification failed. Please try again.' },
          { status: 400 }
        );
      }
      logAudit('CAPTCHA_VERIFIED', { score: captchaResult.score }, ip);
    }

    // Validate data
    const validation = validateInquiryData(data);
    if (!validation.valid) {
      logAudit('VALIDATION_FAILED', { error: validation.error, data }, ip);
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
    }

    // Log successful inquiry submission
    logAudit('INQUIRY_SUBMITTED', {
      name: data.name,
      email: data.email,
      inquiryType: data.inquiryType,
      userType: data.userType,
      location: data.location,
    }, ip);

    console.log('New Inquiry Received:', {
      name: data.name,
      email: data.email,
      inquiryType: data.inquiryType,
      timestamp: new Date().toISOString(),
      ip,
    });

    // TODO: For production, implement one or more of these:
    
    // Option 1: Send Email Notification (Recommended for immediate use)
    // Uncomment and configure when ready to deploy:
    /*
    await sendEmail({
      to: process.env.INQUIRY_EMAIL || 'inquiries@mhdplc.com',
      from: process.env.FROM_EMAIL || 'noreply@mhdplc.com',
      subject: `New Inquiry: ${data.inquiryType} - ${data.name}`,
      text: formatEmailBody(data),
      replyTo: data.email,
    });
    */

    // Option 2: Save to Database (Recommended for data persistence)
    /*
    await db.inquiries.create({
      data: {
        ...data,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown',
        submittedAt: new Date(),
        status: 'pending',
      },
    });
    */

    // Option 3: Send to CRM/Marketing Platform
    /*
    await sendToCRM({
      contact: {
        name: data.name,
        email: data.email,
        phone: data.phone,
      },
      customFields: {
        inquiryType: data.inquiryType,
        userType: data.userType,
        location: data.location,
        propertyType: data.propertyType,
        budget: data.budget,
      },
    });
    */

    // Option 4: Send to Slack/Discord for instant notifications
    /*
    await sendSlackNotification({
      channel: '#property-inquiries',
      text: formatEmailBody(data),
    });
    */

    // For development/testing: Just log and return success
    console.log('Inquiry Email Body:\n', formatEmailBody(data));

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry submitted successfully',
        inquiryId: `INQ-${Date.now()}`, // In production, use database-generated ID
      },
      { 
        status: 200,
        headers: {
          'X-RateLimit-Limit': '5',
          'X-RateLimit-Remaining': String(rateLimit.remaining),
        }
      }
    );

  } catch (error) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown';
    logAudit('ERROR', { error: String(error) }, ip);
    console.error('Error processing inquiry:', error);
    
    return NextResponse.json(
      {
        error: 'Failed to process inquiry. Please try again later.',
        details: process.env.NODE_ENV === 'development' ? String(error) : undefined,
      },
      { status: 500 }
    );
  }
}

// Prevent GET requests
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  );
}
