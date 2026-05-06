# 🚀 SIMPLE SETUP GUIDE FOR BEGINNERS

Follow these steps **exactly** to get your website live!

---

## 📋 PART 1: Set Up Supabase (10 minutes)

### Step 1: Go to Supabase
1. Open: https://supabase.com
2. Click "Start your project" or "Sign In"
3. Sign in with GitHub (recommended) or email

### Step 2: Create New Project
1. Click "+ New Project"
2. Fill in:
   - **Name:** gaganhost (or any name)
   - **Database Password:** Create a strong password (save it!)
   - **Region:** Choose closest to you
3. Click "Create new project"
4. Wait 2-3 minutes for setup

### Step 3: Get Your API Keys
1. Click "Settings" (⚙️) in left sidebar
2. Click "API"
3. **COPY THESE TWO VALUES:**
   - **Project URL:** `https://xxxxx.supabase.co`
   - **anon public:** `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

⚠️ **DO NOT copy the "service_role" key!** Only use "anon public"

### Step 4: Run Database Setup
1. Click "SQL Editor" in left sidebar
2. Click "+ New query"
3. Copy ALL content from `supabase-schema.sql` file
4. Paste into the editor
5. Click "Run" or press Ctrl+Enter
6. You should see "Success. No rows returned"

### Step 5: Create Storage Bucket
1. Click "Storage" in left sidebar
2. Click "New bucket"
3. Name: `project-files`
4. **Public bucket:** OFF (keep it private)
5. Click "Create bucket"

### Step 6: Set Up Google Login
1. Click "Authentication" in left sidebar
2. Click "Providers"
3. Find "Google" and click it
4. Toggle "Enable" to ON
5. You'll need Google credentials (see below)

#### Get Google Credentials:
1. Go to: https://console.cloud.google.com/
2. Create new project (or select existing)
3. Search "OAuth consent screen" → Create
4. Fill in app name, email
5. Add your email as test user
6. Go to "Credentials" → Create Credentials → OAuth Client ID
7. Application type: Web application
8. Authorized redirect URIs: Add this:
   ```
   https://YOUR-PROJECT-ID.supabase.co/auth/v1/callback
   ```
   (Replace YOUR-PROJECT-ID with your actual Supabase project ID)
9. Copy "Client ID" and "Client Secret"
10. Paste them in Supabase Google Provider settings
11. Click "Save"

### Step 7: Update Your Admin Email
1. Open `src/lib/supabase.ts` file
2. Find this line:
   ```typescript
   export const ALLOWED_ADMIN_EMAILS = ['your-email@gmail.com']
   ```
3. Change to YOUR Gmail:
   ```typescript
   export const ALLOWED_ADMIN_EMAILS = ['your-actual-email@gmail.com']
   ```

---

## 📋 PART 2: Update .env File (2 minutes)

### Step 1: Open .env File
1. Open the `.env` file in your project

### Step 2: Add Your Keys
Replace the placeholder values:

```env
VITE_SUPABASE_URL=https://YOUR-ACTUAL-PROJECT-ID.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...YOUR-ACTUAL-KEY
```

### Step 3: Save the File

---

## 📋 PART 3: Test Locally (3 minutes)

### Step 1: Install Dependencies
Open terminal in your project folder:

```bash
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

### Step 3: Open in Browser
1. Open: http://localhost:5173
2. Click "DASHBOARD" button
3. Click "Continue with Google"
4. Login with YOUR email (the one you added to ALLOWED_ADMIN_EMAILS)
5. You should see the dashboard!

---

## 📋 PART 4: Deploy to Vercel (10 minutes)

### Step 1: Push to GitHub

```bash
# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "My GaganHost website"

# Create repo on GitHub.com first, then:
git remote add origin https://github.com/YOUR-USERNAME/gaganhost.git
git push -u origin main
```

### Step 2: Deploy on Vercel

1. Go to: https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your "gaganhost" repository
5. Click "Import"

### Step 3: Add Environment Variables

On the Vercel deploy page:

1. Click "Environment Variables"
2. Add these:

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase URL |
| `VITE_SUPABASE_ANON_KEY` | Your anon key |

3. Click "Deploy"

### Step 4: Wait for Deploy
- Wait 1-2 minutes
- You'll see "🎉 Congratulations!"
- Click your project URL

### Step 5: Test Live Site
1. Open your Vercel URL
2. Click "DASHBOARD"
3. Login with Google
4. It should work!

---

## 📋 PART 5: Add Custom Domain (Optional - 5 minutes)

### Step 1: Buy Domain (if you don't have one)
- Go to: namecheap.com or godaddy.com
- Buy: `gaganhost.com` (or similar)

### Step 2: Add to Vercel
1. Vercel → Project Settings → Domains
2. Add: `gaganhost.com`
3. Add: `www.gaganhost.com`

### Step 3: Update DNS
In your domain provider (Namecheap/GoDaddy):

```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### Step 4: Wait
DNS takes 24-48 hours to propagate (usually faster)

---

## ✅ CHECKLIST

Copy this and check off as you complete:

```
SUPABASE SETUP:
□ Created Supabase account
□ Created new project
□ Copied Project URL
□ Copied anon public key (NOT secret!)
□ Ran supabase-schema.sql in SQL Editor
□ Created storage bucket "project-files"
□ Set up Google OAuth provider
□ Updated ALLOWED_ADMIN_EMAILS with my Gmail

LOCAL TESTING:
□ Created .env file with correct keys
□ Ran npm install
□ Ran npm run dev
□ Tested login locally
□ Dashboard works!

DEPLOYMENT:
□ Pushed code to GitHub
□ Created Vercel account
□ Imported project in Vercel
□ Added environment variables
□ Deployed successfully
□ Tested live site

OPTIONAL:
□ Bought domain name
□ Added domain to Vercel
□ Updated DNS records
□ Domain is working
```

---

## 🆘 TROUBLESHOOTING

### "Login doesn't work"
- Check Google OAuth is enabled in Supabase
- Make sure your email is in ALLOWED_ADMIN_EMAILS
- Check redirect URI in Google Cloud Console

### "Projects don't load"
- Check .env file has correct keys
- Make sure you ran the SQL file
- Check browser console for errors

### "Build fails on Vercel"
- Make sure `npm run build` works locally first
- Check environment variables are set in Vercel

### "404 Error"
- Wait a few minutes after deploy
- Try redeploying in Vercel

---

## 📞 NEED HELP?

1. Check browser console (F12) for errors
2. Check Supabase logs (Dashboard → Logs)
3. Check Vercel logs (Dashboard → Deployments)

---

## 🎉 YOU'RE DONE!

Once everything is set up:
- Your portfolio is live at: `your-project.vercel.app`
- Dashboard is at: `your-project.vercel.app/dashboard`
- You can upload projects from the dashboard
- Each project gets a subdomain

**Congratulations! 🎊**
