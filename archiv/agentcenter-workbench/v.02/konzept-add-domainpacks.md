# Domainpacks

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: AgentCenter (primary), Workbench (consumer)

## Purpose

Detailed specification of the Domainpack system: schema definition, authoring tooling, starter set for initial domains, governance lifecycle, and runtime consumption contracts for both AgentCenter and Workbench.

## Areas to Define

### Domainpack Schema
- Full schema: fields, types, required vs. optional sections
- Terminology section: domain vocabulary, preferred terms, usage examples
- Prompt structure section: domain-specific guidance, output framing, constraint declarations
- Output format specifications: default output types and their domain-specific configuration
- Agent binding defaults: which agents are pre-configured for this domain
- Knowledge references: pointers to Organization Knowledge assets relevant to this domain
- Metadata: version, owner, domain category, maturity status, consumption scope

### Authoring Tooling
- Target users: Domain Owners, without IT mediation
- Authoring interface: form-based, guided authoring vs. structured text editing
- Validation: schema validation, consistency checks, terminology conflict detection
- Preview: how a Domain Owner previews a domainpack's effect before publishing
- Version control: branching, diffing, changelog generation
- Review and approval: who must approve a domainpack before it is published

### Starter Set
- Initial domain categories for the reference domainpack set
- Selection criteria: high-value domains, wide applicability, clear terminology boundaries
- Coverage targets for Wave 1 (to be defined)
- Template structure for new domain categories

### Governance Lifecycle
- States: draft → review → published → deprecated
- Who can transition between states: Domain Owner (draft → review), Capability Owner or Platform Admin (review → published)
- Versioning: major version for breaking changes, minor for additions, patch for corrections
- Deprecation: how consuming agents and Workbench sessions are notified of deprecation
- Rollback: whether a published domainpack can be rolled back to a previous version

### Runtime Consumption Contract
- How AgentCenter agents reference and consume a domainpack at execution time
- How Workbench references a domainpack in a session or project context
- How domainpack updates are handled at runtime (pinned version vs. auto-update)
- Conflict handling: what happens if two domainpacks in scope define contradictory terminology

## Open Questions

- How fine-grained should domain categories be — should domainpacks be broad (e.g., "Legal") or narrow (e.g., "Contract Review")?
- Can a domainpack reference another domainpack (inheritance or composition), or is flat structure required for auditability?
- What is the right predecessor evaluation scope — which legacy domainpack concepts from AI Workbench are worth transforming?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md) — Domainpack design decision
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Domainpack definition
- [konzept-add-interaction-model.md](konzept-add-interaction-model.md) — Runtime consumption contract conventions
- [konzept-add-ux.md](konzept-add-ux.md) — Domainpack authoring UI
- [konzept-add-documentation-structure.md](konzept-add-documentation-structure.md) — Output format specifications
