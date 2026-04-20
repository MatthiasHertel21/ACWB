# Usecase UC13: Claim Review Workspace

Status: draft
Scope: workbench

## Purpose

This use case defines the primary Workbench flow for inspecting extracted claim candidates, reviewing their evidence, and deciding whether they should remain candidate, become accepted, or be dismissed or corrected.

## Goal

User can turn noisy project material into a bounded, inspectable set of reviewed claims without relying on opaque automation.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Workbench project context exists.
- Relevant project items or shared context material are available.
- Claim extraction is available in candidate form.

## Trigger

User wants to organize project knowledge into reviewable statements rather than working only from raw source excerpts.

## Main Flow

1. User selects or includes relevant project material.
2. Workbench extracts claim candidates from the selected material.
3. User opens the claim review workspace.
4. Workbench shows claim text, type, evidence excerpts, and current review state.
5. User accepts, dismisses, or lightly corrects individual claims.
6. Workbench persists the new review state and keeps the claim linked to its evidence basis.
7. Reviewed claims become available to search, explanation, and downstream artifact work.

## Variants and Failure Cases

- Extraction quality is weak, so user dismisses most candidates.
- Evidence is too weak or ambiguous, so claims remain in candidate state.
- User corrects type or wording before accepting a claim.
- Source material changes, so previously reviewed claims require recheck.

## Acceptance Criteria

- User can inspect each claim together with explicit source evidence.
- User can accept, dismiss, and correct claims without leaving the review surface.
- Review state remains visible and durable across later sessions.
- Accepted claims remain traceable to source excerpts and project items.

## Test Data

- sample project notes with repeated requirements
- sample architecture note with one changed decision
- sample implementation assumption that conflicts with a requirement note

## Manual Verification

1. Extract claim candidates from selected project material.
2. Open the claim review workspace.
3. Inspect evidence for at least three claims.
4. Accept one claim, dismiss one claim, and correct one claim.
5. Reload the workspace and verify that review state and evidence links persist.

## Automation Path

- extraction contract tests
- claim review state persistence tests
- evidence reference integrity tests
- regression tests for accepted and dismissed claim filtering

## Related Concepts

- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)
- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Open Questions

- Which correction actions should be supported in Wave 1 without becoming a heavy governance workflow?
- When should a changed source automatically trigger a claim recheck state?