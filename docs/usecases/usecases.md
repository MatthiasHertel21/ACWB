# Use Cases

Status: draft
Scope: cross-product

## Purpose

This document is the canonical catalog for target behaviors that drive planning, implementation, and testing.

It is not the place for full scenario depth once a use case becomes implementation-relevant. Important use cases move into dedicated `usecase-*.md` files.

## Working Rules

1. Every implementable use case must define manual and automated verification paths.
2. Every use case must declare its implementation status.
3. Large or important use cases should move into `usecase-*.md` files.
4. This file remains the master index and prioritization entry point.

## Usecase Detail Schema

Every detailed use case file should contain at least:

1. Purpose
2. Scope
3. Status
4. Goal
5. Actors
6. Preconditions
7. Trigger
8. Main Flow
9. Variants and Failure Cases
10. Acceptance Criteria
11. Test Data
12. Manual Verification
13. Automation Path
14. Related Concepts
15. Related Features
16. Related Delivery Artifacts
17. Open Questions

## Core Usecase Catalog (System Calibration Set v1)

The following twelve use cases form the initial core calibration set for the combined system. They are not the full use case landscape. They are the minimum cross-product behavior set that should shape concepts, delivery planning, and testing.

| ID | Title | Priority | Status | Primary Scope | Detail File |
|---|---|---|---|---|---|
| UC1 | Workbench Operational Knowledge Work | P1 | draft | workbench | [usecase-uc1-workbench-operational-knowledge-work.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc1-workbench-operational-knowledge-work.md) |
| UC2 | Exploration Mode | P1 | draft | workbench | [usecase-uc2-exploration-mode.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc2-exploration-mode.md) |
| UC3 | Governed Capability Invocation | P1 | draft | cross-product | [usecase-uc3-governed-capability-invocation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc3-governed-capability-invocation.md) |
| UC4 | Multi-Capability Execution Scenario | P2 | draft | cross-product | planned |
| UC5 | Local Pattern Emergence | P2 | draft | workbench | planned |
| UC6 | Promotion Flow | P1 | draft | cross-product | [usecase-uc6-promotion-flow.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc6-promotion-flow.md) |
| UC7 | Governed Learning and Change Classification | P1 | draft | agentcenter | [usecase-uc7-governed-learning-and-change-classification.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc7-governed-learning-and-change-classification.md) |
| UC8 | Policy Conflict Handling | P1 | draft | cross-product | [usecase-uc8-policy-conflict-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc8-policy-conflict-handling.md) |
| UC9 | Human-in-the-Loop Escalation | P1 | draft | cross-product | [usecase-uc9-human-in-the-loop-escalation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc9-human-in-the-loop-escalation.md) |
| UC10 | Restricted Knowledge Access | P1 | draft | cross-product | [usecase-uc10-restricted-knowledge-access.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc10-restricted-knowledge-access.md) |
| UC11 | Workbench Standalone / Degraded Mode | P2 | draft | workbench | [usecase-uc11-workbench-standalone-degraded-mode.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc11-workbench-standalone-degraded-mode.md) |
| UC12 | Managed Capability Lifecycle | P1 | draft | agentcenter | [usecase-uc12-managed-capability-lifecycle.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc12-managed-capability-lifecycle.md) |

## Initial Prioritization Logic

The first detailed use cases were chosen because they establish the minimum backbone of the two-product system:

1. normal operational work in Workbench
2. low-friction exploration in Workbench
3. governed capability invocation across the product boundary
4. promotion from Workbench into AgentCenter
5. managed reusable capability lifecycle in AgentCenter

## Next Step

The next documentation step is to expand each core use case into a full use case entry with:
- implementation status
- manual test path
- automation path
- test data expectations
- related concepts and features

## Additional Workbench Claim Use Cases

The following use cases extend the initial calibration set with claim-aware Workbench behaviors that are now concept-backed and spike-backed.

| ID | Title | Priority | Status | Primary Scope | Detail File |
|---|---|---|---|---|---|
| UC13 | Claim Review Workspace | P1 | draft | workbench | [usecase-uc13-claim-review-workspace.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc13-claim-review-workspace.md) |
| UC14 | Claim-Aware Answer Explanation | P1 | draft | workbench | [usecase-uc14-claim-aware-answer-explanation.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc14-claim-aware-answer-explanation.md) |
| UC15 | Claim Contradiction and Tension Handling | P1 | draft | workbench | [usecase-uc15-claim-contradiction-and-tension-handling.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc15-claim-contradiction-and-tension-handling.md) |

These use cases should shape claim-focused Wave 1 planning and any follow-up spike work around claim generation quality, evaluation, linking, and traceability.

## Additional Optional Zakira Integration Use Cases

The following use cases extend the document space with optional Zakira integration behaviors. They do not change the baseline two-product thesis. They define how an independent personal context-and-activity product may exchange bounded context, result-loop updates, and structured-work escalation paths with Workbench and, where needed, AgentCenter.

| ID | Title | Priority | Status | Primary Scope | Detail File |
|---|---|---|---|---|---|
| UC16 | Zakira Context Handoff Into Workbench | P2 | draft | cross-product | [usecase-uc16-zakira-context-handoff-into-workbench.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc16-zakira-context-handoff-into-workbench.md) |
| UC17 | Zakira Result Loop and Open Follow-Up Sync | P2 | draft | cross-product | [usecase-uc17-zakira-result-loop-and-open-follow-up-sync.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc17-zakira-result-loop-and-open-follow-up-sync.md) |
| UC18 | Zakira-Guided Escalation Into Structured or Governed Work | P2 | draft | cross-product | [usecase-uc18-zakira-guided-escalation-into-structured-or-governed-work.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc18-zakira-guided-escalation-into-structured-or-governed-work.md) |

These use cases should remain optional and should only enter delivery planning where Zakira integration is in scope.

## Additional Comparative Candidate Use Cases

The following use cases are newly prioritized candidate additions derived from the comparative best-practice extraction in [docs/reference/best-practices/best-practices-usecases.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-usecases.md). They are concrete enough to shape concept refinement and early planning, but they should only move into active delivery scope when their supporting concepts are stable.

| ID | Title | Priority | Status | Primary Scope | Detail File |
|---|---|---|---|---|---|
| UC19 | Cross-Source Research Synthesis | P1 | draft | workbench | [usecase-uc19-cross-source-research-synthesis.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc19-cross-source-research-synthesis.md) |
| UC20 | Meeting Capture to Structured Project Update | P1 | draft | workbench | [usecase-uc20-meeting-capture-to-structured-project-update.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc20-meeting-capture-to-structured-project-update.md) |
| UC21 | Automation Escalation from Lightweight Flow to Governed Execution | P1 | draft | cross-product | [usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md](/home/ga/fb1/agentcenter/docs/usecases/usecase-uc21-automation-escalation-from-lightweight-flow-to-governed-execution.md) |

These use cases should sharpen the next concept pass around context packages, artifact-centered work, capture-to-structure loops, and the boundary between lightweight automation and governed capability execution.