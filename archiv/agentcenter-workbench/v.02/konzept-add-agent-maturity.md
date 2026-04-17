# Managed Agent Maturity Model

> Status: stub
> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: AgentCenter

## Purpose

Defines the maturity model for managed agents in AgentCenter: which maturity levels exist, what autonomy rights and learning rights attach to each level, and which governance checks are required to move an agent from one level to the next.

## Areas to Define

### Maturity Levels
- Canonical maturity ladder for managed agents
- Entry criteria for each level
- Exit criteria and promotion gates between levels
- Whether maturity is global per agent or environment-specific

### Autonomy Rights by Level
- Which task classes may run autonomously at each maturity level
- Which task classes require human confirmation before execution
- Which task classes require human review of outputs
- Which task classes remain blocked regardless of maturity

### Learning Rights by Level
- Whether fast-path adaptation is allowed at each level
- Whether slow-path learning may be proposed or automatically queued
- What quality evidence is required before learning rights expand
- Rollback rules when learning degrades quality or compliance posture

### Governance and Review
- Which roles approve maturity transitions
- Required evidence for promotion between levels
- Audit requirements for maturity changes
- How maturity interacts with policy class, domain risk, and commercial exposure

## Open Questions

- Should maturity levels be universal across all managed agents, or should some agent classes define stricter maturity ladders?
- Is maturity granted per environment, per tenant, or per agent version?
- How should autonomy rights interact with Workbench HITL patterns when an agent spans multiple risk classes?

## Dependencies

- [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
- [konzept-add-conceptual-model.md](konzept-add-conceptual-model.md) — Autonomy Profile and Agent definition
- [konzept-add-learning-model.md](konzept-add-learning-model.md) — Learning rights and change classification
- [konzept-add-framework-requirements.md](konzept-add-framework-requirements.md) — audit, compliance, and policy constraints