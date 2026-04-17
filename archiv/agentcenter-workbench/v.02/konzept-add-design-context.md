# Design Context and Predecessor Analysis

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

This concept is based on the analysis of two predecessor applications and their supporting source artifacts.

## Predecessor 1: vntrAI

The first predecessor, documented in **vntrAI**, was optimized for configurable AI experts, agent-like execution, workflows, reusable knowledge, and fast productization.

**Strengths**
- Strong capability thinking
- Flexible AI persona construction
- Reusable expert/agent structures
- Clear ambition to become an enterprise-grade source of AI capabilities

**Weaknesses**
- Relatively weakly articulated governance depth
- Incomplete operational specification for self-learning and enterprise controls
- Strong BaaS platform dependency pattern that created hidden lock-in

## Predecessor 2: AI Workbench (AIBoard)

The second predecessor, documented in **AI Workbench (AIBoard)**, was optimized for operational knowledge work, graph-based context organization, typed artifacts, structured outputs, review flows, and enterprise architecture control.

**Strengths**
- Strong work-context modeling
- Explicit governance patterns
- Useful graph-and-artifact model
- Capability-based RBAC
- Credible enterprise delivery posture

**Weaknesses**
- Structural overreach
- Oversized modules
- Partially over-modeled domainpack concepts
- Risk of letting one work product become too many things at once

## Synthesis

The target concept does not copy either predecessor. It deliberately preserves and recombines their strongest ideas:

- **From the former AgentCenter line:** reusable managed agents, enterprise integrations, capability governance, domain alignment, learning, and commercial control.
- **From the former Workbench line:** assistant-led work, context organization, graph-enhanced knowledge work, artifacts and deliverables, human-in-the-loop review, and strong enterprise work UX.

It also explicitly rejects predecessor weaknesses:
- hidden platform lock-in
- monolithic product sprawl
- unclear boundaries between work context and capability control
- weakly governed self-learning
- duplicated domain logic across application surfaces

## Design Principle

The central structural choice — splitting into AgentCenter and Workbench — resolves the core failure modes of both predecessors:

1. **Agent complexity leaking into operational UX** (vntrAI weakness): Workbench can present assistant-first, outcome-first interaction because it delegates capability selection and governance to AgentCenter.
2. **Work context polluting capability governance** (AI Workbench weakness): AgentCenter owns and governs capabilities in isolation from active project work, sessions, and deliverables.

Both products are designed to stand alone. Their full combined value emerges through governed cross-product contracts: execution requests, learning envelopes, promotion candidates, and policy outcomes.

## Source References

- vntrAI concept document: [old_agentcenter/konzept-vntrai.md](old_agentcenter/konzept-vntrai.md)
- AI Workbench / AIBoard predecessor analysis: see archiv/old_workbench/
