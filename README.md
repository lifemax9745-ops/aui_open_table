# AUI Open Table

AI-Powered Dinner Matching for Belonging. Built for the AUI Student Fulfilment Competition.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## The Pitch Demo Flow

For your final showcase on April 27, run the following sequence to wow the judges:

1. **Login (`/`)**: Show the clean, minimalist login designed specifically for `@aui.ma` emails.
2. **Profile Setup (`/setup`)**: Explain how we gather data on year, major, language, and social style to make the AI match better.
3. **Daily Opt-In (`/dashboard`)**: The core user action. Students pick 1 of 4 table types.
4. **Match Reveal (`/match`)**: The "Wow" moment. The staggered animation, the custom AI prompt, the countdown timer. This is the moment you win the competition.
5. **Reflection (`/reflection`)**: Quick 60-second feedback loop to prove this is a data-driven app.
6. **Admin Dashboard (`/admin`)**: Shows real-time metrics (use password `aui2026`). Proves to Student Affairs that this is manageable.

## Supabase Setup (Optional for Demo)

If you want to wire up the real database instead of using the demo mock flow:
1. Create a Supabase project at [supabase.com](https://supabase.com).
2. Copy the SQL from `supabase/schema.sql` and run it in the Supabase SQL Editor.
3. Update `src/lib/supabase.ts` with your Supabase URL and Anon Key.
4. Replace the `setTimeout` mock calls in the components with actual Supabase `insert` calls.

## Deployment to Vercel

1. Push this repository to GitHub.
2. Go to [Vercel](https://vercel.com/new).
3. Import your GitHub repository.
4. Vercel will automatically detect Next.js and build the project.
5. Add any necessary Environment Variables (like Supabase or OpenAI keys if you implemented them).
6. Click **Deploy**.

Good luck at the Final Showcase!
