# ⚡ 5-MINUTE QUICK START

**For complete beginners - follow exactly!**

---

## 🔑 STEP 1: Get Supabase Keys (3 min)

1. Go to https://supabase.com/dashboard
2. Sign in (use GitHub)
3. Click your project (or create new one)
4. Click **Settings** (⚙️) → **API**
5. **COPY THESE:**
   - Project URL: `https://xxxxx.supabase.co`
   - **anon public**: `eyJhbG...` (long string)

⚠️ **Use ONLY "anon public" - NOT "service_role"!**

---

## 📝 STEP 2: Update .env File (1 min)

1. Open `.env` file in your project
2. Replace with YOUR values:

```env
VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...YOUR-KEY-HERE
```

3. Save file

---

## 👤 STEP 3: Add Your Email (1 min)

1. Open `src/lib/supabase.ts`
2. Find this line:
   ```
   export const ALLOWED_ADMIN_EMAILS = ['your-email@gmail.com']
   ```
3. Change to YOUR Gmail:
   ```
   export const ALLOWED_ADMIN_EMAILS = ['your-actual-gmail@gmail.com']
   ```
4. Save file

---

## 🧪 STEP 4: Test Locally (2 min)

Open terminal in project folder:

```bash
npm install
npm run dev
```

Open: http://localhost:5173

Click "DASHBOARD" → Login with Google

**If login works, you're ready to deploy!**

---

## 🚀 STEP 5: Deploy to Vercel (5 min)

### A) Push to GitHub

```bash
git init
git add .
git commit -m "My website"

# Create repo on GitHub.com first
git remote add origin https://github.com/YOUR-USERNAME/REPO-NAME.git
git push -u origin main
```

### B) Deploy on Vercel

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select your repo
5. **Add Environment Variables:**

| Name | Value |
|------|-------|
| `VITE_SUPABASE_URL` | Your Supabase URL |
| `VITE_SUPABASE_ANON_KEY` | Your anon key |

6. Click "Deploy"
7. Wait 1-2 minutes
8. Open your live URL!

---

## ✅ DONE!

Your site is now live at: `your-project.vercel.app`

---

## 📞 IF SOMETHING BREAKS

| Problem | Fix |
|---------|-----|
| Login fails | Check email in supabase.ts matches your Google account |
| Blank page | Check .env has correct keys |
| Build fails | Run `npm run build` locally first |

---

## 🎯 NEXT STEPS (After Deployment)

1. **Set up Google OAuth** in Supabase (for login to work on live site)
2. **Run SQL file** in Supabase SQL Editor
3. **Create storage bucket** named `project-files`

See `SETUP_GUIDE.md` for detailed instructions!
