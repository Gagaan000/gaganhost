# GaganHost - Personal Cloud Platform

A modern personal cloud platform for hosting and showcasing web projects. Built with React, Vite, Tailwind CSS, and Supabase.

## 🚀 Features

- **Portfolio Homepage** - Showcase your projects with a beautiful, animated landing page
- **Admin Dashboard** - Private dashboard for managing projects
- **Project Hosting** - Upload and deploy projects with subdomain support
- **Google OAuth** - Secure authentication with email whitelisting
- **Responsive Design** - Works on all devices
- **Modern UI** - Built with Tailwind CSS and smooth animations

## 🏗️ Architecture

```
gaganhost.com
│
├── Main Portfolio (gaganhost.com)
│   ├── Home
│   ├── About
│   ├── Projects
│   └── Contact
│
├── Admin Dashboard (gaganhost.com/dashboard)
│   ├── Overview
│   ├── Upload Project
│   ├── Manage Projects
│   └── Settings
│
└── Hosted Projects
    ├── project1.gaganhost.com
    ├── project2.gaganhost.com
    └── ...
```

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS 4
- **Backend**: Supabase (Database, Auth, Storage)
- **Routing**: React Router DOM
- **Icons**: Lucide React + Custom SVG
- **Hosting**: Vercel (recommended)

## 📋 Prerequisites

1. Node.js 18+ installed
2. Supabase account (free tier works)
3. Google OAuth credentials (for admin login)

## 🔧 Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Set Up Supabase

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Go to SQL Editor and run the `supabase-schema.sql` file
3. Go to Authentication > Providers and enable Google OAuth
4. Add your allowed admin email in `src/lib/supabase.ts`

### 3. Configure Environment Variables

Create a `.env` file in the root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these from:
- Supabase Dashboard > Settings > API

### 4. Set Up Google OAuth

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `https://your-project.supabase.co/auth/v1/callback`
6. In Supabase: Authentication > Providers > Google
7. Add Client ID and Client Secret

### 5. Set Up Storage

1. Go to Supabase Dashboard > Storage
2. Create a new bucket named `project-files`
3. Set it to private
4. Add policies for authenticated users to upload

### 6. Run Development Server

```bash
npm run dev
```

### 7. Build for Production

```bash
npm run build
```

## 🌐 Deployment (Vercel)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables in Vercel settings
5. Deploy!

### Subdomain Setup (Advanced)

For wildcard subdomains (`*.gaganhost.com`):

1. In your DNS provider, add a wildcard A record:
   ```
   *.gaganhost.com  →  Vercel's IP
   ```

2. In Vercel, add wildcard domain to your project

3. Update routing logic to handle subdomains

## 🔒 Security Features

- ✅ Google OAuth with email whitelisting
- ✅ Row Level Security (RLS) on database
- ✅ Environment variables for secrets
- ✅ HTTPS only (via Vercel)
- ✅ Private storage bucket for files

## 📁 Project Structure

```
src/
├── App.tsx              # Main app with routing
├── main.tsx             # Entry point
├── index.css            # Global styles
├── vite-env.d.ts        # TypeScript env types
├── contexts/
│   └── AuthContext.tsx  # Authentication context
├── lib/
│   └── supabase.ts      # Supabase client config
└── utils/
    └── cn.ts            # Class name utility
```

## 🚀 Phase 1 Features (Current)

- [x] Portfolio homepage with animations
- [x] Admin login with Google OAuth
- [x] Email whitelisting for admin access
- [x] Dashboard with project management
- [x] Project upload (ZIP files)
- [x] Project listing and display
- [x] Contact form

## 🎯 Phase 2 Features (Future)

- [ ] Automatic dependency detection
- [ ] Build process automation
- [ ] Custom domain support
- [ ] Analytics dashboard
- [ ] CI/CD integration
- [ ] Docker support for complex apps

## 📝 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_SUPABASE_URL` | Your Supabase project URL | Yes |
| `VITE_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |

## 🔐 Admin Email Configuration

Edit `src/lib/supabase.ts` to add allowed admin emails:

```typescript
export const ALLOWED_ADMIN_EMAILS = [
  'your-email@gmail.com',
  'another-admin@gmail.com'
]
```

## 🐛 Troubleshooting

### Login not working?
- Check Google OAuth is enabled in Supabase
- Verify redirect URIs are correct
- Ensure your email is in the allowed list

### Projects not showing?
- Run the SQL schema in Supabase
- Check RLS policies are set correctly
- Verify environment variables are set

### Upload failing?
- Check storage bucket exists
- Verify storage policies allow uploads
- Ensure file is a valid ZIP

## 📄 License

MIT License - feel free to use for your personal projects!

## 🤝 Contributing

This is a personal project template. Feel free to fork and customize for your needs.

---

**Built with ❤️ using React, Vite, Tailwind CSS, and Supabase**
