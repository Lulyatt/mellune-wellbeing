# Tasks

This is the active backlog. It covers only the work already decided: a runnable project, the specification for the screens that exist, and the shared foundation those screens need.

It is not the MVP feature list. Goals, habits, mood, sleep, nutrition, the calendar, accounts, and the database stay off this list until `SPEC.md` exists and the open decisions in `ARCHITECTURE.md` are recorded. Firestore versus PostgreSQL is still open. Do not build either one from these tasks.

Work one task at a time. Each description is meant to stand on its own.

## 1. Set up an empty project with a passing test

Goal: Add a Vite, React, and TypeScript application to this repository, with one automated test that passes.

Description: The repository currently contains planning documents under `_docs/` and `AGENTS.md`, and no application code. Create the app at the repository root with Vite, React, and TypeScript, and use Vitest as the test runner. Keep the existing documents. Add one small test that passes when the test script is run. Do not add product screens, Tailwind, routing, Firebase, or any other feature, and leave the changes uncommitted.

## 2. Specify the first slice

Goal: Write `SPEC.md` for Home, Explore, Progress, and Journal before any of those screens are built.

Description: This is a writing task. Read `_docs/product/SCOPE.md`, `_docs/product/ARCHITECTURE.md`, and the Stitch screens under `_docs/design/screens/`. Specify the shared header (Mellune Wellbeing, Home, Explore, Progress, settings, and profile) and the behaviour shown for the dashboard, journal, and explore, including acceptance criteria and an explicit out-of-scope list. Leave undecided items unresolved, including the database, custom trackers, Explore taxonomy, and monetisation. Do not write application code.

## 3. Add linting, formatting, and type-checking

Goal: Make the empty application fail its checks when types, lint, or formatting are wrong.

Description: A Vite, React, and TypeScript app already exists at the repository root, with a passing Vitest test. Add ESLint and Prettier, plus scripts for lint, format check, and TypeScript type-checking. The current code must pass all three. Do not change product behaviour, and do not add libraries that are not required for these checks.

## 4. Add the Mellune design tokens

Goal: Make the agreed colour, type, spacing, and corner radius available through Tailwind on a blank page.

Description: Read `_docs/design/design-system.md`. Configure Tailwind with those tokens, including DM Sans, warm ivory, deep charcoal, coral, leaf green, the spacing scale, and the corner radii. The running page should show the ivory canvas and DM Sans, and nothing else. Do not build the dashboard, journal, explore, or the header.

## 5. Add the application shell

Goal: Show the shared header and an empty page for Home, Explore, and Progress.

Description: `SPEC.md` must already exist; stop if it does not. The architecture has not chosen a router. Choose a client-side router, record the reason in a short ADR under `_docs/product/adr/`, and add placeholder routes for Home, Explore, and Progress. The header carries the Mellune Wellbeing name, those three links, a settings control, and a profile control, using the design tokens. Do not implement check-in, journal writing, explore content, shortcuts, or account behaviour.

## 6. Run the checks in continuous integration

Goal: Run the test, type-check, and lint on every push to a private GitHub repository.

Description: The local test, type-check, and lint scripts already pass. Add a GitHub Actions workflow that runs those same scripts. If this folder has no GitHub remote yet, create a private repository and record its URL. Do not deploy, and do not add Netlify, Firebase, or production secrets.
