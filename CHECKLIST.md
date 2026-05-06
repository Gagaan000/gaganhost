# ✅ DO THIS IN ORDER

**Check off each step as you complete it!**

---

## PART 1: SUPABASE (10 min)

- [ ] 1. Go to https://supabase.com
- [ ] 2. Sign up/Sign in with GitHub
- [ ] 3. Click "+ New Project"
- [ ] 4. Name it: `gaganhost`
- [ ] 5. Set database password (SAVE IT!)
- [ ] 6. Wait for project to create (2 min)
- [ ] 7. Go to Settings ⚙️ → API
- [ ] 8. Copy **Project URL**
- [ ] 9. Copy **anon public** key (NOT service_role!)
- [ ] 10. Go to SQL Editor
- [ ] 11. Click "+ New query"
- [ ] 12. Open `supabase-schema.sql` file
- [ ] 13. Copy all content
- [ ] 14. Paste in SQL Editor
- [ ] 15. Click "Run"
- [ ] 16. Go to Storage
- [ ] 17. Click "New bucket"
- [ ] 18. Name: `project-files`
- [ ] 19. Create bucket
- [ ] 20. Go to Authentication → Providers
- [ ] 21. Enable Google (do this later if complicated)

---

## PART 2: UPDATE FILES (3 min)

- [ ] 1. Open `.env` file
- [ ] 2. Paste your Project URL
- [ ] 3. Paste your anon key
- [ ] 4. Save `.env`
- [ ] 5. Open `src/lib/supabase.ts`
- [ ] 6. Change email to YOUR Gmail
- [ ] 7. Save file

---

## PART 3: TEST LOCALLY (3 min)

- [ ] 1. Open terminal
- [ ] 2. Run: `npm install`
- [ ] 3. Run: `npm run dev`
- [ ] 4. Open: http://localhost:5173
- [ ] 5. Click "DASHBOARD"
- [ ] 6. Try to login (may not work until Google OAuth is set up)
- [ ] 7. Check if site looks good

---

## PART 4: DEPLOY TO VERCEL (10 min)

- [ ] 1. Create GitHub account (if you don't have)
- [ ] 2. Create new repository on GitHub
- [ ] 3. Run in terminal:
  ```bash
  git init
  git add .
  git commit -m "My site"
  git remote add origin https://github.com/YOUR-USERNAME/REPO.git
  git push -u origin main
  ```
- [ ] 4. Go to https://vercel.com
- [ ] 5. Sign in with GitHub
- [ ] 6. Click "Add New Project"
- [ ] 7. Select your repo
- [ ] 8. Add environment variables:
  - [ ] VITE_SUPABASE_URL
  - [ ] VITE_SUPABASE_ANON_KEY
- [ ] 9. Click "Deploy"
- [ ] 10. Wait for deployment
- [ ] 11. Open your live URL
- [ ] 12. Test it works!

---

## PART 5: GOOGLE OAUTH (10 min)

**Only if login doesn't work:**

- [ ] 1. Go to https://console.cloud.google.com/
- [ ] 2. Create new project
- [ ] 3. Search "OAuth consent screen"
- [ ] 4. Create consent screen
- [ ] 5. Add your email as test user
- [ ] 6. Go to "Credentials"
- [ ] 7. Create OAuth Client ID
- [ ] 8. Type: Web application
- [ ] 9. Add redirect URI:
  ```
  https://YOUR-PROJECT-ID.supabase.co/auth/v1/callback
  ```
- [ ] 10. Copy Client ID and Secret
- [ ] 11. Go to Supabase → Authentication → Providers → Google
- [ ] 12. Paste Client ID and Secret
- [ ] 13. Save
- [ ] 14. Test login again

---

## 🎉 ALL DONE!

Your website is live! 

**URL:** `your-project.vercel.app`
**Dashboard:** `your-project.vercel.app/dashboard`

---

## 📸 SCREENSHOTS TO TAKE

Save these for reference:
1. Supabase API page (with keys)
2. Supabase SQL Editor (after running schema)
3. Vercel environment variables
4. Your live website URL

---

## 🆘 STUCK?

1. Check browser console (F12)
2. Check Vercel deployment logs
3. Check Supabase logs
4. Re-read SETUP_GUIDE.md

---

**Good luck! You got this! 💪**
