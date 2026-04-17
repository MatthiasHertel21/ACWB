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