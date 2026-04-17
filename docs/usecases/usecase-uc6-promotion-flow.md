# Usecase UC6: Promotion Flow

Status: draft
Scope: cross-product

## Purpose

This use case defines the intentional transition of a reusable candidate from Workbench into AgentCenter governance.

## Goal

A reusable asset candidate is intentionally moved from Workbench into AgentCenter for review and potential reuse.

## Actors

- Power User
- Capability Owner
- Domain Owner

## Preconditions

- Workbench user has identified a reusable pattern, artifact, or candidate.
- Promotion submission is allowed for the relevant asset class.

## Trigger

User explicitly submits a promotion candidate from Workbench.

## Main Flow

1. User selects a reusable candidate in Workbench.
2. Candidate is packaged and sent to AgentCenter.
3. Responsible owner reviews quality, scope, and governance fit.
4. Candidate is approved or rejected.
5. Approved candidate becomes a governed reusable asset.

## Variants and Failure Cases

- Candidate is rejected with feedback.
- Candidate needs revision before approval.
- Asset class uses low-risk autopromotion rules, but only where owner configuration allows it.

## Acceptance Criteria

- Promotion is always explicit across the product boundary.
- Governance review is clear and auditable.
- Approved candidates become reusable governed assets.
- Rejected candidates produce understandable feedback.

## Test Data

- one reusable local pattern or template candidate
- one low-risk candidate example
- one rejected candidate example

## Manual Verification

1. Create or identify a reusable candidate in Workbench.
2. Submit it for promotion.
3. Review it in AgentCenter as an owner.
4. Approve or reject it.
5. Verify resulting reusable asset state or rejection feedback.

## Automation Path

- promotion candidate submission contract tests
- governance review state transition tests
- reusable asset creation tests on approval

## Related Concepts

- [concept-agentcenter-workbench.md](/home/ga/fb1/agentcenter/docs/concepts/concept-agentcenter-workbench.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)
- [concept-detail-cross-product-interaction.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-cross-product-interaction.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which asset classes should allow low-risk autopromotion in early waves?