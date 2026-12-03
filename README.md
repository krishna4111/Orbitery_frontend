# OrbitDesk — Frontend (`orbitary-client`)

React + Vite frontend for **OrbitDesk**, a multi-tenant B2B support ticketing and client operations workspace.

**Live App:** https://orbitery-frontend.vercel.app

---

## Demo Credentials (Recruiter Preview)

Visit `/auth/login` and use the **Instant Demo Access** buttons to sign in with one click, or enter any account manually:

| Role | Email | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@orbitdesk.demo` | `Demo@1234` | Dashboard metrics, all workspace tickets, agent assignment, team invitations |
| **Agent** | `agent@orbitdesk.demo` | `Demo@1234` | Assigned tickets, status updates, and client replies |
| **Client** | `client@orbitdesk.demo` | `Demo@1234` | Customer portal for creating and tracking own tickets |

---

## Tech Stack

- **Framework:** React 19 + Vite
- **Styling:** Tailwind CSS v4 + Flowbite React + React Icons (light & dark mode)
- **Routing:** React Router v7 (configured with `vercel.json` SPA rewrites)
- **State & Data Fetching:** Redux Toolkit + TanStack React Query
- **Forms & Validation:** React Hook Form + Zod
- **Auth:** Cookie-based JWT sessions + `@react-oauth/google`

---

## Environment Variables

Create `orbitary-client/.env`:

```env
VITE_API_URL=http://localhost:3500/api
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

*(Optional)* Override the demo login button password in non-default environments with `VITE_DEMO_PASSWORD`.

---

## Scripts

```bash
npm install      # Install dependencies
npm run dev      # Start Vite dev server
npm run build    # Build production bundle
npm run lint     # Run ESLint
npm run preview  # Preview production build locally
```
