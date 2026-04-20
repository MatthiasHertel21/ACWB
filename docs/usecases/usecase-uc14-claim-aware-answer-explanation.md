# Usecase UC14: Claim-Aware Answer Explanation

Status: draft
Scope: workbench

## Purpose

This use case defines how a user inspects an answer, conclusion, or recommendation through the claims and evidence that supported it.

## Goal

User can understand why the assistant produced a given answer without having to reconstruct the support structure manually from raw source excerpts.

## Actors

- Enterprise Employee
- Analyst
- Specialist

## Preconditions

- Workbench chat or answer generation is available.
- Claim-aware retrieval or claim-aware support selection is available.
- Relevant claims remain linked to source evidence.

## Trigger

User wants to inspect the support basis of an answer, recommendation, or conclusion.

## Main Flow

1. User asks a project question or requests a recommendation.
2. Workbench produces an answer.
3. User opens the explanation surface for that answer.
4. Workbench shows which claims contributed to the answer.
5. User expands one or more claims to inspect supporting evidence.
6. User optionally navigates to nearby related or contested claims.
7. User decides whether the answer is usable, contested, or needs revision.

## Variants and Failure Cases

- No claim layer is available, so explanation falls back to source-based grounding only.
- An answer relies on low-confidence or disputed claims, so explanation shows uncertainty signals.
- User finds that the answer omits an important contradictory claim and asks for reconsideration.
- The support structure is too dense, so Workbench keeps the explanation local and summarized.

## Acceptance Criteria

- User can open an explanation view from a current answer.
- Explanation shows supporting claims and evidence links in a readable local structure.
- Disputed or low-confidence claims are distinguishable from accepted support.
- User can judge whether the answer is well-supported without specialist training.

## Test Data

- one question answered from well-supported claims
- one question answered from partially contested claims
- one question where no claim layer is available and the system must fall back to source grounding

## Manual Verification

1. Ask a project question with claim-backed context.
2. Open the explanation view for the returned answer.
3. Inspect at least two supporting claims and their evidence.
4. Verify that contested or weaker support is visibly marked.
5. Trigger a follow-up question based on the explanation and verify that the answer can be refined.

## Automation Path

- answer-to-claim trace link tests
- evidence expansion tests
- fallback tests when no claim evidence layer is available
- UI contract tests for explanation payload shape

## Related Concepts

- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)

## Related Features

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)

## Related Delivery Artifacts

- [features.md](/home/ga/fb1/agentcenter/docs/delivery/features.md)
- [roadmap.md](/home/ga/fb1/agentcenter/docs/delivery/roadmap.md)

## Open Questions

- What is the smallest useful explanation payload before the view becomes noisy?
- Which claim states should be hidden by default and only shown on demand?