# UX Model — AgentCenter and Workbench

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

## Purpose

Defines the UX model for both products: interaction paradigms, navigation structure, surface design patterns, and the clear boundary between assistant-first Workbench UX and governance-facing AgentCenter UX. This concept must also define the cross-product UX moments (promotion candidate submission, cost transparency, policy visibility).

## Areas to Define

### Workbench UX
- Primary interaction paradigm: assistant-first surface and its relationship to projects, sessions, and graph
- Navigation model: how users move between assistant, project, graph, and deliverable surfaces
- Graph UX: card types, spatial interaction, context organization
- Deliverable UX: authoring, review, approval, locking
- HITL moment design: how and when human confirmation is surfaced
- Cost transparency: how cost signals from AgentCenter are shown without overloading the UX
- Promotion suggestion UX: how the assistant signals a potentially promotable pattern

### AgentCenter UX
- Capability management UI: agent creation, configuration, lifecycle management
- Domainpack authoring: how Domain Owners build and publish domainpacks without IT mediation
- Promotion review UI: reviewer workflow, decision capture, rationale
- Policy configuration: model policy, change type classification, asset class promotion rules
- Organization Knowledge management: curation, versioning, access control

### Cross-Product UX
- Promotion candidate submission flow (from Workbench to AgentCenter)
- Identity surface: how user roles and entitlements are surfaced in each product
- Policy and cost consequences: how governance decisions are made visible to Workbench users

## Open Questions

- What is the primary navigation paradigm in Workbench — session-centric, project-centric, or assistant-centric?
- How does the assistant surface relate to the graph/project surface: layered, integrated, or separated?
- What UX affordances signal promotionworthiness to a Power User without creating false positives?
- What level of agent visibility is appropriate for Power Users in Workbench?
- How is the governance complexity of AgentCenter made approachable for Domain Owners without flattening it?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md)
- [konzept-add-promotion-model.md](konzept-add-promotion-model.md)
- [konzept-add-workbench-guardrails.md](konzept-add-workbench-guardrails.md)
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md)
