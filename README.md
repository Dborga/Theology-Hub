# Sacred Script Wisdom - Theology Hub

A comprehensive theological study platform for believers to deepen their faith through systematic study and spiritual reflection.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm (install with [nvm](https://github.com/nvm-sh/nvm#installing-and-updating))
- Supabase account and project

### Setup

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd sacred-script-wisdom
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env and add your Supabase credentials:
# VITE_SUPABASE_URL=your_supabase_project_url
# VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

4. **Start development server**
```bash
npm run dev
```

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Library**: shadcn/ui + Tailwind CSS  
- **Backend**: Supabase (Authentication, Database, Storage)
- **Routing**: React Router v6
- **State Management**: React Context API
- **Forms**: React Hook Form + Zod validation
- **Notifications**: Sonner (toast notifications)

## 🔒 Security & Environment Variables

This project uses environment variables to secure sensitive configuration:

- `VITE_SUPABASE_URL` - Your Supabase project URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Your Supabase publishable (anon) key

**Important Security Notes:**
- Never commit `.env` files to version control
- The publishable key is safe for client-side use (protected by RLS policies)
- All sensitive data is handled by Supabase's Row Level Security

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── contexts/           # React Context providers (Auth, etc.)
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations (Supabase)
├── lib/                # Utility functions
├── pages/              # Route components
└── services/           # API services and business logic

supabase/
├── config.toml         # Supabase configuration (gitignored)
├── migrations/         # Database migrations
└── functions/          # Edge functions
```

## 🚀 Deployment

### Environment Setup
1. Set up environment variables in your hosting platform
2. Ensure Supabase RLS policies are properly configured
3. Deploy using your preferred platform (Vercel, Netlify, etc.)

### Build Production
```bash
npm run build
```

## 🔐 Authentication & Authorization

- User authentication via Supabase Auth
- Row Level Security (RLS) policies protect user data
- Session management with automatic token refresh
- Protected routes for authenticated users only

## 📱 Features

- **User Authentication**: Secure sign up/sign in with email
- **Study Plans**: Create and manage personal theological study plans
- **Scripture Explorer**: Browse and study biblical texts
- **Prayer Journal**: Private space for spiritual reflection
- **Responsive Design**: Optimized for desktop and mobile
- **Legal Compliance**: Privacy policy, terms of service, cookie policy

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Ensure environment variables are not committed
5. Submit a pull request

## 📞 Contact

- Email: yeshuathelight@yahoo.com
- Instagram: [@yeshualordofhosts](https://www.instagram.com/yeshualordofhosts)
- TikTok: [@yeshuathelight](https://www.tiktok.com/@yeshuathelight)

## 📄 License

This project is private and proprietary.

---

**© 2025 Theology Hub** - Empowering believers through systematic theological study
