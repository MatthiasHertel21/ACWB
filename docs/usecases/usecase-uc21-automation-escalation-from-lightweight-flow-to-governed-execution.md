# Use Case UC21: Automation Escalation from Lightweight Flow to Governed Execution

Status: draft
Scope: cross-product

## Purpose

Define how a lightweight operational automation path in Workbench should escalate into governed capability execution in AgentCenter when the task exceeds local safety, authority, or capability limits.

## Goal

Allow users to begin with low-friction operational automation and escalate into governed execution without losing context or re-describing the task.

## Actors

- knowledge worker
- Workbench assistant
- AgentCenter capability concierge

## Preconditions

- a Project exists or the task is attached to a bounded operational context
- a lightweight automation or tool-supported path exists in Workbench
- at least one governed execution path exists in AgentCenter for escalated cases

## Trigger

The user initiates a bounded automation or tool-supported task that exceeds local limits because of policy, risk, entitlement, or execution complexity.

## Main Flow

1. The user starts a lightweight automation or operational task in Workbench.
2. Workbench attempts the safe local path.
3. Workbench determines that the task requires governed escalation.
4. Workbench explains the escalation boundary in user-meaningful terms.
5. Workbench assembles the relevant Context Package and submits an Execution Envelope.
6. AgentCenter evaluates the request and returns a governed Result Package or denial outcome.
7. Workbench integrates the result into the active Project or Work Session and preserves the lineage trail.

## Variants and Failure Cases

- AgentCenter denies the escalated action; Workbench preserves state and offers fallback or review
- the escalated path requires approval; a Review Task is created
- the local path remains sufficient; no governed escalation occurs
- execution fails operationally; the failure remains explicit rather than being disguised as a weak result

## Acceptance Criteria

- the user can start from a lightweight path without preconfiguring governed execution
- escalation occurs without losing project context
- the reason for escalation or denial is visible to the user
- resulting governed actions are traceable through explicit lineage objects

## Test Data

- one local automation-capable task
- one policy-restricted or higher-risk variant of the same task
- one approval-required variant

## Manual Verification

1. Start a lightweight automation task in Workbench.
2. Trigger a case that requires governed escalation.
3. Confirm that the system explains the escalation and preserves context.
4. Confirm that the governed result or denial is reflected in the Project or Work Session with traceability.

## Automation Path

- classification coverage for local-path versus escalation-path selection
- contract tests for Context Package, Execution Envelope, and Result Package handoff
- lineage and denial-path verification

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)
- [concept-add-ambiguity-conflict-and-exception-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-ambiguity-conflict-and-exception-model.md)
- [concept-add-system-object-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-system-object-model.md)

## Related Features

- lightweight tool routing
- governed capability invocation
- execution trace surfaces

## Related Delivery Artifacts

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which automation classes remain entirely local in wave one?
- Which escalation reasons should create Review Tasks versus immediate denial outcomes?