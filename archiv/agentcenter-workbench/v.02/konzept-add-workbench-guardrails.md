# Workbench Guardrails

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: Workbench

## Purpose

Defines the scope protection model for Workbench: the boundaries that prevent Workbench from drifting into capability governance, the mechanisms that enforce those boundaries architecturally and in product decisions, and the criteria for evaluating whether a proposed Workbench feature crosses the line into second-AgentCenter territory.

## Areas to Define

### Scope Definition
- Canonical list of what Workbench owns, does not own, and must not own
- Derived from the Application Split in the root concept — extended here with concrete examples and edge cases
- Edge case inventory: features that are legitimately Workbench but might appear to be AgentCenter territory

### Drift Prevention Mechanisms
- Architectural: which AgentCenter APIs Workbench is allowed to call and in what direction
- Data model: which entity types Workbench may create and persist (vs. must read from AgentCenter)
- Feature review: checklist for evaluating new Workbench features against scope boundaries
- Escalation: process for resolving scope disputes between product teams

### Standalone Mode Integrity
- Features that are only available when AgentCenter is connected must be surfaced as such — never hidden
- Workbench standalone mode must remain a first-class product experience, not a degraded fallback
- List of features that should always work standalone vs. features that are legitimately AgentCenter-dependent

### Anti-Patterns to Prevent
- Workbench implementing its own agent lifecycle management
- Workbench storing organization knowledge or agent knowledge persistently
- Workbench building its own capability routing or agent selection logic
- Workbench implementing its own policy or compliance gate logic
- Workbench creating its own commercial control or billing primitives

## Open Questions

- How should the scope review process work in practice — is it a design review checklist, an architectural review board, or something else?
- What is the right signal for detecting scope creep early (before a feature is built rather than after)?
- How do we handle features that users request that are legitimately useful but cross the boundary?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md) — Application split and non-goals
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Allowed cross-product interactions
- [konzept-add-ux.md](konzept-add-ux.md) — UX model that must respect Workbench boundaries
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — Data ownership rules
