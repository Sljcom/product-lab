# VoiceJournal — App

> Journal by speaking. AI-powered voice-to-journal with mood tracking.

## Quick Start

### Prerequisites
- Node.js 20+
- npm 10+
- A Supabase project (free tier works)

### Setup

1. **Install dependencies:**
   ```bash
   cd projects/voicejournal/app
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   ```
   Edit `.env.local` with your Supabase credentials:
   - `VITE_SUPABASE_URL` — Your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` — Your Supabase anonymous key
   - `VITE_STRIPE_PUBLISHABLE_KEY` — (Optional) Stripe publishable key for payments

3. **Set up Supabase:**
   - Create a new Supabase project
   - Run the migration in `supabase/migrations/001_initial.sql` via the SQL editor
   - Enable Google OAuth in Supabase Auth settings (optional)
   - Deploy Edge Functions for AI features (see below)

4. **Run the development server:**
   ```bash
   npm run dev
   ```

### Supabase Edge Functions

For AI transcription and mood analysis (premium features):

1. Set environment secrets in your Supabase dashboard:
   - `OPENAI_API_KEY` — Your OpenAI API key
   - `STRIPE_SECRET_KEY` — Your Stripe secret key
   - `STRIPE_WEBHOOK_SECRET` — Your Stripe webhook signing secret

2. Deploy the edge functions:
   ```bash
   supabase functions deploy transcribe
   supabase functions deploy analyze-mood
   supabase functions deploy stripe-webhook
   ```

### Tech Stack

- **Frontend:** React 19, Vite 7, TypeScript 5.9, TailwindCSS 4
- **State:** Zustand (client), TanStack Query (server)
- **Backend:** Supabase (PostgreSQL, Auth, Edge Functions)
- **AI:** OpenAI Whisper (transcription), GPT-4o-mini (mood analysis)
- **Payments:** Stripe
- **Hosting:** Vercel (recommended)

### PWA

VoiceJournal is a Progressive Web App. To install:
1. Visit the deployed URL in a mobile browser
2. Tap "Add to Home Screen"
3. The app runs in standalone mode without browser chrome

Note: PWA icons (`public/icons/icon-192.png` and `icon-512.png`) need to be created before deployment.
