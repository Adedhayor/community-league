# 🏆 Community League

**Grassroots league management for schools, small teams & communities.**

A web-based platform that lets anyone create and manage their own football league — with standings, fixtures, live match tracking, and player stats that feel as legitimate as the professional stuff.

![React](https://img.shields.io/badge/React-18-blue) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4-blue) ![Vite](https://img.shields.io/badge/Vite-6-purple)

## Live Preview

**[→ View Live Demo](https://adedhayor.github.io/community-league/)**

## Features

- **Public league pages** — Standings, fixtures, match detail, team & player profiles. No login required.
- **League setup wizard** — Create a league in under 90 seconds with smart defaults.
- **Match event logger** — Log goals, cards, and subs in real-time from pitch-side. Designed for mobile.
- **Auto-calculated standings** — Points, goal difference, and form indicators update as results come in.
- **Role-based access** — Owner → Team Lead → Player hierarchy with scoped permissions.
- **Team identity** — Each team's primary color is used dynamically across badges, headers, and profiles.

## Screens

| Public | Dashboard | Match Day |
|--------|-----------|-----------|
| League Directory | Owner Dashboard | Schedule Match |
| League Home + Standings | Create League Wizard | Match Event Logger |
| Match Detail + Timeline | Squad Management | Post-Match Summary |
| Team Profile | Members & Roles | |
| Player Profile | League Settings | |

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + CSS custom properties (design tokens)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Data**: Mock data layer (API-ready shapes matching the backend PRD)
- **Deployment**: GitHub Pages

## Design Direction

**"Pitch"** — a dual-tone system:
- Dark surfaces for public/broadcast screens (standings, scores, match detail)
- Light surfaces for admin/productivity screens (dashboard, forms, settings)
- Warm amber (`#F59E0B`) accent for energy and action
- Team colors used dynamically wherever teams appear

## Getting Started

```bash
# Clone
git clone https://github.com/Adedhayor/community-league.git
cd community-league

# Install
npm install

# Dev server
npm run dev

# Build
npm run build
```

## Backend Integration

This frontend is designed to connect to a **C# ASP.NET Core** backend with **MongoDB Atlas**. All TypeScript interfaces in `src/types/` match the PRD entity shapes exactly. To connect:

1. Create an API client in `src/lib/api.ts`
2. Replace mock data imports with API calls via React Query
3. Wire auth context to real JWT endpoints
4. Connect the match event logger to the MatchEvent POST endpoint

## Project Structure

```
src/
├── components/
│   ├── ui/          # Button, Badge, Card, Input, FormDots, etc.
│   ├── layout/      # PublicLayout, DashboardLayout
│   ├── standings/   # StandingsTable, FormDots
│   ├── match/       # ScoreCard, EventTimeline, EventLogger
│   ├── team/        # TeamCard, SquadList
│   └── league/      # LeagueCard, LeagueHeader
├── pages/
│   ├── public/      # Directory, LeagueHome, MatchDetail, TeamProfile, PlayerProfile
│   ├── dashboard/   # OwnerDashboard, CreateLeague, SquadManagement
│   ├── matchday/    # ScheduleMatch, EventLogger, PostMatch
│   └── auth/        # Login, Register, AcceptInvite
├── data/mock.ts     # Complete mock dataset
├── types/index.ts   # TypeScript interfaces matching PRD
└── styles/tokens.css # Design tokens
```

## License

MIT
