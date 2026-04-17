# Glossary

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Canonical term definitions for AgentCenter and Workbench. Alphabetical order. For full conceptual descriptions and relationship maps see: [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md)

---

**Agent** — A governed, managed AI capability unit in AgentCenter. Defined through configuration: model policy, knowledge references, autonomy profile, tool access, commercial metadata. Lifecycle (draft → validated → published → deprecated) managed in AgentCenter. The unit of reusable enterprise AI capability.

**Agent Knowledge** — Execution-specific, agent-scoped learned state. Tied to a specific agent's execution and quality feedback history. Not general organizational knowledge. Not consumable by Workbench directly.

**Assistant** — The user-facing intelligence layer in Workbench. Interprets user intent, assembles context, orchestrates working steps, and delegates governed execution to AgentCenter via the Capability Concierge. Not a governed reusable enterprise agent.

**Autonomy Profile** — Structured declaration on an Agent defining which task types can be executed autonomously, which require human confirmation, which require output review, and which are blocked.

**Capability Concierge** — Policy-first execution mediator in AgentCenter. Applies deterministic hard gates first; lightweight scoring for compliant candidates only. Every selection outcome is auditable and explainable. Not a recommendation engine.

**Capability Owner** — The organizational role responsible for governing a specific agent or set of agents in AgentCenter. Manages lifecycle, policy, and review of capability assets.

**Delivery Grammar** — The shared artifact and output system spanning both products. Defines output types, artifact scoping, versioning conventions, and review flow structures that make Workbench deliverables legible to AgentCenter governance.

**Domain Owner** — The organizational role responsible for maintaining domainpacks, organization knowledge, and domain-level governance configuration in AgentCenter. Can operate without IT mediation.

**Domainpack** — App-neutral, versioned configuration and context container. Contains terminology, prompt structure, output format specifications, agent binding defaults, and domain knowledge references. No executable rules. Governed in AgentCenter, consumable by both products.

**Learning Envelope** — Governed, scoped data package from Workbench to AgentCenter. Contains input/output signal samples, context metadata, and quality signals from a session or project. Enables agent learning without transferring work ownership to AgentCenter.

**Organization Knowledge** — Institutional, reference-quality knowledge curated by Domain Owners in AgentCenter. Reusable across agents and workflows. Distinct from Agent Knowledge and Project Knowledge.

**Power User / Expert Builder** — Cross-product role. Works in Workbench for daily tasks; identifies reusable patterns via assistant-signaled suggestions; submits promotion candidates via structured intake; reviews promoted assets in AgentCenter.

**Project Knowledge** — Operational context built and owned within Workbench projects, sessions, and graphs. Not persistent enterprise infrastructure. Not transferred wholesale to AgentCenter.

**Promotion Candidate** — A pattern, prompt, workflow, or agent configuration from Workbench identified as potentially reusable. Processed through structured intake and type-based reviewer routing. Promotion behavior configurable per asset class by the responsible owner.

**Two-Speed Learning** — Learning model with two tiers: fast live adaptation (bounded, low-risk, no promotion required) and slow structural adaptation (material changes, requires promotion, intake, review, and approval).
