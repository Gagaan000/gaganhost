# GaganHost Deployment Guide

This guide walks you through deploying your GaganHost platform to production.

## 🎯 Quick Start Deployment

### Option 1: Vercel (Recommended)

**Step 1: Prepare Your Repository**
```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit"

# Push to GitHub
git remote add origin https://github.com/yourusername/gaganhost.git
git push -u origin main
```

**Step 2: Deploy to Vercel**
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Add environment variables (see below)
6. Click "Deploy"

**Step 3: Add Environment Variables in Vercel**
Go to Project Settings > Environment Variables:
```
VITE_SUPABASE_URL = https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY = your-anon-key
```

**Step 4: Configure Custom Domain (Optional)**
1. Go to Project Settings > Domains
2. Add your domain: `gaganhost.com`
3. Follow DNS configuration instructions
4. Add `www.gaganhost.com` as well

---

### Option 2: Netlify

**Step 1: Connect to Netlify**
1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" > "Import an existing project"
3. Connect your GitHub repository

**Step 2: Build Settings**
- Build command: `npm run build`
- Publish directory: `dist`

**Step 3: Environment Variables**
Add the same environment variables as Vercel.

---

## 🔐 Supabase Setup

### 1. Create Project
1. Go to [supabase.com](https://supabase.com)
2. Click "New Project"
3. Fill in project details
4. Wait for project to be created (~2 minutes)

### 2. Run Database Schema
1. Go to SQL Editor
2. Copy contents from `supabase-schema.sql`
3. Paste and run

### 3. Configure Google OAuth
1. Go to Authentication > Providers
2. Enable Google
3. Get credentials from Google Cloud Console:
   - Go to [console.cloud.google.com](https://console.cloud.google.com)
   - Create OAuth 2.0 Client ID
   - Authorized redirect URI: `https://YOUR-PROJECT-ID.supabase.co/auth/v1/callback`
4. Add Client ID and Client Secret to Supabase
5. Enable the provider

### 4. Create Storage Bucket
1. Go to Storage
2. Click "New Bucket"
3. Name: `project-files`
4. Public: false
5. Create

### 5. Set Storage Policies
Go to Storage > project-files > Policies:

**Policy 1: Allow authenticated users to upload**
```sql
Name: Authenticated users can upload
Operation: INSERT
Target roles: authenticated
Policy: true
```

**Policy 2: Allow public to read (for deployed projects)**
```sql
Name: Public can read
Operation: SELECT
Target roles: anon, authenticated
Policy: true
```

---

## 🌐 Subdomain Configuration (Advanced)

For wildcard subdomains like `project1.gaganhost.com`:

### DNS Setup

**Cloudflare:**
1. Go to DNS settings
2. Add record:
   - Type: A
   - Name: *
   - Content: Vercel's IP (76.76.21.21)
   - Proxy: Enabled

**Namecheap:**
1. Go to Advanced DNS
2. Add Host Record:
   - Host: *
   - Type: A Record
   - Value: 76.76.21.21

### Vercel Configuration

1. Go to Project Settings > Domains
2. Add wildcard domain: `*.gaganhost.com`
3. Vercel will provide DNS records
4. Add them to your DNS provider

### App-Level Subdomain Routing

Update your app to detect subdomains:

```javascript
// Get subdomain from hostname
const hostname = window.location.hostname
const subdomain = hostname.split('.')[0]

// If subdomain exists and is not 'www', load project
if (subdomain && subdomain !== 'www' && subdomain !== 'gaganhost') {
  // Load project content for this subdomain
}
```

---

## 🔒 Security Checklist

Before going live:

- [ ] Environment variables are set (not hardcoded)
- [ ] Google OAuth is configured
- [ ] Admin email whitelist is updated
- [ ] RLS policies are enabled on all tables
- [ ] Storage bucket is private
- [ ] HTTPS is enabled (automatic on Vercel)
- [ ] `.env` file is in `.gitignore`
- [ ] No sensitive data in GitHub

---

## 📊 Post-Deployment

### 1. Test Authentication
- Visit `/login`
- Click "Continue with Google"
- Verify only whitelisted emails can access dashboard

### 2. Test Project Upload
- Go to `/dashboard`
- Upload a test project (ZIP file)
- Verify it appears in projects list

### 3. Monitor Performance
- Use Vercel Analytics
- Set up Supabase query monitoring
- Check storage usage

---

## 🐛 Common Issues

### "Invalid API key"
- Check `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Ensure no trailing spaces
- Redeploy after changing env vars

### "OAuth callback error"
- Verify redirect URI in Google Cloud Console matches Supabase
- Check Google OAuth is enabled in Supabase

### "Storage upload failed"
- Verify storage bucket exists
- Check storage policies
- Ensure file size is within limits (50MB free tier)

### "Subdomain not working"
- Wait for DNS propagation (up to 48 hours)
- Check wildcard DNS record is correct
- Verify domain is added in Vercel

---

## 📈 Scaling Tips

### When you grow:

1. **Upgrade Supabase** - Pro plan for more resources
2. **Add CDN** - Vercel has built-in CDN
3. **Enable Caching** - Use React Query or SWR
4. **Add Analytics** - Vercel Analytics, Google Analytics
5. **Set Up Monitoring** - Sentry for error tracking
6. **Add CI/CD** - GitHub Actions for automated testing

---

## 🆘 Support

- Supabase Docs: [supabase.com/docs](https://supabase.com/docs)
- Vercel Docs: [vercel.com/docs](https://vercel.com/docs)
- React Docs: [react.dev](https://react.dev)
- Tailwind Docs: [tailwindcss.com](https://tailwindcss.com)

---

**Good luck with your deployment! 🚀**
