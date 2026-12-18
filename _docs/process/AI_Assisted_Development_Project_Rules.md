# AI-Assisted Development -- Project Rules and Working Agreements

These rules apply throughout the project. They are intended to keep AI-assisted development controlled, understandable, testable, and maintainable. They apply to the orchestrator and specialist agents as well as the primary coding assistant.

## 1. Scope control and avoiding overengineering

- [ ] Only implement functionality explicitly included in the approved scope, specification, or assigned task.
- [ ] Do not invent, add, or assume extra features.
- [ ] Do not add dependencies, abstractions, services, architectural complexity, or configuration unless they are needed for an approved requirement.
- [ ] Do not refactor unrelated code while completing a task.
- [ ] Do not change the agreed architecture or technology stack without discussing the reason and getting approval.
- [ ] If an improvement or additional feature seems useful, record it as a suggestion or backlog item; do not implement it without approval.
- [ ] If requirements are unclear or contradictory, stop and ask for clarification rather than guessing.
- [ ] Prefer the simplest solution that meets the stated requirements.
- [ ] Treat proposed workflow enhancements, extra agents, skills, dashboards, and automation in the same way: justify them before adding complexity.

## 2. Human oversight and approval

- [ ] The human remains responsible for product direction and significant technical decisions.
- [ ] During the early stages, review agent plans and code changes closely before allowing work to continue.
- [ ] Require approval for significant changes to scope, architecture, data models, dependencies, security, production data, and deployment.
- [ ] Separate permission to write code, merge code, and deploy code; these are distinct levels of autonomy.
- [ ] Agents may automate routine checks and prepare changes, but must not bypass required approval gates.
- [ ] Increase agent autonomy gradually, based on demonstrated reliability and the quality of independent checks.
- [ ] Never treat an agent's claim that work is complete as sufficient evidence that it is correct.
- [ ] Make approval requirements explicit in role instructions and workflow configuration.

## 3. Task and backlog quality

- [ ] Work from the approved, prioritized backlog rather than allowing agents to choose arbitrary features.
- [ ] Keep tasks small enough to complete in one focused working session where practical.
- [ ] Make each task sufficiently self-contained that an agent can complete it without relying on undocumented conversation history.
- [ ] Give each task a clear goal, relevant context, constraints, expected outcome, and acceptance criteria.
- [ ] Identify dependencies explicitly.
- [ ] Keep backlog status up to date in one canonical task tracker.
- [ ] Do not silently expand a task when implementation reveals additional work; report it and create or propose a separate task.
- [ ] Complete backlog refinement before assigning work, and revisit priorities when requirements or discoveries change.
- [ ] Before implementation, the Product Manager (or equivalent role) must groom the task: identify ambiguity, missing requirements, edge cases, dependencies, assumptions, and constraints.
- [ ] The groomed task must state what is in scope and, where useful, what is explicitly out of scope.
- [ ] A human must approve material changes to the task's intent or acceptance criteria.

## 4. Planning before implementation

- [ ] For non-trivial tasks, the engineering agent must first explain its understanding of the task and propose an implementation plan.
- [ ] The plan should identify the files or areas likely to change, relevant dependencies, risks, and tests.
- [ ] Check the plan against the specification and acceptance criteria before implementation.
- [ ] Agents should inspect the existing codebase and follow established project patterns before proposing new ones.
- [ ] Do not start implementation when essential requirements or decisions are unresolved.
- [ ] If implementation reveals that the approved approach is unsuitable, stop and explain the issue and alternatives before making a material change in direction.

## 5. Code quality and maintainability

- [ ] Write code that is simple, readable, and easy for another developer to understand.
- [ ] Prefer clear names and straightforward control flow over clever or unnecessarily compact code.
- [ ] Use TypeScript types meaningfully; avoid `any` unless there is a documented and justified reason.
- [ ] Keep functions, components, and modules focused on clear responsibilities.
- [ ] Avoid unnecessary duplication, but do not create abstractions solely to eliminate small amounts of repetition.
- [ ] Reuse existing project patterns and components where appropriate.
- [ ] Keep business logic separate from presentation and infrastructure where the architecture calls for it.
- [ ] Handle errors deliberately; do not silently swallow exceptions or use empty catch blocks without justification.
- [ ] Avoid dead code, unused dependencies, commented-out implementation leftovers, and speculative code.
- [ ] Add comments and documentation when they explain intent or non-obvious decisions; do not narrate obvious code.
- [ ] Follow the project's formatting, linting, naming, and folder conventions.
- [ ] Make the smallest reasonable change that satisfies the task.

## 6. Testing and independent verification

- [ ] Define how the task will be verified before or during implementation.
- [ ] Add or update tests appropriate to the change.
- [ ] Run relevant tests, type checks, linting, and builds before reporting completion.
- [ ] Report exactly which checks were run and whether they passed or failed.
- [ ] Do not claim tests passed if they were not run.
- [ ] The QA/reviewer role must assess the implementation against the requirements, not merely repeat the engineer agent's summary.
- [ ] Where practical, use a separate agent or independent review pass with fresh context for verification.
- [ ] QA should check each acceptance criterion and provide evidence for PASS/FAIL findings.
- [ ] If QA identifies a failure, return it to the engineering agent for correction and repeat verification.
- [ ] Investigate failures and report unresolved issues; do not hide, bypass, or weaken tests just to obtain a passing result.
- [ ] Do not modify acceptance criteria simply because the implementation does not meet them.
- [ ] A task is not complete until the required independent verification and approval have taken place.

## 7. Agent roles, context, and handovers

- [ ] Give each agent a clearly defined role and bounded responsibilities.
- [ ] Avoid overlapping responsibilities that make it unclear who owns a decision or task.
- [ ] Start with only the roles the workflow needs (typically Product Manager, Software Engineer, and QA); add specialist agents when there is a clear benefit.
- [ ] The orchestrator coordinates work but should not invent requirements or override approved product and architecture decisions.
- [ ] Provide agents with the relevant specification, task, project instructions, and necessary codebase context.
- [ ] Do not assume an agent has read previous conversations or other agents' work unless that context is explicitly supplied.
- [ ] Keep the project instruction entry point concise (for example, `AGENTS.md`) and link to the authoritative documents it needs, rather than duplicating large amounts of potentially conflicting context.
- [ ] Supply role-appropriate context: an agent should receive the information needed for its responsibilities, not an indiscriminate dump of every project document.
- [ ] Require structured handovers that state what changed, what was tested, what remains, and any risks or decisions needed.
- [ ] Agents must report uncertainty and blockers rather than fabricate information or make unsupported assumptions.
- [ ] Give agents only the tools and permissions needed for their responsibilities.
- [ ] Use focused sessions for discrete tasks where practical; do not rely on hidden or assumed conversational memory.

## 8. Git and change management

- [ ] Use version control throughout development.
- [ ] Work on focused feature branches rather than making unrelated changes together.
- [ ] Keep commits focused and use meaningful commit messages.
- [ ] Review diffs before accepting changes.
- [ ] Use pull requests or an equivalent review step for meaningful changes.
- [ ] Require automated checks to pass before merging.
- [ ] Do not force-push, rewrite shared history, or delete branches without permission.
- [ ] Keep secrets, credentials, and local environment files out of version control.
- [ ] Make it possible to identify which task or requirement a change relates to.
- [ ] Keep task status and links to relevant pull requests or commits current in the canonical tracker.

## 9. Security, data, and operational safety

- [ ] Never expose secrets, credentials, tokens, or personal data in source code, logs, prompts, or reports.
- [ ] Validate untrusted input at appropriate boundaries.
- [ ] Apply authentication and authorization checks on the server, not only in the UI.
- [ ] Use least-privilege access for agents, services, database credentials, and deployment identities.
- [ ] Prefer short-lived or identity-based credentials for automation where supported.
- [ ] Treat destructive operations, production data changes, and infrastructure changes as approval-required actions.
- [ ] Do not run unfamiliar scripts or commands with broad permissions without inspecting and understanding them.
- [ ] Include appropriate error handling and avoid leaking sensitive details in error responses.
- [ ] Consider backups, migrations, rollback, and recovery for important persistent data.
- [ ] Ensure test and development environments cannot accidentally perform destructive actions against production resources.

## 10. Documentation and decision records

- [ ] Keep the scope, specification, backlog, architecture, API contracts, data model, and agent instructions in version-controlled project files where appropriate.
- [ ] Record significant technical decisions, alternatives considered, and reasons in ADRs.
- [ ] Update documentation when implementation materially changes agreed behavior or architecture.
- [ ] Record important debugging incidents, what caused them, and how they were resolved.
- [ ] Keep a development log of notable decisions, agent workflow changes, and lessons learned.
- [ ] Do not let documentation claim functionality exists unless it has been implemented and verified.
- [ ] Keep one authoritative source for each important decision or requirement; link to it rather than creating competing copies.

## 11. Observability and workflow measurement

- [ ] Instrument application behavior where useful, using appropriate logs, metrics, and traces.
- [ ] Monitor application-specific behavior and user-critical operations, not only infrastructure health.
- [ ] Make alerts actionable, with clear thresholds, ownership, and response guidance.
- [ ] Track AI workflow measures only where they can be collected reliably and interpreted meaningfully.
- [ ] Distinguish measured facts from estimates or agent-reported values.
- [ ] Establish a baseline before claiming that a new agent, skill, or automation improves the workflow.
- [ ] Use metrics to identify problems and guide improvements, not as targets that encourage agents to game the measurements.
- [ ] Avoid collecting secrets or unnecessary personal data in telemetry.
- [ ] Keep optional dashboards and monitoring enhancements from delaying essential application functionality.

## 12. Deployment and release safety

- [ ] Separate build, test, and deployment stages.
- [ ] Where practical, deploy the same tested, immutable artifact across environments rather than rebuilding different artifacts for each environment.
- [ ] Use unique artifact identifiers so a deployed version can be traced to its source commit and build.
- [ ] Use least-privilege deployment credentials and protect production secrets.
- [ ] Run required checks and obtain required approval before production deployment.
- [ ] Plan and verify database migrations, health checks, and post-deployment smoke tests.
- [ ] Maintain a practical rollback or recovery procedure.
- [ ] Verify which version is running after deployment.
- [ ] Do not allow an AI agent to make production changes or deploy without the explicitly granted permission and approval required by the project.

## 13. AI-assisted incident response

- [ ] Give incident-response agents read-only access by default to logs, metrics, traces, and relevant runbooks.
- [ ] Require incident reports to distinguish observed evidence from hypotheses.
- [ ] Have agents propose investigation steps and potential fixes, not silently make production changes.
- [ ] Require human approval before production changes, data modifications, or deployments.
- [ ] Record useful incident findings and feed them back into tests, alerts, runbooks, and project instructions.

## 14. Definition of done

A task is not complete merely because code has been generated. Unless the task specifies otherwise, it is complete when:

- [ ] The implementation meets the approved task and acceptance criteria.
- [ ] The change stays within the agreed scope.
- [ ] Relevant tests and checks have been run and their results reported.
- [ ] Independent QA/review has assessed the result against the requirements.
- [ ] The code follows project standards and is understandable.
- [ ] Errors, edge cases, and security implications have been considered.
- [ ] Documentation and the canonical backlog have been updated where necessary.
- [ ] The change has received the required review and human approval.
- [ ] Any remaining limitations or follow-up work are clearly recorded.

---

## Reusable instruction for AI agents

> Follow the approved scope, specification, groomed backlog task, and project instructions. Implement only what is explicitly requested. Do not add features, dependencies, abstractions, architectural changes, or unrelated refactoring without approval. Prefer the simplest readable solution that meets the acceptance criteria. If requirements are unclear or contradictory, stop and ask. Before non-trivial implementation, provide a concise plan. Inspect the existing codebase and follow established patterns. After implementation, report the files changed, decisions made, tests and checks actually run, their results, and any remaining risks or follow-up work. QA must independently verify the result against the acceptance criteria where practical. Never claim something was tested or verified unless it was.
