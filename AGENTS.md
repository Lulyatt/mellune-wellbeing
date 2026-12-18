# Mellune Wellbeing

This folder is the planning source of truth. There is no application code yet.

Mellune is a private, self-guided wellbeing web app. Read the product documents before proposing features, stack changes, or implementation.

## Read first

- [Product scope](_docs/product/SCOPE.md) — what the MVP includes and what is out of scope.
- [Product spec](_docs/product/SPEC.md) — the first slice: shared header, Home, Explore, Progress, and Journal.
- [Architecture](_docs/product/ARCHITECTURE.md) — proposed stack and the decisions that are still open.
- [Data model](_docs/product/DATA_MODEL.md) — conceptual entities and persistence rules. Not a final schema.
- [Design](_docs/design/DESIGN.md) — Stitch screens and the design system.

## How work is done

- [Process overview](_docs/process/README.md)
- [Development checklist](_docs/process/AI_Assisted_Full_Stack_Application_Development_Checklist.md)
- [Project rules](_docs/process/AI_Assisted_Development_Project_Rules.md)

Follow the approved scope and these rules. Do not add features, dependencies, or architecture changes that are not in those documents. If a requirement is unclear or two documents disagree, stop and ask.

The active backlog is the GitHub issues listed in [_docs/tasks.md](_docs/tasks.md). Work the next open issue only. Do not add feature tasks until `SPEC.md` exists.

Open decisions stay open until they are recorded. Firestore versus PostgreSQL is not decided. Do not start feature implementation from the scope alone.
