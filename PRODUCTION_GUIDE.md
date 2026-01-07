# Production Deployment Guide - Millennium Housing Developers

## 🚀 Production Readiness Checklist

### ✅ What's Already Production-Ready

1. **Frontend Components** - Fully functional and responsive
2. **Form Validation** - Client-side and server-side validation
3. **API Routes** - RESTful API endpoints with error handling
4. **Responsive Design** - Mobile, tablet, and desktop optimized
5. **Professional UI/UX** - Modern design matching industry standards

### 🔧 Required Setup for Full Production

## Backend Integration Options

### Option 1: Email Notifications (Recommended - Easiest)

#### Using Resend (Recommended for Sri Lanka)

```bash
npm install resend
```

Create `.env.local`:
```env
RESEND_API_KEY=re_xxxxxxxxxxxxx
INQUIRY_EMAIL=inquiries@mhdplc.com
FROM_EMAIL=noreply@mhdplc.com
NEXT_PUBLIC_SITE_URL=https://www.mhdplc.com
```

Update `app/api/inquiry/route.ts`:
```typescript
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

// In the POST function, add:
await resend.emails.send({
  from: process.env.FROM_EMAIL!,
  to: process.env.INQUIRY_EMAIL!,
  subject: `New Inquiry: ${data.inquiryType} - ${data.name}`,
  text: formatEmailBody(data),
  replyTo: data.email,
});
```

**Setup Steps:**
1. Sign up at https://resend.com
2. Verify your domain (mhdplc.com)
3. Get API key from dashboard
4. Add to environment variables

**Cost:** Free for 3,000 emails/month, then $20/month for 50,000 emails

---

#### Alternative: SendGrid

```bash
npm install @sendgrid/mail
```

```typescript
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY!);

await sgMail.send({
  to: process.env.INQUIRY_EMAIL!,
  from: process.env.FROM_EMAIL!,
  subject: `New Inquiry: ${data.inquiryType} - ${data.name}`,
  text: formatEmailBody(data),
  replyTo: data.email,
});
```

**Cost:** Free for 100 emails/day, then paid plans

---

### Option 2: Database Storage (Recommended for Data Persistence)

#### Using Supabase (PostgreSQL)

```bash
npm install @supabase/supabase-js
```

Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=xxxxxxxxxxxxx
```

Create table in Supabase:
```sql
CREATE TABLE inquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  inquiry_type VARCHAR(100) NOT NULL,
  user_type VARCHAR(50) NOT NULL,
  location VARCHAR(100) NOT NULL,
  property_type VARCHAR(100) NOT NULL,
  budget VARCHAR(50),
  message TEXT,
  ip_address VARCHAR(50),
  user_agent TEXT,
  status VARCHAR(50) DEFAULT 'pending',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_inquiries_email ON inquiries(email);
CREATE INDEX idx_inquiries_created_at ON inquiries(created_at DESC);
CREATE INDEX idx_inquiries_status ON inquiries(status);
```

Update API route:
```typescript
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
);

// In POST function:
const { data: inquiry, error } = await supabase
  .from('inquiries')
  .insert([{
    name: data.name,
    email: data.email,
    phone: data.phone,
    inquiry_type: data.inquiryType,
    user_type: data.userType,
    location: data.location,
    property_type: data.propertyType,
    budget: data.budget,
    message: data.message,
    ip_address: request.headers.get('x-forwarded-for') || 'unknown',
    user_agent: request.headers.get('user-agent') || 'unknown',
    status: 'pending'
  }])
  .select()
  .single();
```

**Setup Steps:**
1. Sign up at https://supabase.com
2. Create new project
3. Create inquiries table (SQL above)
4. Get API keys from settings

**Cost:** Free tier: 500MB database, 2GB bandwidth/month

---

#### Alternative: MongoDB Atlas

```bash
npm install mongodb
```

Perfect for flexible schema and scaling.

---

### Option 3: Full Production Stack (Recommended)

**Combine Email + Database:**
- Database: Store all inquiries for reporting and CRM
- Email: Instant notifications to sales team
- SMS: Optional - Send SMS to urgent inquiries

---

## Environment Variables Setup

Create `.env.local` (development) and add to Vercel/hosting (production):

```env
# Email Service
RESEND_API_KEY=re_xxxxxxxxxxxxx
INQUIRY_EMAIL=inquiries@mhdplc.com
FROM_EMAIL=noreply@mhdplc.com

# Database (if using)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=xxxxxxxxxxxxx

# Site Configuration
NEXT_PUBLIC_SITE_URL=https://www.mhdplc.com
NODE_ENV=production

# Security
RATE_LIMIT_MAX_REQUESTS=5
RATE_LIMIT_WINDOW_MS=900000

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

---

## Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/mhdplc/premium-homes.git
   git push -u origin main
   ```

2. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Import GitHub repository
   - Add environment variables
   - Deploy (automatic builds on push)

**Pricing:** Free for hobby, $20/month for production

---

### Option 2: Netlify

Similar to Vercel, great for Next.js apps.

---

### Option 3: Self-Hosted (DigitalOcean, AWS, etc.)

For full control, requires server management.

---

## Security Enhancements for Production

### 1. Rate Limiting

```bash
npm install @upstash/ratelimit @upstash/redis
```

Add to API route:
```typescript
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(5, '15 m'),
});

// In POST function, before processing:
const identifier = request.headers.get('x-forwarded-for') || 'anonymous';
const { success } = await ratelimit.limit(identifier);

if (!success) {
  return NextResponse.json(
    { error: 'Too many requests. Please try again later.' },
    { status: 429 }
  );
}
```

### 2. CAPTCHA Protection

Add reCAPTCHA v3 to prevent spam:
```bash
npm install react-google-recaptcha-v3
```

### 3. HTTPS & Security Headers

In `next.config.js`:
```javascript
module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'origin-when-cross-origin' },
        ],
      },
    ];
  },
};
```

---

## Admin Dashboard (Optional but Recommended)

### Simple Admin Panel Options:

1. **Supabase Dashboard** - Built-in UI for viewing inquiries
2. **Custom Next.js Admin** - Build protected routes:
   ```
   /admin/inquiries
   /admin/analytics
   ```
3. **Retool** - No-code admin panel builder

---

## Testing Before Production

### 1. Test Form Locally
```bash
cd premium-homes
npm install
npm run dev
```
Visit: http://localhost:3000

### 2. Test Email Integration
```typescript
// Create test file: scripts/test-email.ts
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

async function test() {
  const result = await resend.emails.send({
    from: 'noreply@mhdplc.com',
    to: 'test@example.com',
    subject: 'Test Email',
    text: 'Email integration working!',
  });
  console.log(result);
}

test();
```

Run:
```bash
npx tsx scripts/test-email.ts
```

---

## Post-Launch Monitoring

### 1. Error Tracking
- **Sentry**: https://sentry.io (free tier available)
- Catches frontend and API errors
- Real-time alerts

### 2. Analytics
- **Google Analytics 4**: Free, comprehensive
- **Vercel Analytics**: Built-in, simple

### 3. Uptime Monitoring
- **UptimeRobot**: Free, checks site every 5 minutes
- **Pingdom**: Professional monitoring

---

## Quick Start for Production (30 Minutes)

1. **Setup Email** (10 min)
   - Sign up for Resend
   - Verify domain
   - Get API key

2. **Configure Environment** (5 min)
   - Add environment variables
   - Update API route with email code

3. **Deploy to Vercel** (10 min)
   - Connect GitHub repo
   - Add environment variables
   - Deploy

4. **Test Live** (5 min)
   - Submit test inquiry
   - Verify email received
   - Check form validation

---

## Support & Maintenance

### Recommended Team Access:
- **Technical Lead**: Full Vercel/GitHub access
- **Sales Manager**: Email notifications
- **Marketing Team**: Analytics access

### Backup Strategy:
- Database: Automated daily backups (Supabase built-in)
- Code: GitHub version control
- Email: Forward to multiple addresses

---

## Cost Estimate for Production

**Minimal Setup:**
- Vercel Hosting: $0 - $20/month
- Resend Email: $0 - $20/month
- Supabase Database: $0 - $25/month
- Domain (mhdplc.com): Already owned
**Total: $0 - $65/month**

**Recommended Setup:**
- Vercel Pro: $20/month
- Resend Pro: $20/month
- Supabase Pro: $25/month
- Sentry Errors: $0 (free tier)
- Analytics: $0 (Google Analytics)
**Total: $65/month**

---

## Next Steps

1. ✅ Code is production-ready
2. ⏳ Choose email service (Resend recommended)
3. ⏳ Setup environment variables
4. ⏳ Deploy to Vercel
5. ⏳ Test thoroughly
6. ⏳ Launch! 🚀

**The website is ready to deploy. You just need to add the email/database integration based on your preference.**
