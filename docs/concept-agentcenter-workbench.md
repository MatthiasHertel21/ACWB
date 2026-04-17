# Concept: AgentCenter and Workbench

Status: active
Scope: cross-product

## Purpose

This document is the roof concept for the combined AgentCenter and Workbench system. It is the source of truth for the overall system thesis, the product split, the core design decisions, and the structure of the document space.

This document is not the source of truth for detailed knowledge governance, delivery grammar, policy control, or architecture baseline. Those topics are delegated to detail concepts referenced below.

## 1. Executive Summary

The target system is intentionally split into two products.

**AgentCenter** governs reusable AI capability. It is the system of record for managed agents, reusable knowledge, domainpacks, model policy, enterprise integrations, commercial control, and the governed lifecycle of reusable AI assets.

**Workbench** delivers daily AI-assisted work. It is the system of engagement for users who need to think, research, create, review, collaborate, and deliver outcomes inside operational contexts such as projects, sessions, graphs, and deliverables.

Both products can run independently, but their full value emerges when Workbench can invoke governed reusable capability from AgentCenter and when useful operational patterns can be promoted into reusable governed assets.

The central design decision is therefore:

**Workbench owns the work; AgentCenter owns reusable capability.**

This split is intended to solve the main problems seen in the predecessors: too much agent complexity in operational UX, too much work context mixed into capability governance, and too much conceptual overload in a single product surface.

## 2. Design Context

The concept draws from two predecessor lines without copying either of them.

From the AgentCenter lineage, it keeps reusable managed agents, enterprise integrations, capability governance, domain alignment, learning, and commercial control.

From the AI Workbench lineage, it keeps assistant-led work, context organization, graph-enhanced knowledge work, artifacts and deliverables, human-in-the-loop review, and a strong enterprise work experience.

It explicitly rejects hidden platform lock-in, product sprawl, weakly governed self-learning, and duplicated domain logic across surfaces.

Further predecessor analysis is maintained in [docs/appendix-source-basis-and-predecessor-analysis.md](/home/ga/fb1/agentcenter/docs/appendix-source-basis-and-predecessor-analysis.md).

## 3. Product Purpose and Boundary

The target system exists to combine governed reusable AI capability with intuitive operational AI work.

AgentCenter exists to provide, govern, operate, and improve reusable enterprise AI capabilities. Its responsibilities include managed agent lifecycle, reusable capability definition, domainpack governance, organization and agent knowledge management, model policy, capability routing, enterprise integrations, commercial control, and governed promotion of reusable assets.

Workbench exists to be the best-in-class AI client for enterprise users. Its responsibilities include assistant-first interaction, project and deliverable-centered work, context organization, collaboration, review, document processing, and strong standalone usefulness even without AgentCenter connectivity.

The boundary is strict:
- Workbench is not the system of record for reusable enterprise agents.
- AgentCenter is not the primary place for day-to-day project work.
- Workbench owns operational work context.
- AgentCenter owns reusable governed capability.

## 4. Primary Users and Work Locations

The system serves different user groups in deliberately different primary work locations.

- Enterprise employees, analysts, and approvers primarily work in Workbench.
- Capability Owners, Domain Owners, AI operations, security, and commercial administrators primarily work in AgentCenter.
- Power users bridge both products by identifying reusable patterns in Workbench and helping turn them into governed reusable assets in AgentCenter.

This user split is part of the product thesis. Ordinary users should not need to understand agent governance to get useful work done. Conversely, reusable capability owners should not have to manage enterprise governance through operational project work surfaces.

## 5. Core Concepts

The roof concept uses a small stable vocabulary.

- **Agent:** a governed reusable AI capability package managed in AgentCenter.
- **Assistant:** the user-facing intelligence layer in Workbench.
- **Capability Concierge:** the execution-facing mediation layer in AgentCenter that selects governed execution paths under policy.
- **Domainpack:** an app-neutral package of domain terminology, guidance, and context framing, governed in AgentCenter and consumed in both products.
- **Learning Envelope:** a bounded package of context, result, correction, and feedback sent from Workbench to AgentCenter for governed reusable learning.
- **Promotion Candidate:** a reusable candidate emerging from Workbench work that may become a governed asset after review or approved low-risk promotion.

The extended glossary is maintained in [docs/appendix-glossary.md](/home/ga/fb1/agentcenter/docs/appendix-glossary.md).

## 6. Operational Interaction Boundary

The primary user flow starts in Workbench. A user works through the assistant inside projects, sessions, graphs, artifacts, and deliverables. When governed reusable capability is needed, Workbench sends a structured request to AgentCenter.

AgentCenter evaluates that request through the Capability Concierge under policy, model, cost, and domain constraints. It returns governed results, traces, policy outcomes, and candidate learning signals. Workbench then decides how those results enter the operational work context.

The cross-product boundary is therefore explicit and contract-based. The products do not share an implicit operational database. They rely on synchronous APIs, asynchronous lifecycle events, and versioned contracts.

## 7. Key Design Decisions

The following decisions define the system.

1. Split the system into AgentCenter and Workbench.
2. Make Workbench assistant-first and outcome-first.
3. Make AgentCenter capability-first and governance-first.
4. Keep Workbench as the system of record for operational work.
5. Use governed learning envelopes instead of implicit work-state capture.
6. Keep domainpacks app-neutral and non-executable.
7. Use one mainstream stack family with separate product runtimes.
8. Use one canonical delivery grammar across the document space.
9. Keep policy deterministic and auditable before any adaptive scoring.
10. Make promotion behavior owner-configurable per asset class.

## 8. Delivery and Quality Doctrine

The system is built through one canonical delivery grammar. Concepts define decisions, use cases define target behavior, features describe user-visible capability, and roadmap, waves, sprints, and tickets drive implementation. Polish runs as a continuous quality stream rather than leftover work.

Every implementable artifact must be testable by design. Every sprint must declare affected use cases and test impact. Every meaningful shipped or polished change must be reflected in the changelog.

The detailed quality standards, artifact schemas, traceability rules, and Copilot authoring and review rules are defined in the delivery grammar detail concept.

## 9. Document Space

The document space is self-contained and uses one canonical grammar.

Core concept layer:
- [docs/concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concept-agentcenter-workbench.md)
- [docs/concept-detail-delivery-model-and-documentation-grammar.md](/home/ga/fb1/agentcenter/docs/concept-detail-delivery-model-and-documentation-grammar.md)
- [docs/concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concept-detail-knowledge-governance-and-learning.md)
- [docs/concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concept-detail-governance-policy-and-control-model.md)
- [docs/concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concept-detail-cross-product-interaction.md)
- [docs/concept-detail-architecture-and-technology-baseline.md](/home/ga/fb1/agentcenter/docs/concept-detail-architecture-and-technology-baseline.md)

Delivery and planning layer:
- [docs/roadmap.md](/home/ga/fb1/agentcenter/docs/roadmap.md)
- [docs/wave.md](/home/ga/fb1/agentcenter/docs/wave.md)
- [docs/sprint.md](/home/ga/fb1/agentcenter/docs/sprint.md)
- [docs/ticket.md](/home/ga/fb1/agentcenter/docs/ticket.md)
- [docs/usecases.md](/home/ga/fb1/agentcenter/docs/usecases.md)
- [docs/features.md](/home/ga/fb1/agentcenter/docs/features.md)
- [docs/polish.md](/home/ga/fb1/agentcenter/docs/polish.md)
- [docs/changelog.md](/home/ga/fb1/agentcenter/docs/changelog.md)

Reference layer:
- [docs/best-practices.md](/home/ga/fb1/agentcenter/docs/best-practices.md)
- [docs/competition-landscape.md](/home/ga/fb1/agentcenter/docs/competition-landscape.md)
- appendix documents

## 10. Documentation Meta-Rules

The document space follows three operating rules.

1. Every normative topic has exactly one source-of-truth document.
2. Every delivery artifact must be traceable upward to concepts and use cases and downward to implementation evidence.
3. Every detail concept follows a shared meta-schema covering purpose, scope, out-of-scope, source-of-truth responsibility, dependencies, related artifacts, status, core decisions, and open questions.
4. Reference artifacts such as best practices and competitor documents may inform decisions, but they do not define canonical product rules.
5. Appendix documents provide context and glossary support, but they are not normative.

The interaction boundary between Workbench and AgentCenter is important enough to have its own source-of-truth concept. That interaction model is defined in [docs/concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concept-detail-cross-product-interaction.md).

The detailed grammar, artifact schemas, quality standards, and Copilot authoring rules are defined in [docs/concept-detail-delivery-model-and-documentation-grammar.md](/home/ga/fb1/agentcenter/docs/concept-detail-delivery-model-and-documentation-grammar.md).

## 11. Open Questions

The following questions are still controlling for early waves.

1. Which exact maturity levels should be defined for managed agents, and what autonomy or learning rights attach to each level?
2. How fine-grained should policy classes be for allowing low-risk live adaptation versus promotion-required learning changes?
3. Which output types and integration families are mandatory in the first target product set?

## 12. Transition Rule

The system is a rebuild, not a lift-and-shift. Predecessor content should always be classified as `adopt`, `adapt`, `rebuild`, or `retire` before it enters the new document space.
