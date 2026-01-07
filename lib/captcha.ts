/**
 * Google reCAPTCHA v3 Integration
 * 
 * Setup Instructions:
 * 1. Get reCAPTCHA keys from https://www.google.com/recaptcha/admin
 * 2. Add to environment variables:
 *    - NEXT_PUBLIC_RECAPTCHA_SITE_KEY (client-side)
 *    - RECAPTCHA_SECRET_KEY (server-side)
 * 3. Add reCAPTCHA script to layout.tsx
 */

/**
 * Verify reCAPTCHA token on server-side
 * @param token - Token received from client
 * @param action - Action name for verification
 * @returns Promise<{success: boolean, score?: number, error?: string}>
 */
export async function verifyCaptcha(
  token: string, 
  action: string = 'submit'
): Promise<{ success: boolean; score?: number; error?: string }> {
  const secretKey = process.env.RECAPTCHA_SECRET_KEY;

  if (!secretKey) {
    console.warn('RECAPTCHA_SECRET_KEY not configured - skipping verification');
    return { success: true }; // Skip in development
  }

  if (!token) {
    return { success: false, error: 'No reCAPTCHA token provided' };
  }

  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${secretKey}&response=${token}`,
    });

    const data = await response.json();

    if (!data.success) {
      return {
        success: false,
        error: 'reCAPTCHA verification failed',
      };
    }

    // Check score (0.0 to 1.0, higher is better)
    // Recommended threshold: 0.5
    const score = data.score || 0;
    if (score < 0.5) {
      return {
        success: false,
        score,
        error: 'Low reCAPTCHA score - possible bot',
      };
    }

    // Verify action matches
    if (data.action !== action) {
      return {
        success: false,
        error: 'reCAPTCHA action mismatch',
      };
    }

    return {
      success: true,
      score: data.score,
    };
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return {
      success: false,
      error: 'Failed to verify reCAPTCHA',
    };
  }
}

/**
 * Client-side: Execute reCAPTCHA and get token
 * Call this before form submission
 */
export async function getCaptchaToken(action: string = 'submit'): Promise<string | null> {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  if (!siteKey) {
    console.warn('NEXT_PUBLIC_RECAPTCHA_SITE_KEY not configured');
    return null;
  }

  try {
    // @ts-ignore - grecaptcha is loaded from script
    if (!window.grecaptcha) {
      console.error('reCAPTCHA script not loaded');
      return null;
    }

    // @ts-ignore
    const token = await window.grecaptcha.execute(siteKey, { action });
    return token;
  } catch (error) {
    console.error('Failed to get reCAPTCHA token:', error);
    return null;
  }
}
