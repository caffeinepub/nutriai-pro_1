# Specification

## Summary
**Goal:** Build NutriAI Pro, a full-stack AI nutritionist platform with Internet Identity authentication, a Motoko backend for data persistence, and 14 pages covering the full nutrition management lifecycle.

**Planned changes:**

**Backend (Motoko):**
- Single main actor with Internet Identity authentication
- Per-principal storage for user profiles, meal plans, progress logs, shopping lists, and AI chat history
- CRUD functions for all data types; unauthenticated calls return empty/error responses

**Frontend Pages:**
- **Homepage:** Animated hero with headline, subheadline, dual CTAs; animated statistics strip; 3-step How It Works; feature highlights grid; testimonials carousel; trust badges
- **AI Consultation:** Multi-step intake form (4+ steps with progress bar) collecting health goals, dietary restrictions, allergies, activity level, age, weight, height; simulated AI nutrition summary (macros, caloric target, recommendations); saves to backend
- **Features:** 6+ illustrated feature cards with staggered scroll animations and mid-page CTA banner
- **Pricing:** Three plan tiers (Free, Pro, Premium) with monthly/annual billing toggle, discount badges, highlighted recommended plan, and FAQ accordion
- **User Dashboard (auth-protected):** Personalized greeting, caloric ring chart, macro bar chart, today's meals, recent activity feed, quick-action cards (Chart.js)
- **Meal Plan View (auth-protected):** Weekly grid (Mon–Sun) with 4 meal slots per day, meal detail modal, Regenerate button, persists to backend; day-by-day accordion on mobile
- **Recipe Library:** Searchable/filterable grid of 20+ mock recipes (dietary type, meal category, prep time, calorie range); Add to Meal Plan action
- **Progress Tracking (auth-protected):** Weight and calorie line charts, macro trend bars (Chart.js); log-entry form; streak counters; milestone badges; historical data table with delete
- **Shopping List (auth-protected):** Auto-generated from active meal plan, grouped by category, checkbox/strikethrough, custom item input, persist checked state, Clear All and Regenerate actions
- **AI Chat (auth-protected):** NutriBot chat UI, simulated responses with 1–2 s typing delay, 10+ intent categories, quick-reply chips, chat history persisted to backend
- **Settings (auth-protected):** Edit profile name and avatar color, dietary preferences, notification toggles, logout, delete account with confirmation modal
- **About Us:** Brand story, team grid (4+ mock members), mission statement banner, press/media strip
- **Blog:** Featured article hero, filterable article card grid (8+ mock articles), category filter tabs, newsletter signup form, article detail modal
- **Contact/Support:** Contact form with validation, success confirmation, FAQ accordion (8+ entries), support channel cards

**Global UI:**
- Consistent theme: primary green (#4CAF50), secondary blue (#2196F3), accent orange (#FF9800)
- Poppins headings, Inter body text, neumorphic card shadows, gradient accents
- Scroll-triggered fade-up animations, micro-interaction hover effects
- Fixed header with mobile hamburger navigation (below 768px)
- Footer with navigation links and social icons on all public pages
- NutriAI Pro logo in header; hero illustration on Homepage

**User-visible outcome:** Users can visit a polished 14-page nutrition platform, authenticate with Internet Identity, complete an AI consultation, manage a weekly meal plan, browse recipes, track progress, generate a shopping list, chat with NutriBot, and manage their profile — with all personal data persisted on-chain per user.
