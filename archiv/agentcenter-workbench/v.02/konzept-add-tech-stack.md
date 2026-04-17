# Technology Stack

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Technology stack decisions for AgentCenter and Workbench. Includes keep/adapt/replace evaluation for predecessor technology assets.

---

## Keep / Adapt / Replace Evaluation

| Technology Area | Predecessor Asset | Decision | Rationale |
|---|---|---|---|
| *To be populated from source evaluation* | | | |

---

## Target Stack Areas

### AgentCenter

- Agent lifecycle management and storage
- Capability Concierge logic (policy engine + scoring)
- Organization and Agent Knowledge storage and retrieval
- Domainpack registry and versioning
- Learning envelope ingestion and processing
- Promotion intake and review workflow
- Commercial control, quota management, billing federation
- Enterprise integration connectors
- Policy API and entitlement integration
- Audit and observability

### Workbench

- Assistant runtime (LLM routing, context assembly)
- Project, session, and graph data model
- Graph-based UX rendering
- Document and file processing
- Deliverable authoring and versioning
- Collaboration and review flows
- HITL interaction surface
- Learning envelope creation and submission
- Promotion candidate intake UI
- Cost signal display and transparency

### Shared Platform

- Identity and entitlement management
- Secret and credential management (shared conventions)
- Audit backbone
- Account and organizational hierarchy

---

## Architecture Principles

- Both products must be deployable independently of each other
- Cross-product contracts are versioned; breaking changes require migration period
- Neither product should take a hard runtime dependency on the other being always available
- Shared platform layer is the only canonical source for identity and entitlements
- Infrastructure dependencies from predecessors are evaluated before adoption — no automatic carry-over of BaaS or platform lock-in patterns
