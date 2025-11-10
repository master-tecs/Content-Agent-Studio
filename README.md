# Content Agent Studio

Content Agent Studio is a modern creative copilot for video teams. Drop a YouTube link and instantly transform it into performance intelligence, tailored recommendations, and on-brand assets—delivered through a cohesive, premium-grade interface.

---

## What’s New

- **Brand & theming overhaul** – Gradient mesh background, reusable `Logo` component, glassmorphism panels, and consistent typography across the app.
- **Navigation & footer refresh** – High-visibility CTAs for guests (“Try the agent”, “See plans”), gradient actions for signed-in users, plus a global, newsletter-ready footer.
- **Public marketing pages** – `/about`, `/pricing`, and `/case-studies` now communicate the product narrative with timelines, testimonials, plan breakdowns, and result-driven cards.
- **Video workspace redesign** – Hero status card with quick actions, frosted intelligence/asset panels, and an elevated agent chat experience.
- **Manage plan control centre** – Usage highlights, plan value props, and a glass-wrapped Schematic billing dashboard.

---

## Why It Exists

Creators and content teams waste time chasing transcripts, prototype thumbnails, and retention diagnostics manually. Content Agent Studio automates the repetitive work, keeps teams inside one workspace, and brings entitlement-aware billing to the forefront.

---

## Feature Highlights

- Link intake that launches a tracked analysis workspace immediately.
- AI agent (Vertex Gemini) for context-aware Q&A, ideation, and workflow automation.
- AI asset generation (DALL·E thumbnails, title ideation, shot list quick actions).
- Transcript caching so reruns don’t burn tokens.
- Schematic entitlements surfaced with usage bars and plan management tooling.
- Convex-backed storage for videos, transcripts, thumbnails, and generated titles.
- Clerk authentication wired into navigation with tailored experiences for guests vs. signed-in users.
- Shared marketing surfaces and footer with newsletter capture and social links.

---

## Architecture

- **Frontend**: Next.js App Router, React Server/Client Components, Tailwind CSS (animation & typography plugins), custom gradient mesh overlay.
- **Authentication**: Clerk.
- **Data & Persistence**: Convex (videos, transcripts, titles, images, usage).
- **Entitlements & Billing**: Schematic (usage checks, billing management, upgrades).
- **AI Providers**:
  - Vertex Gemini 1.5 Pro (`@ai-sdk/google-vertex`) for the streaming agent.
  - OpenAI DALL·E for thumbnail generation.
  - `youtubei.js` for transcript retrieval.
- **Tooling**: `ai` SDK for streaming responses + tool invocation, Tailwind for the design system.

---

## Prerequisites

- Node.js ≥ 18
- Convex deployment (`NEXT_PUBLIC_CONVEX_URL`)
- Clerk application (publishable & secret keys)
- Schematic API + publishable keys
- OpenAI API key
- Google Vertex credentials (`GEMINI_PROJECT_ID`, service account email + private key)

---

## Environment Variables

Create `.env.local` with:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CONVEX_URL=
SCHEMATIC_API_KEY=
NEXT_PUBLIC_SCHEMATIC_PUBLISHABLE_KEY=
OPENAI_API_KEY=
GEMINI_PROJECT_ID=
GEMINI_EMAIL=
GEMINI_API_KEY=
```

---

## Getting Started

```bash
pnpm install
pnpm convex dev   # start Convex locally (new terminal)
pnpm dev          # boot Next.js on http://localhost:3000
```

Sign in through Clerk, drop in a YouTube URL, and explore the refreshed analysis workspace. Visit `/about`, `/pricing`, `/case-studies`, and `/manage-plan` to see the updated public surfaces.

---

## Product Tour

- **Homepage** – Gradient hero with stats, feature pillars, workflow stages, and agent vignette leading into strong CTAs.
- **Analysis workspace** – Status badge, quick action banner, frosted cards for insights/creative assets/transcripts, upgraded agent chat container.
- **Marketing pages** – `/about`, `/pricing`, `/case-studies` each match the new brand system and tell the product story.
- **Manage Plan** – “Control centre” hero, plan highlights, embedded Schematic billing dashboard.
- **Footer** – Newsletter capture, navigation links, and social icons shared across pages.

---

## Usage Tips

- Initial transcript generation consumes a token; cached results are free thereafter.
- Thumbnail generation requires the relevant entitlement—upgrade via **Manage Plan** if limits are reached.
- Use the agent chat to request insights or assets (“Summarise insights”, “Generate title variants”) directly within the workspace.

---

## Roadmap Ideas

- Wire quick action buttons (shot list, share results) to concrete flows.
- Replace placeholder social/career links with live destinations.
- Layer in analytics or experimentation to measure conversion from redesigned marketing surfaces.
- Expand team collaboration features (notes, approvals, notifications).

---

Built for teams who want to ship video content faster—and with confidence. Enjoy Content Agent Studio!
