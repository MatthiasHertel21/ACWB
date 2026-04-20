# Usecase UC15: Claim Contradiction and Tension Handling

Status: draft
Scope: workbench

## Purpose

This use case defines how Workbench surfaces possible contradictions or tensions between claims so users can inspect and resolve them deliberately.

## Goal

User can spot materially conflicting or tension-filled statements in project knowledge before they silently distort answers, decisions, or artifact drafts.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Claim candidates or reviewed claims exist.
- Claims carry at least minimal type, evidence, and provenance information.
- Contradiction or tension detection is available as conservative hinting.

## Trigger

User wants to inspect contested project knowledge, or the system detects a likely contradiction affecting a requirement, decision, risk, or high-authority fact.

## Main Flow

1. User opens a contradiction or tension surface from a claim, answer, or review workspace.
2. Workbench shows one or more flagged claim pairs or local tension groups.
3. User inspects the claims side by side with their evidence.
4. Workbench shows visible scope and time qualifiers where available.
5. User decides whether the situation is a real contradiction, a timeline change, or a related but distinct statement.
6. Workbench records the resulting review outcome or leaves the claims contested.
7. Downstream retrieval and artifact work can account for the contested state.

## Variants and Failure Cases

- Apparent contradiction is actually supersession across time.
- Claims differ by scope, so they should remain separate rather than disputed.
- Detection is too noisy, so users ignore the surface and trust degrades.
- Contradiction affects an active requirement or decision and should trigger stronger review visibility.

## Acceptance Criteria

- User can inspect flagged contradictions or tensions directly from Workbench.
- Evidence and basic temporal or scope information are visible for each flagged claim.
- User can distinguish between contradiction, supersession, and related-but-distinct outcomes.
- Contested claims remain visible to later answer and artifact flows.

## Test Data

- requirement note stating offline mode is mandatory
- implementation note stating constant connectivity is acceptable
- older decision note and newer superseding decision note

## Manual Verification

1. Prepare project material with one genuine contradiction and one timeline change.
2. Open the contradiction or tension surface.
3. Inspect both cases side by side.
4. Verify that one case can remain contested and the other can be treated as supersession.
5. Ask a downstream question and verify that contested material is still represented.

## Automation Path

- contradiction hint generation tests
- temporal or scope disambiguation tests
- review outcome persistence tests for disputed and superseded states
- downstream retrieval tests for contested claims

## Related Concepts

- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- Which contradiction classes deserve a dedicated user-facing label in Wave 1?
- When should tension remain implicit and when should it trigger an explicit review prompt?