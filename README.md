<<<<<<< HEAD
# NAPAAS — Asset, Client & Payment Platform Frontend

**National Personal Assets Acquisition Scheme (NAPAAS)**

> This is a **frontend-only portfolio demo**. All data shown is mock/sample data. No real client records, credentials, payment information, backend source code, database connection, or private business data are included.

---

## Overview

NAPAAS is a multi-role asset acquisition, client management, payment tracking, partner management, coordinator management, onboarding, and document management platform — built as a complete frontend prototype using Next.js, React, TypeScript, Tailwind CSS, and Recharts.

---

## Features

- Role-based login (8 roles) with localStorage persistence
- Dynamic sidebar navigation per role
- Dashboard with KPI cards and Recharts analytics
- Clients management with search, filter, and detail modal
- Assets management with category summary cards and progress bars
- Payments tracking with status cards and invoice placeholder
- Partners management with referral performance chart
- Coordinators management with star ratings and performance cards
- Onboarding pipeline with stage tracker and document checklist
- Documents management with type and status filters
- Reports & Analytics with 6 charts
- Staff HR with department summary and attendance status
- Users & Roles with permission matrix
- Settings (profile, organization, notifications, theme, security)
- Dark/light mode toggle (persisted in localStorage)
- Fully responsive (desktop-first, mobile-friendly)

---

## Roles

| Role | Key |
|------|-----|
| Admin / Super Admin | `Admin` |
| Manager | `Manager` |
| Supervisor | `Supervisor` |
| Coordinator | `Coordinator` |
| Asset Manager | `AssetManager` |
| Legion | `Legion` |
| Client | `Client` |
| Staff HR | `StaffHR` |

Each role has its own sidebar navigation and dashboard view.

---

## Tech Stack

- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Recharts** — charts and analytics
- **Lucide React** — icons

---

## Running Locally

```bash
cd napaas-frontend-demo
npm install
npm run dev
```

Visit http://localhost:3000 — you will be redirected to /login.

Demo Login: Use any email/password, select a role, and click Sign In.

---

## Folder Structure

```
napaas-frontend-demo/
  app/              # Next.js App Router pages
  components/
    layout/         # AppLayout, Sidebar, Header
    ui/             # Badge, Button, Card, Modal, StatCard, SearchInput, FilterSelect
    charts/         # Recharts chart components
    forms/          # Add/edit forms (frontend-only)
  data/             # Mock data files (TypeScript)
  lib/              # roles.ts, utils.ts
  public/           # Static assets (logo, images)
```

---

## Replacing the Logo

Replace `public/napaas-logo.png` with your actual logo file (PNG recommended, 64x64px or larger).

## Editing Mock Data

All mock data is in the `data/` folder:

- `mockClients.ts` - 20 clients
- `mockAssets.ts` - 20 assets
- `mockPayments.ts` - 20 payment records
- `mockPartners.ts` - 10 partners
- `mockCoordinators.ts` - 10 coordinators
- `mockDocuments.ts` - 15 documents
- `mockStaff.ts` - 12 staff members
- `mockUsers.ts` - 10 system users
- `mockReports.ts` - chart data (6 months)
- `mockOnboarding.ts` - 20 onboarding records

## Adding New Pages

1. Create a folder in `app/` (e.g., `app/new-module/`)
2. Add `page.tsx` with your component
3. Add the route to `lib/roles.ts` in `ALL_NAV_ITEMS` and `ROLE_NAV`
4. Use `<AppLayout>` as the page wrapper

---

## Disclaimer

This is a frontend-only portfolio demo. All data shown is mock/sample data. No real client records, credentials, payment information, backend source code, database connection, or private business data are included. This application does not connect to any server, database, or third-party API.
© 2023 NAPAAS. All rights reserved.
=======
# napaas-asset-payment-dashboard-demo
NAPAAS Asset, Client &amp; Payment Platform
>>>>>>> 8ebff78e216dc8926bdc50502e545db37f88abae
