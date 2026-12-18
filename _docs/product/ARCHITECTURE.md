# Mellune Wellbeing — Technical Architecture

**Status:** Proposed architecture based on decisions agreed on 18 December 2026.  
**Important:** Some choices remain provisional and are listed under Open Decisions. Do not treat unresolved items as approved implementation instructions.

## 1. Architectural goals

- Keep the initial application straightforward for a React/TypeScript developer to build and maintain.
- Use feature-based organisation with shared foundations.
- Keep features independently understandable and testable.
- Protect highly personal wellbeing and journal data.
- Support reliable relationships between goals, habits, activities, calendar entries and reporting.
- Make the system observable and leave room for future offline support and AI-related capabilities without building them prematurely.
- Avoid unnecessary services, abstractions and infrastructure in the MVP.

## 2. Proposed technology stack

| Concern | Proposed technology | Status / notes |
|---|---|---|
| UI framework | React | Selected |
| Language | TypeScript | Selected |
| Build tooling | Vite | Selected instead of Next.js |
| Styling | Tailwind CSS | Selected |
| Component approach | Combination of bespoke components and established components (e.g. shadcn/ui where appropriate) | Selected in principle; exact component choices later |
| Authentication | Firebase Authentication | Proposed/selected as part of Firebase approach |
| Database | Cloud Firestore | Provisional; validate against PostgreSQL before final commitment |
| File storage | Firebase Cloud Storage | Proposed |
| Server-side operations | Node.js with Firebase Cloud Functions | Proposed; use only where trusted server-side logic is required |
| Hosting/deployment | Netlify | Selected |
| Version control | Git and GitHub | Planned |
| State management | React built-in state/hooks and Context | Selected; keep state local unless genuinely shared |
| Server data | Firebase SDK through feature services/hooks initially | Selected as starting approach; consider TanStack Query only if complexity justifies it |
| Forms | React built-in form handling and custom validation | Selected as starting approach; no form library initially |
| Unit/component testing | Vitest and React Testing Library | Accepted as a suitable starting proposal; confirm during setup |
| End-to-end testing | Playwright | Proposed for important user journeys |

## 3. Why Vite rather than Next.js

The application is primarily a private, authenticated experience rather than a search-engine-driven public website. React + Vite keeps the frontend architecture simpler and avoids introducing server-rendering and framework-specific concepts that are not currently required. Firebase provides authentication, database, storage and server-side functions for the planned backend needs.

This decision can be revisited if public SEO-critical pages or other requirements make a React framework materially beneficial. It should not be changed solely because a framework offers features the product does not need.

## 4. High-level architecture

```text
Browser (React + TypeScript + Vite)
  ├── Feature modules
  │    ├── Dashboard
  │    ├── Journal
  │    ├── Goals / Habits / Routines
  │    ├── Mood / Exercise / Sleep
  │    ├── Nutrition / Hydration
  │    ├── Calendar / Explore / Profile
  │    └── Reviews and summaries
  │
  ├── Shared UI, hooks, validation and utilities
  ├── Feature services / data-access layer
  │    └── Firebase client SDK for permitted user-scoped operations
  │
  └── Firebase Authentication
       │
       ├── Cloud Firestore (subject to database decision)
       ├── Cloud Storage (user-scoped files)
       └── Cloud Functions (Node.js; trusted server-side operations)

GitHub → Netlify build/deploy → hosted React application

Observability (progressive rollout)
  └── OpenTelemetry-compatible instrumentation
       ├── Metrics
       ├── Traces
       └── Structured logs
            └── Prometheus / Tempo / Loki → Grafana (planned stack)
```

This is a conceptual view. Exact network paths, exporters, hosting regions and service configuration remain to be designed.

## 5. Frontend organisation

Use a feature-based structure with shared foundations. A starting layout could be:

```text
src/
├── app/
│   ├── routes/
│   ├── providers/
│   └── layout/
├── features/
│   ├── dashboard/
│   ├── journal/
│   ├── goals/
│   ├── habits/
│   ├── routines/
│   ├── mood/
│   ├── exercise/
│   ├── sleep/
│   ├── nutrition/
│   ├── hydration/
│   ├── calendar/
│   ├── explore/
│   ├── profile/
│   └── reviews/
├── components/
│   ├── ui/
│   └── shared/
├── services/
│   └── firebase/
├── hooks/
├── utils/
└── types/
```

Each feature owns its feature-specific components, hooks, data-access logic and tests. Shared services and components should be introduced when they represent genuinely shared behaviour, not simply to maximise reuse.

### State and data access

- Use `useState`, `useReducer` and custom hooks for local/feature state.
- Use React Context for genuinely shared state such as authentication and user preferences.
- Do not put all application data into global React state.
- Keep persistent records in the database rather than treating Context as a database.
- Start with Firebase SDK calls behind feature-specific services/hooks and consistent loading/error patterns.
- Consider TanStack Query only if caching, invalidation or synchronisation complexity warrants it.
- Use built-in form handling and reusable custom validation initially.

## 6. Backend responsibilities

The React client may use Firebase client SDK operations directly when access is safely governed by Firestore and Storage security rules. Do not route every read/write through a backend merely for architectural uniformity.

Use Node.js Cloud Functions for operations that require trusted server-side execution, privileged credentials, scheduled processing, external integrations, sensitive validation or other logic that must not be trusted to the browser.

Never place privileged secrets or admin credentials in the frontend. Treat client input as untrusted and validate server-side where the operation requires trusted enforcement.

## 7. Environments and deployment

Plan separate development, preview/test and production environments.

- Use separate Firebase resources/projects for development and production so test activity cannot affect real user data.
- Configure Netlify deploy previews for review of changes.
- Keep environment-specific configuration separate and never commit secrets.
- Configure CI checks for linting, type-checking, builds and tests before deployment.
- Define release approvals and rollback/recovery procedures before production use.
- Confirm the exact mapping between Netlify deploy contexts and Firebase projects during setup.

## 8. Security architecture

Security must be enforced by Firebase rules and trusted backend code, not only by hiding UI elements.

- Firebase Authentication for identity.
- Firestore Security Rules enforce user-level ownership and least privilege.
- Cloud Storage Rules restrict access to each user's permitted files.
- Default-deny access; grant only explicitly required operations.
- Firebase App Check to help reject unauthorised clients.
- Cloud Functions for trusted operations where appropriate.
- Automated rules/security tests, including attempts by one user to access another user's data.
- Optional MFA; confirm Firebase plan/provider constraints and supported factors before implementation.
- Email-based password reset.
- User choice of persistent or temporary session behaviour, with secure session handling and explicit logout.
- Account deletion and Recently Deleted behaviour must be implemented consistently and account for backups/retention.

### Sensitive data and telemetry

Journal content, mood descriptions, personal notes, identifying details and other sensitive wellbeing content must not be sent to telemetry, logs, traces, metric labels or error reports. Record technical metadata only, with careful redaction and data minimisation.

Firebase encrypts data in transit and at rest. Additional application/client-side encryption remains an open research decision because it affects search, recovery, key management and multi-device use.

## 9. Observability and operations

OpenTelemetry compatibility is an architectural requirement from the beginning, but the full monitoring stack does not need to be deployed in the MVP.

Plan instrumentation for:

- Frontend errors and performance.
- Important user-facing operations and request flows.
- Cloud Function execution, latency and failures.
- Database/service operation outcomes where instrumentation is available and useful.
- Structured application logs, metrics and distributed traces.

Preferred learning-aligned stack to evaluate:

- OpenTelemetry for instrumentation and telemetry conventions.
- Prometheus for metrics.
- Loki for logs.
- Tempo for traces.
- Grafana for dashboards and alerting.

Introduce this progressively. Evaluate whether to self-host these services or use managed observability services before choosing deployment infrastructure. Do not log wellbeing content or other sensitive personal data.

## 10. Testing and definition of done

Proposed testing tools:

- Vitest for unit tests.
- React Testing Library for component and interaction tests.
- Playwright for end-to-end tests of important user journeys.
- Firebase emulator/rules tests for authentication, Firestore and Storage access controls where applicable.

A feature is not complete until it:

1. Works according to the agreed requirements and acceptance criteria.
2. Has appropriate automated tests.
3. Handles errors and relevant edge cases.
4. Meets accessibility requirements.
5. Works responsively across supported screen sizes.
6. Has passed review before release.

## 11. Future requirements to keep in mind, not build prematurely

- Offline support: not an MVP requirement, but avoid decisions that unnecessarily prevent it. Firestore has offline capabilities; validate platform/browser behaviour before relying on them.
- AI capabilities: no AI wellbeing assistant. Future opt-in capabilities such as summaries or pattern analysis may be considered later, subject to privacy and safety review.
- Native mobile apps: responsive web first; avoid unnecessary coupling to browser-only assumptions where practical.
- Scalability: use pagination, bounded queries, sensible caching and usage monitoring. Avoid speculative infrastructure.

## 12. Open architecture decisions

Client-side routing is decided in [ADR 0001: Client-side routing](adr/0001-client-side-routing.md). It is not an open decision.

1. **Database selection:** Firestore is the current preferred direction, but compare it with PostgreSQL and prototype important queries, relationships, calendar aggregation, reporting, data export and transactional requirements before final commitment. Do not treat the current collection sketch as a final schema.
2. **Additional encryption:** investigate client-side/application-level encryption for journal and other sensitive records, including key management, recovery, search, summaries and cross-device use.
3. **Observability hosting:** decide between self-hosting Prometheus/Loki/Tempo/Grafana and managed services.
4. **MFA implementation:** confirm Firebase plan/provider constraints and supported factors.
5. **Exact Netlify/Firebase environment mapping:** specify during deployment setup.
6. **Monitoring rollout:** define MVP baseline versus later instrumentation milestones.
7. **Custom tracker categories:** product decision remains open and may affect the eventual data model.

## 13. Architecture decision records

Create individual ADRs for consequential decisions as they are finalised. At minimum, record:

- React + Vite rather than Next.js.
- Firebase versus PostgreSQL.
- Firestore data modelling and query strategy, if selected.
- Direct client SDK access versus Cloud Functions responsibilities.
- Additional encryption decision.
- Observability stack and hosting model.

Do not mark a provisional decision as accepted until its open questions have been resolved.
