<div align="center">

# ⚾ DC34 Invitational

### The landing page for a premier fastpitch softball tournament — built to get teams off the fence and onto the field.

Bold, athletic, single-page hype site with a live countdown, a real registration flow, and a design that hits harder than a walk-off grand slam.

![DC34 Invitational hero](docs/media/hero.png)

</div>

---

## 🥎 What is this?

**DC34 Invitational** is a marketing landing page for an elite youth fastpitch softball tournament. It's the kind of page a tournament organizer sends to club coaches to say _"bring your team, get seen by scouts, chase the ring."_ Everything a coach needs to decide — dates, divisions, entry fee, what's included — lives on one fast, scannable page, capped off with a registration form that captures the team's details.

It leans into a stark, high-contrast **black-and-white athletic aesthetic**: heavy condensed display type (Anton + Bebas Neue), zero border-radius, big photography, and punchy uppercase copy. No fluff. Just game face.

## ✨ Features

- **⏱️ Live countdown to first pitch** — a real-time `Days / Hours / Minutes / Seconds` clock ticking down to game day. Once the tournament starts, it flips to a "The Games Are On" state automatically.
- **🧭 Sticky smart navbar** — transparent while it floats over the hero, then snaps to a solid backdrop on scroll. Anchor links smooth-scroll you straight to any section.
- **📱 Full mobile menu** — a proper slide-down drawer with every link and a register CTA, so phones get first-class treatment (this is where coaches actually open it).
- **📝 Validated registration dialog** — a modal team-signup form (age group, team, coach, state, email) powered by `react-hook-form` + `zod`, with inline validation and a friendly success toast.
- **🏆 Section-by-section pitch** — "Why Compete", tournament details, highlights gallery, registration perks, and a closing call-to-action — each one wired to the right anchor.
- **🔗 One source of truth** — all tournament facts (dates, location, fees, contact) live in a single `src/lib/tournament.ts` config. Change the date once, and the hero, countdown, and details block all update together.
- **🦶 Full footer** — contact details, quick links, and social handles so nobody leaves without a way to reach you.
- **🚫 Branded 404** — even the wrong-turn page stays on-theme ("Foul Ball — this page struck out").

### A few looks

| Countdown to game day | Register your team |
|---|---|
| ![Countdown](docs/media/countdown.png) | ![Registration dialog](docs/media/register-dialog.png) |

| Tournament details | On mobile |
|---|---|
| ![Details](docs/media/details.png) | ![Mobile menu](docs/media/mobile-menu.png) |

## 🛠️ Built with

- **[Vite](https://vitejs.dev/)** — lightning-fast dev server + build
- **[React 18](https://react.dev/)** + **[TypeScript](https://www.typescriptlang.org/)**
- **[Tailwind CSS](https://tailwindcss.com/)** — with a custom HSL design-token system (light/dark ready)
- **[shadcn/ui](https://ui.shadcn.com/)** + **[Radix UI](https://www.radix-ui.com/)** — accessible components
- **[react-hook-form](https://react-hook-form.com/)** + **[zod](https://zod.dev/)** — typed, validated forms
- **[lucide-react](https://lucide.dev/)** — crisp icons

## 🚀 Getting started (beginner-friendly, nothing assumed)

### 1. Prerequisites

You need **Node.js 18 or newer** and **npm** (npm ships with Node). Not sure if you have them? Open a terminal and run:

```sh
node -v
npm -v
```

If either command errors out or shows a version below 18, grab the latest LTS from **[nodejs.org](https://nodejs.org/)** (or use [nvm](https://github.com/nvm-sh/nvm#installing-and-updating) if you like managing multiple Node versions).

### 2. Clone the repo

```sh
git clone https://github.com/waleedsworld/impact-hero-launch.git
cd impact-hero-launch
```

### 3. Install dependencies

```sh
npm install
```

_(First run pulls a bunch of packages — grab a snack, it's a one-time thing.)_

### 4. Fire up the dev server

```sh
npm run dev
```

Vite will print a local URL (usually **http://localhost:8080**). Open it in your browser and you're on the field. Edits hot-reload instantly — no refresh needed.

### 5. Build for production

```sh
npm run build      # outputs an optimized static site to /dist
npm run preview    # serves the built /dist locally so you can sanity-check it
```

The contents of `dist/` are plain static files — drop them on any static host (Cloudflare Pages, Netlify, Vercel, GitHub Pages, an S3 bucket, whatever).

## 🎨 Make it your own

Running your own tournament? You mostly only need one file:

```ts
// src/lib/tournament.ts
export const TOURNAMENT = {
  name: "DC34 Invitational",
  startDate: "2026-09-18T09:00:00",  // ← drives the countdown
  datesLabel: "September 18-20, 2026",
  location: "Elite Sports Complex",
  entryFee: "$595 per team",
  email: "info@dc34invitational.com",
  // ...
};
```

Change the values here and the hero, countdown, details block, and footer all follow. Swap the photos in `src/assets/`, tweak the color tokens in `src/index.css`, and you've got a brand-new tournament site.

## 📁 Project structure

```
src/
├─ assets/            # tournament photography
├─ components/
│  ├─ Navbar.tsx           # sticky nav + mobile drawer
│  ├─ Hero.tsx             # full-bleed hero
│  ├─ Countdown.tsx        # live game-day countdown
│  ├─ InfoSection.tsx      # "why compete" feature grid
│  ├─ TournamentDetails.tsx
│  ├─ TournamentHighlights.tsx
│  ├─ RegistrationInfo.tsx
│  ├─ RegistrationDialog.tsx  # validated signup modal
│  ├─ CallToAction.tsx
│  ├─ Footer.tsx
│  └─ ui/                  # shadcn/ui primitives
├─ lib/
│  └─ tournament.ts        # single source of truth
└─ pages/
   ├─ Index.tsx            # the landing page
   └─ NotFound.tsx         # on-brand 404
```

## 🌐 Live demo

**Deploying soon** — a live link will land right here once the site ships.

## 📄 License

Released under the MIT License. Play ball. ⚾

---

<div align="center">
<sub>Crafted with heavy type, hard slides, and a little dust. <strong>#BeTheHunter</strong></sub>
</div>
