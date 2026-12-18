# AI-assisted development process

These two documents govern how Mellune is planned and built. Product decisions live in `_docs/product/`. Design references live in `_docs/design/`. `AGENTS.md` at the project root is the entry point and links here rather than copying these rules.

1. [AI-Assisted Full-Stack Application Development Checklist](AI_Assisted_Full_Stack_Application_Development_Checklist.md) — the stages, activities, and deliverables from discovery through deployment and improvement.
2. [AI-Assisted Development — Project Rules and Working Agreements](AI_Assisted_Development_Project_Rules.md) — the behavioural and quality rules for the coding assistant and specialist agents.

## Roles

- PM — grooms a task before anyone implements it, and follows [`_docs/team/pm.md`](../team/pm.md). Groomed issues use [`_docs/task-template.md`](../task-template.md).
- Engineer — implements one groomed task, and follows [`_docs/team/software-engineer.md`](../team/software-engineer.md).
- QA — checks one groomed task against its issue, and follows [`_docs/team/qa-engineer.md`](../team/qa-engineer.md).

## How to use them

- Treat the checklist as a living guide, not a mandatory waterfall process. Adapt the order and depth to the size and risk of the application.
- Keep the rules available to the coding assistant and specialist agents throughout development.
- Use a concise `AGENTS.md` as the project entry point, linking to the relevant detailed documents rather than duplicating everything.
- Keep one canonical task tracker. GitHub Issues are that tracker, listed in [`_docs/tasks.md`](../tasks.md). Work one issue at a time.
- Start with a small agent workflow (Product Manager, Software Engineer, QA). Add specialist agents, skills, dashboards, and automation only when experience shows they are useful.
- Human approval remains important for scope, architecture, security, merging, production data, and deployment.

The documents incorporate the workflow improvements discussed alongside the Zoomcamp comparison: task grooming, independent QA, context management, API-first integration boundaries, incremental implementation options, deployment artifact promotion, operational observability, incident-response safeguards, and evidence-based workflow improvement.

These are practical options and guardrails, not universal requirements. Use judgement and avoid adding process or infrastructure that does not serve the project.
