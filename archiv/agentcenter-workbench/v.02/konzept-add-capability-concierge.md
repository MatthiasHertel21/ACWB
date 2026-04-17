# Capability Concierge

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: AgentCenter

## Purpose

Detailed specification of the Capability Concierge: the policy-first execution mediator inside AgentCenter that selects, filters, and routes execution requests from Workbench to governed agents. This concept must define the policy gate model, scoring mechanism, explainability requirements, and edge case handling.

## Areas to Define

### Policy Gate Model
- Taxonomy of hard gate types: compliance, license, security posture, entitlement, domain scope, availability
- Gate evaluation order and short-circuit behavior (first failing gate rejects)
- How policy rules are authored and versioned
- Who can define and modify policy rules (Compliance Admin, Capability Owner, Domain Owner)
- How policy exceptions are handled and logged

### Scoring Model
- Scoring criteria: capability fit, cost envelope, domain alignment, quality signals, recency
- Weight configuration: who owns scoring weights, how they are governed
- Minimum score threshold for selection
- Handling of tied scores
- Scoring transparency: what is returned with each selection decision

### Explainability
- What constitutes a "fully explainable" selection: required fields in the explanation payload
- How explanations are surfaced in Workbench (abbreviated) vs. AgentCenter audit trail (full)
- Requirements for rejection explanations (why no candidate was selected vs. why a specific candidate was rejected)

### Edge Cases
- No policy-compliant candidates found: error handling and user communication
- All compliant candidates below score threshold: fallback behavior
- Agent unavailability: fallback routing rules
- Policy conflict: two rules with contradictory outcomes

## Open Questions

- Should the scoring model be configurable per domain or is a single global weight set sufficient?
- What is the right balance between scoring complexity and explainability — more criteria means harder to explain?
- How should the Concierge handle very large candidate pools efficiently without sacrificing policy completeness?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Capability Concierge definition
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Execution request contract
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — Auditability requirements
