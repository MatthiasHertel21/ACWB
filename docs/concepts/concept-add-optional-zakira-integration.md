# Concept Add Optional: Zakira Integration

Status: draft
Scope: optional cross-product extension
Source of Truth For: optional integration model between Zakira, Workbench, and AgentCenter; boundary rules for personal context exchange; optional activity and result-loop interaction contracts
Out of Scope: making Zakira part of the required baseline architecture, final API payloads, final mobile UX, final identity federation model, final storage or graph schemas, final commercial packaging
Depends On:
- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
Related Artifacts:
- [README.md](/home/ga/zakira/README.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## 1. Purpose

This document defines an optional integration model for Zakira as an independent product beside Workbench and AgentCenter.

Its purpose is to describe how Zakira may contribute personal day-flow context, activity signals, and result-loop information without weakening the core product split of the system.

This document is needed because Zakira introduces a new kind of value that is not identical to either Workbench or AgentCenter:
- Zakira is person-centered and day-centered
- Workbench is project-centered and artifact-centered
- AgentCenter is governance-centered and reusable-capability-centered

The integration must therefore be explicit and optional rather than treated as an unspoken extension of either existing product.

## 2. Core Thesis

Zakira may be integrated as an optional adjacent product that builds and maintains structured personal context in the background, detects open activities and open loops from everyday signals, and exchanges bounded work-relevant context with Workbench.

The system must not collapse Zakira into Workbench, and it must not treat Zakira as a new governance system beside AgentCenter.

The central optional-integration rule is:

**Zakira owns personal activity context; Workbench owns operational project work; AgentCenter owns governed reusable capability.**

When integrated correctly, Zakira improves prioritization, briefings, follow-up capture, and continuity of personal work across tools, while Workbench remains the source of truth for structured operational work and AgentCenter remains the source of truth for reusable governed capability.

## 3. Why Zakira Is Distinct

Zakira exists for a different interaction horizon than Workbench.

Workbench is where users think, research, create, inspect, collaborate, and produce structured outputs inside operational contexts such as projects, work sessions, artifacts, and review flows.

Zakira is where a user is guided through the day with a highly compressed mobile-first experience:
- 3-5 likely next activities
- short briefings before action
- result capture after action
- continuous background maintenance of personal context

This distinction matters because the work of daily coordination is often not explicitly modeled as project work. It emerges from:
- mail
- calendar
- files
- notes
- user feedback
- partially completed activity
- open promises and expected replies

Zakira is therefore not mainly a task manager. It is a personal context-and-activity layer that can detect open work from fragmented signals and keep retrieving outcomes until the loop is actually closed or intentionally left in a non-final state.

## 4. Optionality Rule

Zakira integration is optional.

The core AgentCenter and Workbench system must remain complete without Zakira.

This means:
1. Workbench must remain fully useful without Zakira.
2. AgentCenter must remain fully governed without Zakira.
3. No canonical baseline object in the current system requires Zakira to exist.
4. Zakira-specific interaction contracts must degrade cleanly when Zakira is absent.
5. Zakira must not become a hidden prerequisite for Workbench navigation, project context, or governed execution.

Optionality is important because Zakira may be deployed only for some users, some device classes, or some commercial tiers.

## 5. Product Boundary

### 5.1 Zakira

Zakira is the system of engagement for personal activity orchestration.

Its primary responsibilities are:
- building structured personal context from everyday signals
- detecting open activities and open loops
- proposing the next 3-5 relevant actions
- briefing the user before action
- actively retrieving results after action
- learning from corrections, feedback, and outcome clarification

### 5.2 Workbench

Workbench remains the system of engagement for structured operational work.

Its primary responsibilities remain:
- projects
- work sessions
- artifacts
- context organization for operational work
- exploration and structured thinking
- reviewable work products

### 5.3 AgentCenter

AgentCenter remains the system of record for governed reusable capability.

Its primary responsibilities remain:
- governed capability lifecycle
- reusable knowledge governance
- model and policy control
- reusable learning and promotion governance

### 5.4 Boundary Summary

| Responsibility | Zakira | Workbench | AgentCenter |
|---|---|---|---|
| Personal day orchestration | primary | not primary | not here |
| Personal context assembly from ambient signals | primary | consumes selected outputs | not here |
| Project and artifact work | not primary | primary | not here |
| Governed reusable capability | not here | consumes | primary |
| Open-loop and follow-up detection | primary for personal scope | may consume for project scope | not here |
| Result-loop capture after personal activity | primary | may receive work-relevant summary | not here |
| Governance and promotion | not here | initiates in some flows | primary |

## 6. Zakira Product Semantics Relevant To Integration

The integration depends on four Zakira semantics.

### 6.1 Background Context Construction

Zakira continuously builds structured personal context from sources such as:
- mail
- calendar
- files
- notes
- direct user input
- user feedback and correction

This context must be built mostly in the background and structured without requiring the user to maintain it manually.

### 6.2 Detection Of Open Work

Zakira must structure its context so open work can be detected or inferred, not only manually entered.

Examples include:
- explicit tasks
- implicit follow-ups from messages
- preparation needs for meetings
- waiting states
- interrupted work
- promised actions
- partially completed activities
- open loops that have not yet been resolved into a final outcome

### 6.3 Flexible Activity States

Zakira must support flexible activity states rather than a binary open/done model.

This matters because many real activities are:
- active but not complete
- paused
- waiting on others
- in follow-up
- partially resolved
- intentionally ongoing

### 6.4 Result Retrieval

Zakira must actively retrieve the outcome of relevant activities.

If a user marks something as done, switched, paused, or no longer current, Zakira should attempt to capture:
- what happened
- what the outcome was
- what remains open
- whether a follow-up was created
- whether context or priority changed

This result loop is one of the most important integration points because it creates reliable operational signals rather than shallow status toggles.

## 7. Integration Goals

The optional integration should enable the following outcomes.

1. Workbench can benefit from Zakira's personal context assembly where it becomes relevant to project work.
2. Zakira can benefit from Workbench project, artifact, and structured work signals when those signals matter for day orchestration.
3. Users can move between personal next-action guidance and structured work without losing continuity.
4. Open loops identified by Zakira can become visible in Workbench when they are work-relevant.
5. Results captured in Zakira can enrich Workbench context when they materially affect project state, context items, or artifacts.
6. AgentCenter remains outside the personal-context ownership domain and interacts only through explicit governed contracts where needed.

## 8. Integration Principles

### 8.1 Explicit Shared Surface, Not Hidden Sync

Zakira and Workbench must not behave like one hidden shared database.

All product-boundary exchange must use explicit contracts and intentional sync classes.

### 8.2 Personal Context Is Filtered Before Sharing

Not all Zakira context belongs in Workbench.

Only context that is relevant to operational work should cross into Workbench, and only through a bounded shared representation.

### 8.3 Workbench Does Not Outsource Operational Ownership

Workbench may consume Zakira signals, summaries, or shared context references, but it must not stop owning projects, work sessions, artifacts, goals, or reviewable operational objects.

### 8.4 Zakira Does Not Become A Governance Path

Zakira may initiate user-visible requests or context handoff, but it must not define reusable governance policy, learning governance, or capability promotion rights.

### 8.5 Result Quality Matters More Than Simple Completion Flags

The preferred integration signal is not a raw `done` event. It is a richer result-loop update that carries outcome semantics, residual open work, and changed context.

## 9. Shared Integration Surface

The integration should use a bounded shared surface instead of unrestricted context transfer.

The shared surface may include the following classes.

### 9.1 Shared Context Snapshot

A bounded package of Zakira-derived context relevant to one work question, project, person, company, initiative, or upcoming activity.

It may contain:
- relevant participants
- summarized recent signals
- open loops relevant to work
- upcoming event references
- known dependencies
- confidence markers and freshness markers

This is not a full Zakira workspace export.

### 9.2 Activity Signal

A signal that Zakira detected or reprioritized an activity relevant to Workbench.

Examples:
- meeting preparation required
- follow-up expected from a mail thread
- open customer promise detected
- interrupted work on a project-related topic resurfaced

### 9.3 Result Loop Update

A structured record that an activity produced an outcome, a partial outcome, a changed context state, or a new follow-up.

This is the preferred mechanism for moving post-activity knowledge into Workbench-relevant context.

### 9.4 Workbench Reference Package

A bounded reference package sent from Workbench to Zakira so Zakira can recognize relevant operational anchors such as:
- project reference
- artifact reference
- work session reference
- selected goals
- explicit deadlines
- assigned review tasks

This should remain reference-oriented rather than a full operational-state replica.

## 10. Object And Ownership Mapping

The baseline canonical object model remains unchanged. Zakira adds an optional adjacent object domain.

Recommended Zakira-side object classes include:
- personal context entity
- activity
- activity state
- result record
- open loop
- briefing
- source signal

These are not automatically canonical Workbench objects.

The preferred mapping stance is:
- Zakira `activity` may map to a Workbench Goal, Review Task, Context Item, or external reminder only in some cases, not by default.
- Zakira `result record` may update Workbench Context Items, Work Session references, or project-local summaries when relevant.
- Zakira `open loop` may become a visible work candidate in Workbench, but it does not automatically become a canonical Goal or Artifact.
- Zakira personal context entities may be linked to Workbench references without transferring full personal-state ownership.

## 11. Primary Interaction Flows

### 11.1 Zakira To Workbench Context Handoff

1. Zakira assembles context from personal signals.
2. Zakira detects that part of this context is materially relevant to operational work.
3. Zakira sends a bounded Shared Context Snapshot or Activity Signal to Workbench.
4. Workbench decides whether to attach it to a project, work session, context item set, or artifact flow.

### 11.2 Workbench To Zakira Reference Handoff

1. A user works inside Workbench.
2. Workbench determines that a project, artifact, deadline, or review target should influence personal next-step selection.
3. Workbench sends a bounded Workbench Reference Package to Zakira.
4. Zakira uses that package to prioritize, brief, or follow up in the user's day loop.

### 11.3 Result Loop Back Into Workbench

1. The user acts through a Zakira-guided activity.
2. Zakira collects or infers the result.
3. Zakira creates a Result Loop Update.
4. If the result is work-relevant, Workbench consumes that update and decides whether to:
- attach it as context
- create or enrich a project-local summary
- surface a new open point
- update a relevant work session
- trigger a review or follow-up suggestion

### 11.4 Governed Capability Invocation

If Zakira requires governed enterprise capability, the preferred path is still through explicit AgentCenter-governed contracts.

Two patterns may exist:
1. Zakira invokes AgentCenter directly through a Zakira-specific execution contract.
2. Zakira hands off into Workbench, and Workbench invokes AgentCenter through the existing Workbench-to-AgentCenter boundary.

The choice should remain explicit per use case. What must not happen is hidden capability execution through unbounded personal-context transfer.

## 12. AgentCenter Implications

Zakira does not change AgentCenter's ownership model.

However, optional Zakira integration introduces additional considerations.

### 12.1 Separate Client Class

AgentCenter may treat Zakira as a distinct client class from Workbench.

This allows separate policy framing for:
- mobile or day-flow use cases
- personal-activity assistance
- mail- and calendar-adjacent operations
- briefing generation
- result summarization

### 12.2 Learning Boundary

Zakira-originated learning signals must not become reusable governed learning without the same explicit envelope discipline required elsewhere.

Personal-context signals are especially sensitive and should require strong filtering and explicit eligibility rules.

### 12.3 Capability Routing

If Zakira invokes governed capability directly, routing policy should be aware that Zakira context is more personal, more ambient, and often less formally structured than Workbench project context.

## 13. Privacy, Sensitivity, And Consent

Zakira integration is likely more sensitive than ordinary Workbench integration because it touches personal day-flow context.

The integration should therefore assume the following rules.

1. Personal signals are private by default.
2. Work-relevant sharing is selective, not total.
3. Users should be able to understand why a Zakira context package was shared.
4. Workbench should receive only the minimum context needed for the operational task.
5. AgentCenter should not gain ambient personal context by default through Zakira.

This document does not define the final consent UX, but the architectural stance should already assume least-transfer and bounded sharing.

## 14. Delivery Consequences

If the optional Zakira integration is pursued, the delivery model should treat it as an additive concept stream rather than as a rewrite of the core two-product system.

Expected downstream artifacts include:
- one or more Zakira-specific use cases
- an optional interaction contract definition
- optional object-model refinement for Zakira shared surface classes
- optional roadmap items for bounded context handoff, activity signal sync, and result-loop update ingestion

The most important delivery discipline is to preserve the existing system thesis while introducing Zakira-specific value incrementally.

## 15. Open Questions

- Should Zakira be modeled in the document space as a fully separate product line with its own roof concept, or only as an optional integration topic from the AgentCenter and Workbench perspective?
- What is the minimal shared surface needed for Zakira-to-Workbench usefulness without over-sharing personal context?
- Which Zakira result-loop updates are strong enough to create or modify Workbench-visible operational objects?
- Should Zakira invoke AgentCenter directly, or should governed enterprise execution usually route through Workbench?
- Which identity and tenant-boundary guarantees are required when the same user exists across Zakira and Workbench?
- Which Zakira activity states should remain Zakira-local, and which should be normalized when surfaced in Workbench?