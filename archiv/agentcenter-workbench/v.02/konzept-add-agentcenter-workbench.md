# AgentCenter & Workbench — Platform Concept

> This is the root concept document. Detailed topics are broken out into linked child documents listed in Section 8.

# 1. Executive Summary

**One platform, two products: AgentCenter governs reusable AI capability; Workbench delivers outcome-driven daily AI work.**

Enterprise AI requires two fundamentally different products. **AgentCenter** is the system of record for governed, reusable AI capabilities: agents, domainpacks, knowledge, model policy, and commercial control. **Workbench** is the system of engagement for operational work — the best-in-class AI client where employees think, research, create, and deliver, without needing to understand what runs beneath.

The central decision: **Workbench owns the work; AgentCenter owns reusable capability.** Both products stand alone. Their full value emerges when Workbench calls governed AgentCenter capabilities and when Workbench-generated patterns are promoted into reusable enterprise assets. This split resolves the core failure modes of both predecessors: agent complexity leaking into operational UX, and work context polluting capability governance.

→ Predecessor analysis and design rationale: [konzept-add-design-context.md](konzept-add-design-context.md)

# 2. Product Purpose

## AgentCenter

Exists to provide, govern, operate, and continuously improve reusable enterprise AI capabilities. Responsible for: managed agent lifecycle, domainpack governance, organization and agent knowledge, model policy and routing, enterprise integrations, commercial control, and governed promotion. Must be accessible to Domain Owners and Capability Owners without IT mediation.

**Non-Goals:** Not the home for daily work, projects, sessions, graphs, or operational deliverables. Not intended for ordinary enterprise users.

## Workbench

Exists to be the best-in-class AI client for enterprise employees. Responsible for: assistant-first work, projects and sessions, graph-enhanced context organization, deliverables, collaboration, HITL moments, and document processing. Strong and useful in standalone mode without AgentCenter.

**Non-Goals:** Not the system of record for reusable agents. Not a governance center. Must not evolve into a second AgentCenter.

# 3. User Groups and Roles

| User Group / Role | Primary Goal | Main Product |
|---|---|---|
| Enterprise Employee | Deliver results through daily AI-assisted work | Workbench |
| Analyst / Specialist | Build structured deliverables and synthesize knowledge | Workbench |
| Team Lead / Approver | Review and approve outcomes | Workbench |
| Capability Owner | Govern agents and capability packages | AgentCenter |
| Domain Owner | Maintain domainpacks and organization knowledge | AgentCenter |
| AI Operations / Platform Admin | Manage models, integrations, quotas, policies | AgentCenter |
| Security / Compliance Admin | Define access rules and governance posture | AgentCenter |
| Commercial / Marketplace Admin | Manage pricing, quotas, marketplace | AgentCenter |
| Power User / Expert Builder | Build reusable patterns from work and promote them | Both |

The **Power User / Expert Builder** is the key cross-product role: working in Workbench, identifying reusable patterns through assistant-signaled promotion suggestions, submitting promotion candidates via structured intake, and reviewing promoted assets in AgentCenter.

# 4. Conceptual Model

Full definitions: [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) · Canonical term reference: [konzept-add-glossary.md](konzept-add-glossary.md)

**Agent** — Governed reusable AI capability package with model policy, knowledge, autonomy profile, and commercial metadata. Managed in AgentCenter.
**Assistant** — User-facing intelligence layer in Workbench. Interprets intent, assembles context, calls AgentCenter when governed capability is needed.
**Capability Concierge** — Policy-first execution mediator in AgentCenter. Deterministic hard gates; lightweight scoring for compliant candidates. Every selection explainable. → [konzept-add-capability-concierge.md](konzept-add-capability-concierge.md)
**Domainpack** — App-neutral configuration and context container. No executable rules. Owned by AgentCenter, consumed by both products. → [konzept-add-domainpacks.md](konzept-add-domainpacks.md)
**Organization Knowledge** — Institutional reference knowledge curated by Domain Owners. Reusable across agents and workflows.
**Agent Knowledge** — Execution-specific learned state per agent. Not general org knowledge. Not consumable by Workbench directly.
**Project Knowledge** — Operational context owned by Workbench within projects and sessions.
**Learning Envelope** — Governed data package from Workbench to AgentCenter enabling learning without ownership transfer. → [konzept-add-learning-model.md](konzept-add-learning-model.md)
**Promotion Candidate** — Reusable pattern from Workbench awaiting AgentCenter review. Behavior owner-configurable per asset class. → [konzept-add-promotion-model.md](konzept-add-promotion-model.md)

# 5. Application Split

| Capability | AgentCenter | Workbench | Shared Platform |
|---|---|---|---|
| User-facing assistant | | Owns | |
| Capability concierge | Owns | | |
| Managed agents | Owns | Uses | |
| Organization knowledge | Owns | Consumes where allowed | |
| Agent knowledge | Owns | — | |
| Project knowledge | | Owns | |
| Personal working context | | Owns | |
| Domainpacks | Primary governance home | First-class consumer | Package/runtime contract |
| Output definitions | Primary governance home | Uses and works with | Version/contract conventions |
| Deliverables and active work | | Owns | |
| Model policy | Owns | Uses within envelope | |
| Enterprise integrations | Managed capability integrations | User/work-context integrations | Secret conventions |
| HITL execution moments | Policy source only | Owns user-facing moments | Audit backbone |
| Commercial control | Owns | Exposes consequences | Account references |
| Promotion | Owns review and promotion | Produces candidates | |
| Identity and entitlements | Consumes | Consumes | Owns canonical baseline |

**Must not be duplicated:** canonical user/entitlement truth · domainpack definitions · model policy · commercial policy · reusable agent lifecycle · organization knowledge

**May cross the boundary:** governed execution requests · result packages · learning envelopes · promotion candidates · policy and cost decision outcomes · versioned contracts

→ Interaction flows and API contracts: [konzept-add-interaction-model.md](konzept-add-interaction-model.md)

# 6. Key Design Decisions

Full decision record with rationale and tradeoffs: [konzept-add-design-decisions.md](konzept-add-design-decisions.md)

| Decision | Core Consequence |
|---|---|
| Split into AgentCenter and Workbench | Cleaner ownership and UX; requires disciplined cross-product contracts |
| Workbench assistant-first, outcome-first | Lower cognitive load; agent visibility still required for governance |
| AgentCenter agent-first, capability-first | Strong governed reuse; must stay connected to real work needs |
| Policy-first concierge with scoring assistance | Fully auditable gates; scoring subordinate to policy; every selection explainable |
| Governed learning envelopes | Privacy-safe learning without work ownership transfer |
| Two-speed learning model | Fast live adaptation for low-risk; promotion required for material changes |
| Domainpacks as config containers, no executable rules | Clean separation of domain context and policy |
| Owner-configurable promotion behavior | Governance variance by asset class; no auto-promotion without authorization |
| Workbench strong in standalone mode | Market flexibility; must prevent drift toward second AgentCenter |
| One canonical delivery grammar with scoped artifacts | Consistent planning language across both products |

# 7. Open Questions

### Must be resolved before Wave 1
- Which exact maturity levels for managed agents, and what autonomy or learning rights attach to each level?
- How fine-grained should policy classes be for low-risk adaptation versus promotion-required learning changes?

Owning detail concept: [konzept-add-agent-maturity.md](konzept-add-agent-maturity.md)

### Can be shaped within Wave 1
- Which output types are mandatory in the initial target product set?
- Which integration families are first-wave priorities for each product?
- Which domain categories for the initial reference domainpack set?

### Post Wave 1
- Which predecessor domainpack and output-definition assets are worth transforming versus rebuilding from scratch?

# 8. Related Documents

### Extracted Detail Concepts
- [konzept-add-design-context.md](konzept-add-design-context.md) — Predecessor analysis and design rationale
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Full term definitions and conceptual model
- [konzept-add-glossary.md](konzept-add-glossary.md) — Canonical term glossary
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Interaction flows, APIs, and interface contracts
- [konzept-add-tech-stack.md](konzept-add-tech-stack.md) — Technology stack decisions and keep/adapt/replace table
- [konzept-add-development-methodology.md](konzept-add-development-methodology.md) — Development methodology, QA strategy, and predecessor transition
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — Cross-cutting framework requirements
- [konzept-add-documentation-structure.md](konzept-add-documentation-structure.md) — Delivery grammar, document types, and documentation flow
- [konzept-add-design-decisions.md](konzept-add-design-decisions.md) — Full design decision record with rationale and tradeoffs

### Planned Detail Concepts
- [konzept-add-ux.md](konzept-add-ux.md) — UX model for AgentCenter and Workbench
- [konzept-add-capability-concierge.md](konzept-add-capability-concierge.md) — Concierge decision model and selection logic
- [konzept-add-agent-maturity.md](konzept-add-agent-maturity.md) — Managed agent maturity levels, autonomy rights, and learning rights
- [konzept-add-learning-model.md](konzept-add-learning-model.md) — Two-speed learning, change classification, learning envelope contract
- [konzept-add-promotion-model.md](konzept-add-promotion-model.md) — Promotion flow, structured intake, owner configuration
- [konzept-add-workbench-guardrails.md](konzept-add-workbench-guardrails.md) — Workbench scope boundaries and drift prevention
- [konzept-add-domainpacks.md](konzept-add-domainpacks.md) — Domainpack schema, authoring tooling, starter set, governance
