# ADR 0001: Client-side routing

**Status:** Accepted  
**Date:** 2026-12-18

## Context

Mellune is a Vite application. [Architecture](../ARCHITECTURE.md) chose Vite rather than Next.js so the app does not take on server rendering. Section 12 left the routing library open and did not name one.

The shell needs stable paths for Home, Explore, and Progress. Opening the app shows Home. Reloading Explore while `npm run dev` is running must still show Explore.

Firestore versus PostgreSQL stays unresolved. The testing proposal in the architecture stays unresolved.

## Decision

Use React Router (`react-router` 7) as a client-side router. The app creates the router with `createBrowserRouter` and renders it with `RouterProvider` in the browser. This is the browser history router. It does not use React Router framework mode and it does not server-render.

Paths:

| Destination | Path |
|---|---|
| Home | `/` |
| Explore | `/explore` |
| Progress | `/progress` |
| Journal | `/journal` |

`/` is Home, so opening the app shows Home. Any other path renders the same shell with no navigation item current.

## Why this router

- It runs in the Vite client bundle. Vite serves `index.html` for application paths, so a reload of `/explore` loads the app again and React Router renders Explore.
- It matches routes in the browser and does not require a server renderer.
- `NavLink` marks the current destination as the current page, which the header needs.

## Alternatives considered

- **Hash routing.** Also client-only, but the destination would live in the URL fragment. The Vite dev server already falls back to the single page, so a normal path meets the reload behaviour directly.
- **TanStack Router.** It can run client-side on Vite. The shell is four static paths and a catch-all, and React Router covers that without a second routing style.
- **A minimal history listener.** Enough for three links, but the app would then own matching, the current page, and unknown paths. React Router already does that for a Vite client.
- **Next.js or React Router framework mode.** Both add server rendering. The architecture keeps the app on Vite without server rendering.

## Consequences

- `react-router` is an application dependency.
- Home, Explore, Progress, and Journal are the paths above.
- Database choice and the testing proposal remain open.
