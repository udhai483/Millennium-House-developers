# Quick Production Deployment (30 Minutes)

This guide will get your website production-ready in 30 minutes.

## Step 1: Setup Email Service (10 minutes)

### Using Resend (Recommended - Simplest)

1. **Sign up**: Go to https://resend.com and create account

2. **Install package**:
   ```bash
   cd premium-homes
   npm install resend
   ```

3. **Get API Key**:
   - Go to Resend Dashboard → API Keys
   - Create new API key
   - Copy it (starts with `re_`)

4. **Add email sending code** to `app/api/inquiry/route.ts`:

   ```typescript
   // Add at the top of the file
   import { Resend } from 'resend';
   
   const resend = new Resend(process.env.RESEND_API_KEY);
   
   // Inside the POST function, after validation, add this:
   try {
     await resend.emails.send({
       from: 'Premium Homes <noreply@mhdplc.com>',
       to: ['inquiries@mhdplc.com'], // Change to your actual email
       subject: `New ${data.inquiryType} Inquiry from ${data.name}`,
       text: formatEmailBody(data),
       replyTo: data.email,
     });
   } catch (emailError) {
     console.error('Email send failed:', emailError);
     // Continue even if email fails - you'll still get console log
   }
   ```

5. **Verify domain** (in Resend dashboard):
   - Add DNS records for mhdplc.com
   - Or use `onboarding@resend.dev` for testing

---

## Step 2: Deploy to Vercel (10 minutes)

### First Time Setup:

1. **Create GitHub repository**:
   ```bash
   cd "c:\codebase\Millenium House Developers PLC"
   git init
   git add .
   git commit -m "Production ready website"
   ```

2. **Push to GitHub**:
   - Create new repository at https://github.com/new
   - Name it: `mhd-premium-homes`
   - Run:
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/mhd-premium-homes.git
     git branch -M main
     git push -u origin main
     ```

3. **Deploy on Vercel**:
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - **Root Directory**: Select `premium-homes` folder
   - Add environment variables:
     - `RESEND_API_KEY` = your_resend_key
     - `INQUIRY_EMAIL` = inquiries@mhdplc.com
     - `FROM_EMAIL` = noreply@mhdplc.com
     - `NEXT_PUBLIC_SITE_URL` = https://your-site.vercel.app
   - Click "Deploy"

4. **Wait 2-3 minutes** for deployment

---

## Step 3: Configure Custom Domain (5 minutes)

In Vercel Dashboard:
1. Go to Project Settings → Domains
2. Add `www.mhdplc.com` and `mhdplc.com`
3. Update DNS records at your domain registrar:
   ```
   Type: A
   Name: @
   Value: 76.76.21.21

   Type: CNAME
   Name: www
   Value: cname.vercel-dns.com
   ```

---

## Step 4: Test Everything (5 minutes)

1. **Visit your live site**: https://your-site.vercel.app

2. **Test the inquiry form**:
   - Fill out all required fields
   - Submit
   - Check for success message
   - Check email inbox

3. **Test validation**:
   - Try submitting without consent
   - Try invalid email
   - Try empty required fields

4. **Test on mobile**:
   - Open site on phone
   - Test form submission
   - Check responsive design

---

## Troubleshooting

### Form submits but no email received?

**Check:**
1. Environment variables are set in Vercel
2. Resend API key is correct
3. Domain is verified in Resend
4. Check spam folder
5. Look at Vercel logs: Project → Logs

### Build fails on Vercel?

**Common fixes:**
```bash
# Locally test production build
cd premium-homes
npm run build

# Fix TypeScript errors if any
npm run type-check
```

### Email from wrong address?

Update the `from` field in the API route to use your verified domain.

---

## Alternative: Quick Test Mode

If you want to test without email setup first:

1. **Deploy without email**:
   - The form will work and log to console
   - You can check Vercel logs to see submissions

2. **Add email later**:
   - Just add environment variables in Vercel
   - Redeploy (automatic)

---

## Success Checklist

- [ ] Code pushed to GitHub
- [ ] Deployed to Vercel
- [ ] Environment variables configured
- [ ] Custom domain connected (if ready)
- [ ] Test form submission works
- [ ] Email notifications received
- [ ] Mobile responsive test passed
- [ ] All pages load correctly

---

## You're Live! 🚀

Your professional real estate website is now running in production.

**Next steps:**
- Share the URL with stakeholders
- Monitor inquiries through email
- Consider adding database (see PRODUCTION_GUIDE.md)
- Setup Google Analytics (optional)

**Support:**
- Check Vercel Dashboard for deployment logs
- Monitor email delivery in Resend dashboard
- Site automatically updates when you push to GitHub
