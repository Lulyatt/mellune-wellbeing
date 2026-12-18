# AI-Assisted Full-Stack Application Development Checklist

Use this as a working checklist, not a rigid sequence. Expand each stage when you're ready to tackle it, and check items off as you complete them. Some stages can overlap, and the appropriate level of process depends on the size and risk of the application.

## Phase 1 -- Product discovery and specification

### 1. Brainstorm and define the application scope

- [ ] Start a dedicated AI chat with a product-discovery prompt.
- [ ] Discuss the problem, target audience, proposed features, and user journeys.
- [ ] Ask AI to challenge assumptions and identify missing requirements.
- [ ] Explicitly instruct AI not to introduce unnecessary features or expand scope.
- [ ] Refine the discussion until the scope is agreed.
- [ ] Save the agreed scope as `SCOPE.md`.

**Deliverable:** `SCOPE.md`

### 2. Research and design the application

- [ ] Research comparable applications and existing solutions.
- [ ] Establish the visual direction, color palette, typography, and design principles.
- [ ] Create wireframes and screen designs in Figma or an appropriate design tool.
- [ ] Define reusable UI components and responsive behavior.
- [ ] Use AI to review the designs against the application scope.
- [ ] Save design references and decisions in the repository.

**Deliverable:** Design files and `DESIGN.md`

### 3. Generate the application specification

- [ ] Give an AI assistant the agreed scope and design references.
- [ ] Ask it to generate a detailed specification.
- [ ] Define functional and non-functional requirements.
- [ ] Document pages, features, user journeys, and expected behavior.
- [ ] Define acceptance criteria for major features.
- [ ] Review, challenge, and refine the specification yourself.
- [ ] Resolve important ambiguities before turning requirements into implementation tasks.

**Deliverable:** `SPEC.md`

### 4. Create and refine the product backlog

- [ ] Ask the AI product manager to break the specification into epics, user stories, and tasks.
- [ ] Ensure tasks are small enough to complete in one focused working session where practical.
- [ ] Ensure each task contains enough context to be handed to an agent independently.
- [ ] Include a clear goal, relevant context, constraints, expected outcome, and acceptance criteria.
- [ ] Identify dependencies and prioritize the backlog.
- [ ] Review and refine the backlog before development.
- [ ] Have the product manager groom each task before it is assigned: identify ambiguity, missing requirements, edge cases, dependencies, and technical or product constraints.
- [ ] Ask the product manager to propose a clarified task with acceptance criteria and explicit out-of-scope items.
- [ ] Review and approve the groomed task before implementation begins.

**Backlog management**
- [ ] Choose one canonical place for active task status. For example, use a lightweight `BACKLOG.md` during early planning, then move active work into GitHub Issues when the repository workflow is established.
- [ ] Avoid maintaining competing backlogs that can drift out of sync.
- [ ] Create a reusable issue/task template so tasks consistently include context, goal, constraints, acceptance criteria, dependencies, and out-of-scope items.

**Deliverable:** Prioritized backlog and reusable task template.

## Phase 2 -- Technical planning

### 5. Research and establish the technical architecture

- [ ] Ask AI to compare appropriate technology choices.
- [ ] Evaluate frameworks, frontend/backend architecture, database, authentication, hosting, and external services.
- [ ] Research trade-offs rather than blindly accepting recommendations.
- [ ] Make your own technical decisions.
- [ ] Document the reasoning behind significant decisions using Architecture Decision Records (ADRs).
- [ ] Create an architecture diagram.
- [ ] Identify major system boundaries and how components will communicate.

**Deliverable:** `ARCHITECTURE.md`, ADRs, and architecture diagram.

### 6. Design the database and data model

- [ ] Identify the application's entities and relationships.
- [ ] Ask AI to propose a database schema.
- [ ] Review the schema and consider alternative approaches.
- [ ] Define validation, constraints, access requirements, and data ownership.
- [ ] Consider how schema changes and migrations will be handled.
- [ ] Document the data model.

**Deliverable:** Database schema and `DATA_MODEL.md`

### 7. Define API contracts and integration boundaries

- [ ] Identify the main interactions between frontend, backend, database, and external services.
- [ ] Define API request/response shapes and error responses before independently implementing connected parts.
- [ ] Use an API contract or OpenAPI specification where it adds value.
- [ ] Agree on shared types or schemas where appropriate.
- [ ] Define how frontend code will communicate with backend services, keeping the interface separate from presentation where practical.

**Deliverable:** API contract or equivalent interface documentation.

### 8. Establish coding standards and AI instructions

- [ ] Define rules for readable, simple, and maintainable code.
- [ ] Establish naming conventions, component structure, and file organization.
- [ ] Define TypeScript, error-handling, testing, and documentation standards.
- [ ] Create concise project-level AI instructions (e.g. `AGENTS.md`).
- [ ] Make `AGENTS.md` a clear entry point that links to the relevant source documents rather than copying every document into one enormous instruction file.
- [ ] Link to the scope, specification, architecture, design system, API contract, data model, task template, ADRs, and role-specific instructions as applicable.
- [ ] Explicitly prohibit unnecessary features, overengineering, and unrequested refactoring.
- [ ] Define when agents must ask for clarification rather than make assumptions.
- [ ] Add reusable agent skills for recurring workflows when those workflows are understood and repeatable; avoid designing a large library of skills before there is a demonstrated need.

**Deliverable:** `AGENTS.md`, supporting project documentation, and reusable skills where useful.

## Phase 3 -- AI workflow engineering

### 9. Design the agent workflow

- [ ] Define the orchestrator's responsibilities and limits.
- [ ] Start with the smallest useful set of roles: Product Manager, Software Engineer, and QA Engineer. Add a separate Code Reviewer or other specialist only when it solves a real problem.
- [ ] Decide whether the main coding assistant can coordinate the workflow rather than introducing a separate orchestrator agent.
- [ ] Define each role's instructions, tools, permissions, and expected outputs.
- [ ] Establish how agents receive relevant context and hand work to one another.
- [ ] Give each agent only the context it needs for its role and task.
- [ ] Use focused sessions for individual tasks where practical; do not assume an agent knows prior conversations or another agent's work unless that context is supplied.
- [ ] Establish human approval checkpoints, especially for scope, architecture, security, data, merge, and deployment decisions.

**Deliverable:** Agent/role instructions and a simple workflow diagram.

### 10. Build the task-to-delivery workflow

- [ ] Define how an approved task moves from the backlog through grooming, planning, implementation, QA, review, and completion.
- [ ] Have the Product Manager clarify and groom tasks before they are assigned.
- [ ] Require the Software Engineer to restate its understanding and propose a plan for non-trivial tasks.
- [ ] Require the plan to identify likely files or areas to change, dependencies, risks, and tests.
- [ ] Have the Software Engineer implement only the approved task.
- [ ] Require a structured handover: changes made, tests run and results, outstanding issues, risks, and decisions needed.
- [ ] Have QA independently verify the implementation against the task and acceptance criteria.
- [ ] Ensure you inspect and approve important changes before merging.
- [ ] Update the canonical task tracker as work progresses.

**Independent QA loop**
- [ ] Where practical, QA should use a separate agent or fresh session with the task, acceptance criteria, and relevant project rules—not simply rely on the engineer's summary.
- [ ] QA should inspect the implementation and run or review appropriate checks.
- [ ] QA should report PASS or FAIL against each acceptance criterion, with evidence and any gaps.
- [ ] If QA finds a failure, return the task to the Software Engineer for correction, then repeat verification.
- [ ] Do not mark a task complete solely because the implementation agent says it is complete.

**Deliverable:** Working, documented task-to-delivery workflow.

## Phase 4 -- Environment and implementation

### 11. Set up the development environment

- [ ] Create the GitHub repository.
- [ ] Establish the folder structure.
- [ ] Initialize the application and install dependencies.
- [ ] Configure TypeScript, linting, formatting, and test tooling as appropriate.
- [ ] Set up Docker and environment variables where appropriate.
- [ ] Establish Git branching and pull-request conventions.
- [ ] Configure the local development environment.
- [ ] Add the project instructions and supporting documentation to version control.

**Deliverable:** Initial working repository.

### 12. Build the application foundation

- [ ] Implement the basic application structure.
- [ ] Establish the design system and reusable components.
- [ ] Establish frontend/backend boundaries and the agreed API contract.
- [ ] Implement foundational backend services.
- [ ] Connect the database when needed by the chosen implementation approach.
- [ ] Implement authentication if required.
- [ ] Review the generated code carefully.
- [ ] Ensure the architecture follows the agreed specification.

**Possible incremental implementation approach**
- [ ] For applications where it is useful, build the initial frontend against mocked data or a mock service layer.
- [ ] Define and agree the API contract before implementing the real integration.
- [ ] Implement backend endpoints against that contract, initially using an in-memory or temporary data store if that helps isolate the API behavior.
- [ ] Connect the frontend to the real backend.
- [ ] Introduce database persistence and migrations, then verify that data survives application restarts.
- [ ] Replace mocks and temporary stores deliberately; do not leave them accidentally in production.

This is one useful way to reduce the number of moving parts being developed at once, not a mandatory sequence for every application. Choose the approach that best fits the architecture and project risk.

**Deliverable:** Working application foundation and verified integration boundaries.

### 13. Implement application features

- [ ] Work through the prioritized, groomed backlog.
- [ ] Have the orchestrator or main assistant assign approved, self-contained tasks.
- [ ] Require an implementation plan before non-trivial coding.
- [ ] Have the Software Engineer implement each task.
- [ ] Run independent QA and any additional code review required by the risk of the change.
- [ ] Inspect diffs and approve changes.
- [ ] Update the canonical task tracker as tasks are completed.
- [ ] Record newly discovered work as a separate proposed task rather than silently expanding the current one.

**Deliverable:** Completed application features.

## Phase 5 -- Testing, deployment, and operations

### 14. Establish automated testing and quality assurance

- [ ] Implement unit tests for individual functions and components.
- [ ] Implement integration tests for connected services.
- [ ] Implement end-to-end tests for important user journeys.
- [ ] Configure automated checks and independent QA.
- [ ] Establish quality gates before merging.
- [ ] Record test results and failures.
- [ ] Ensure tests verify acceptance criteria and important edge cases, not just implementation details.

**Deliverable:** Automated test suite and QA workflow.

### 15. Implement security and error handling

- [ ] Implement input validation and appropriate error responses.
- [ ] Review authentication and authorization.
- [ ] Protect secrets and sensitive information.
- [ ] Apply least-privilege access to applications, agents, services, and deployment credentials.
- [ ] Introduce appropriate structured logging without exposing sensitive data.
- [ ] Review dependencies and configuration for relevant security risks.
- [ ] Test failure scenarios.
- [ ] Require human approval for destructive operations, production data changes, and security-sensitive changes.

**Deliverable:** Security and error-handling implementation.

### 16. Configure CI/CD and deployment

- [ ] Configure GitHub Actions or an appropriate CI system.
- [ ] Automate linting, type checks, builds, and tests.
- [ ] Establish separate development/test and production environments where appropriate.
- [ ] Separate build, test, and deploy stages.
- [ ] Where using container images, build an immutable image and tag it with a unique version or commit identifier.
- [ ] Where practical, promote the same tested artifact between environments rather than rebuilding different artifacts for each environment.
- [ ] Use least-privilege deployment credentials; prefer short-lived or identity-based credentials where supported.
- [ ] Configure automated deployment only after required checks and approvals.
- [ ] Plan database migrations, health checks, and post-deployment verification.
- [ ] Implement and test rollback procedures.
- [ ] Verify the deployed version and critical user journeys after deployment.

**Deliverable:** CI/CD pipeline and documented deployment/rollback process.

### 17. Implement application observability

- [ ] Instrument the application using OpenTelemetry where appropriate.
- [ ] Configure useful metrics, traces, and structured logging.
- [ ] Introduce Prometheus, Grafana, Loki, and Tempo where appropriate to the application and hosting environment.
- [ ] Monitor application-specific behavior such as important API failures, latency, and critical user journeys—not just infrastructure availability.
- [ ] Define actionable alerts with clear thresholds, ownership, and response guidance.
- [ ] Create basic monitoring dashboards.
- [ ] Verify that telemetry is useful and does not expose secrets or unnecessary personal data.

**Deliverable:** Application observability setup, useful alerts, and dashboards where appropriate.

### 18. Measure and improve the AI development workflow

- [ ] Decide which workflow questions are worth measuring before adding instrumentation.
- [ ] Establish a baseline before claiming that a new agent, skill, or automation improves the workflow.
- [ ] Where reliable, capture task completion, failures, retries, elapsed time, test outcomes, and human intervention.
- [ ] Distinguish directly measured values from estimates or agent-reported values.
- [ ] Avoid metrics that reward speed or task volume at the expense of correctness.
- [ ] Use measurements to identify bottlenecks and guide changes, not as targets for agents to game.
- [ ] Export appropriate telemetry and add a dashboard only if it helps answer real questions.

**Deliverable:** A small set of meaningful workflow measures and improvement opportunities. A Grafana dashboard is optional.

### 19. Consider operational assistance and incident response

- [ ] Define how production issues are detected, triaged, investigated, and escalated.
- [ ] If using an AI incident-response agent, provide read-only access by default to relevant logs, metrics, traces, and incident context.
- [ ] Have the agent summarize evidence, likely causes, impact, and suggested next steps.
- [ ] Allow it to prepare a proposed fix or pull request where useful.
- [ ] Require human approval before production changes, data modifications, or deployments.
- [ ] Document incident findings and feed useful lessons back into tests, alerts, runbooks, and project instructions.

**Deliverable:** Proportionate incident-response process and runbooks where useful.

## Phase 6 -- Review and continuous improvement

### 20. Conduct final testing and validation

- [ ] Test complete user journeys.
- [ ] Check responsive behavior and accessibility.
- [ ] Conduct performance and security reviews appropriate to the application.
- [ ] Resolve outstanding defects.
- [ ] Verify the production application and deployment.
- [ ] Confirm backups, recovery, and rollback arrangements where relevant.

**Deliverable:** Validated production application.

### 21. Document engineering decisions and experiences

- [ ] Maintain ADRs throughout development.
- [ ] Document architecture and implementation decisions.
- [ ] Record interesting debugging experiences and incidents.
- [ ] Document testing strategies and results.
- [ ] Record AI workflow configurations, useful prompts/skills, and lessons learned.
- [ ] Identify examples that demonstrate engineering judgment.

**Deliverable:** Project engineering documentation.

### 22. Evaluate and improve the workflow

- [ ] Review meaningful AI workflow measures and qualitative feedback.
- [ ] Identify workflow bottlenecks and recurring failure patterns.
- [ ] Evaluate whether additional agents or automation provide measurable benefits.
- [ ] Review where human intervention is still necessary.
- [ ] Turn repeated, proven workflows into reusable skills or templates.
- [ ] Update project instructions when recurring corrections reveal a genuine rule or missing context; propose the change and have a human approve it.
- [ ] Identify opportunities for automation without adding unnecessary complexity.
- [ ] Record what you would change in a future project.

**Deliverable:** Project retrospective and improvement plan.

## Principles to follow throughout

- [ ] **Avoid scope creep:** Only implement functionality explicitly defined in the approved specification or assigned task.
- [ ] **Human oversight:** You remain responsible for product direction and significant technical decisions; agent autonomy increases only as reliability is demonstrated.
- [ ] **Small, groomed tasks:** Each development task has a clear goal, context, constraints, acceptance criteria, and dependencies.
- [ ] **One source of truth:** Keep active task status in one canonical tracker.
- [ ] **Relevant context:** Give each agent the project instructions and task-specific information it needs; do not assume shared memory.
- [ ] **Understand the code:** Don't approve code you can't explain or understand.
- [ ] **Verify independently:** Don't rely on the coding agent to confirm its own work is correct.
- [ ] **Document decisions:** Record why you made important technical choices as you go.
- [ ] **Measure improvements:** Use evidence and experience to decide whether additional agents, skills, and automation are worthwhile.
- [ ] **Avoid premature complexity:** Start with a simple workflow and add roles, tooling, and observability when there is a clear reason.

> **AI instruction:** Only implement functionality explicitly defined in the approved specification or assigned task. Do not introduce additional features, dependencies, abstractions, architectural changes, or unrelated refactoring unless specifically requested. If requirements are unclear, stop and ask. For non-trivial work, propose a plan before coding. Report what changed, what was tested, the actual results, and any remaining risks. Never claim something was tested or verified unless it was.
