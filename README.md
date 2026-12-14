# Crowd Management Dashboard

React + TypeScript + Vite, TanStack Query, Recharts, Socket.IO.

## Run

    npm install
    npm run assets   # once: downloads the login background, then commit it
    cp .env.example .env
    npm run dev

Starts with sample data (`VITE_USE_MOCK=true`): any email and a password of 4+ characters.
Set `VITE_USE_MOCK=false` to call the real API.

## Structure (atomic design)

    src/components/atoms       Button, Input, Badge, Card, Spinner, Icon, Avatar
    src/components/molecules   OutlinedField, PasswordField, NavItem, DateField, PageHeader, Stat, ChartCard, AlertCard, Pagination, QueryState
    src/components/organisms   LoginForm, Sidebar, Topbar, AlertsDrawer, OccupancyCards, OccupancyChart, DemographicsDonut, DemographicsChart, EntriesTable
    src/components/templates   AuthLayout, DashboardLayout
    src/pages                  Login, Dashboard, Entries
    src/context, hooks, api    auth, selected day, live feed, queries, response mappers, sample data

## Before submitting: confirm against Swagger

- [ ] Request bodies (`src/api/index.ts`): assumed `siteId`, `fromUtc`, `toUtc`, `pageNumber`, `pageSize`
- [ ] Response field names (`src/api/mappers.ts`)
- [ ] Socket event names, payloads and auth (`src/config/api.ts`, `src/context/LiveContext.tsx`, `src/api/mappers.ts`)
- [ ] Initial live occupancy: currently shown only once a socket event arrives
- [ ] Site selector and language toggle are visual only

## Deploy (Vercel)

Set `VITE_USE_MOCK=false`, `VITE_SITE_ID` and `VITE_SOCKET_URL` in project settings.
`vercel.json` proxies `/api` to the backend and handles client-side routes.
