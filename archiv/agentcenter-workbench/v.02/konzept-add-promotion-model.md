# Promotion Model

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

## Purpose

Detailed specification of the promotion model: the full lifecycle of a reusable pattern moving from Workbench work into governed AgentCenter assets. Covers structured intake design, type-based reviewer routing, review workflow, owner-configurable promotion behavior, and the resulting versioned asset in AgentCenter.

## Areas to Define

### Promotion Candidate Types
- Full taxonomy of promotable types: prompt templates, agent configuration fragments, domainpack additions, output definitions, workflow patterns
- How each type maps to a reviewer pool
- What constitutes evidence of quality for each type

### Structured Intake Design
- Required fields per candidate type
- How the assistant assists in pre-populating intake (signal-assisted submission)
- UX for the intake form in Workbench (see [konzept-add-ux.md](konzept-add-ux.md))
- Validation rules that must pass before submission is accepted

### Type-Based Reviewer Routing
- Routing rules: which candidate types route to which reviewer pools
- Reviewer pool composition: who qualifies as a reviewer for each type
- Escalation: what happens when no reviewer is available
- SLA expectations per type

### Owner-Configurable Promotion Behavior
- Configurable behaviors per asset class: auto-promotion (no review), manual review required, hybrid (signal-assisted with human confirmation)
- Who can configure promotion behavior: Capability Owner or Domain Owner per asset class
- Default posture: conservative (manual review required) unless explicitly configured otherwise
- Audit log requirement: every promotion behavior configuration change is logged

### Review Workflow
- Reviewer task: what information is shown, what decision options are available, what rationale fields are required
- Approval: creates new versioned asset in AgentCenter, notifies submitter
- Rejection: rejection reason returned to submitter, pattern is not promoted
- Request for revision: reviewer returns to submitter with specific feedback

### Resulting Asset
- How a successfully promoted candidate is packaged into a versioned AgentCenter asset
- How the original Workbench context (session, project) is preserved as provenance metadata
- How the promoted asset becomes discoverable by the Capability Concierge

## Open Questions

- What is the right granularity for candidate types — should sub-type taxonomies be domain-extensible via domainpacks?
- How are promotions handled when the original agent used is no longer the current version?
- What happens to a promotion candidate if the submitting user leaves the organization?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md) — Promotion design decisions
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Promotion Candidate definition
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Promotion intake API contract
- [konzept-add-learning-model.md](konzept-add-learning-model.md) — Slow learning path trigger into promotion
- [konzept-add-ux.md](konzept-add-ux.md) — Promotion intake and review UX
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — Audit requirements
