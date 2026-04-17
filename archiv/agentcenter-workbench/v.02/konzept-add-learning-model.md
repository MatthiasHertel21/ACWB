# Learning Model

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

## Purpose

Detailed specification of the two-speed learning model: how agents learn from Workbench execution signals via Learning Envelopes, how change types are classified into fast versus slow learning paths, and what the Learning Envelope contract requires for privacy-safe and governance-compliant knowledge transfer.

## Areas to Define

### Change Classification Schema
- Full taxonomy of agent change types and their assigned speed (fast vs. slow)
- Examples of fast-track changes: style, tone, format, low-risk domain terminology within domainpack scope
- Examples of slow-track changes: new capability configuration, behavior modification, tool access changes, domain expansion
- Who defines and maintains the change type taxonomy (Capability Owner, Domain Owner, Platform Admin)
- How edge cases and ambiguous changes are classified

### Fast Learning Path (Live Adaptation)
- Policy envelope definition: what constraints bound fast adaptation
- Scope limits: which dimensions of agent behavior can shift without promotion
- Rollback mechanism: how a fast adaptation is reversed if it produces bad outcomes
- Monitoring: what signals indicate a fast adaptation is drifting outside acceptable bounds

### Slow Learning Path (Promotion)
- Trigger: how does a signal cross from fast-path monitoring into slow-path promotion recommendation
- Handoff to promotion system: what the learning model contributes to the promotion candidate record
- Agent knowledge update: how a completed and approved promotion is reflected in agent knowledge

### Learning Envelope Contract
- Required fields: signal batch schema, context metadata, quality signal format, scope declaration
- Optional fields: user annotations, session metadata, comparison baseline
- Validation rules: what triggers rejection at envelope intake
- PII handling: how PII is detected, excluded, or flagged in envelope content
- Envelope size and rate limits

### Quality Signals
- Types of quality signals Workbench can include in an envelope: explicit user ratings, implicit acceptance/rejection signals, revision patterns
- How quality signals are weighted in the learning model
- How conflicting quality signals are resolved

## Open Questions

- How granular should the change type taxonomy be? Finer grain = better governance, higher authoring cost.
- What is the right rollback mechanism for fast-path adaptations that have already been used in production?
- How are Learning Envelopes treated for agents that have multiple domains of deployment with conflicting learnings?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md) — Two-speed learning decision
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Learning Envelope and knowledge type definitions
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Learning Envelope API contract
- [konzept-add-promotion-model.md](konzept-add-promotion-model.md) — Promotion path for slow learning
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — Privacy and audit requirements
