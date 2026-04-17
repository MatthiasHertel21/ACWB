# Usecase UC7: Governed Learning and Change Classification

Status: draft
Scope: agentcenter

## Purpose

This use case defines how learning signals produced in Workbench are classified, risk-assessed, and processed into governed asset changes in AgentCenter — without permitting unreviewed modification of reusable enterprise capability.

## Goal

A learning envelope submitted from Workbench is evaluated against risk class and change type, routed appropriately for review or automatic processing, and applied to agent or organization knowledge only through an approved governance pathway.

## Actors

- Workbench (system, submitting learning envelope)
- AgentCenter Learning Engine (system, classifying and routing)
- Capability Owner (human, reviewing non-trivial changes)
- AI Operations Steward (human, escalation path for high-risk changes)

## Preconditions

- A governed capability invocation or promotion event has produced a learning signal.
- The learning envelope is complete: bounded context, result, correction signal or review annotation, classification, and traceability.
- AgentCenter is available.

## Trigger

Workbench submits a valid learning envelope to AgentCenter after a governed capability interaction, a user correction, or an explicit promotion action.

## Main Flow

1. AgentCenter receives the learning envelope from Workbench.
2. The Learning Engine classifies the change: correction of existing behavior, new behavioral signal, or domain knowledge expansion.
3. The Learning Engine maps the change to the risk class of the source agent and the type of knowledge affected.
4. Based on risk class and agent maturity level:
   - L1–L2: learning envelope is logged but no automatic application occurs; queued for Capability Owner review.
   - L3: low-risk corrections are applied automatically within the defined learning scope; material or ambiguous signals are queued for review.
   - L4: changes at or below the configured promotion threshold are applied automatically; owner is notified.
5. If review is required, the Capability Owner receives a review task with the envelope contents, the proposed change, and the risk classification.
6. Capability Owner approves, rejects, or modifies the proposed change.
7. The outcome — applied, rejected, or modified — is logged with full audit trail.

## Variants and Failure Cases

- **Incomplete envelope:** rejected at intake; Workbench receives a structured error; no partial application.
- **Change exceeds configured risk threshold:** automatically escalated to AI Operations Steward regardless of maturity level.
- **Concurrent conflicting learning signals:** queued and flagged for Capability Owner resolution; not applied until conflict is resolved.
- **AgentCenter unavailable:** learning envelope is retained in Workbench queue and submitted when connectivity is restored.

## Acceptance Criteria

1. Every learning envelope is classified and routed deterministically — no ambiguous intermediate states.
2. No learning is applied to a reusable asset without a complete audit trail entry.
3. Automatic application is only possible for agents at L3+ and only within the configured learning scope.
4. L1 and L2 agents produce no automatic knowledge changes — all signals are queued.
5. Every rejected or modified envelope is traceable back to the Capability Owner decision.

## Test Data

- Valid learning envelope from a low-risk L3 agent interaction (correction signal).
- Learning envelope from an L1 agent (expect: queued for review, no application).
- Learning envelope that exceeds the configured risk threshold (expect: escalated to AI Operations Steward).
- Envelope with missing required fields (expect: intake rejection with structured error).

## Manual Verification

1. Submit a low-risk learning envelope from an L3 agent. Verify automatic application and audit entry.
2. Submit an envelope from an L1 agent. Verify the change is queued — no modification to agent knowledge.
3. Submit an envelope that triggers the risk threshold. Verify escalation to AI Operations Steward.
4. Review the audit log. Verify all outcomes include classification, decision, and traceability.

## Automation Path

- Learning envelope intake and classification unit tests.
- Risk-threshold routing tests per maturity level.
- Audit trail completeness tests for all outcome paths.
- Queue behavior tests when AgentCenter is unavailable.

## Related Concepts

- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md) — Learning Envelope definition, §5
- [concept-detail-governance-policy-and-control-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-governance-policy-and-control-model.md) — Risk classes and maturity levels, §4

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [wave.md](/home/ga/fb1/agentcenter/docs/delivery/wave.md)

## Open Questions

1. Which change types always require Capability Owner review regardless of maturity level?
2. What is the retention period for rejected learning envelopes before they are purged?
3. Should Workbench users receive feedback when their learning signal was applied vs. reviewed vs. rejected?
