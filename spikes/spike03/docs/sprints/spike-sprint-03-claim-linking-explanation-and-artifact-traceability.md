# Spike Sprint 03: Claim Linking, Explanation, And Artifact Traceability

Status: draft
Scope: workbench

## Purpose

Validate whether reviewed claims can support local relation views, answer explanation, and artifact basis traceability without graph-first complexity, using the hardened backbone as the source of truth.

## Spike Step

[step-03-claim-linking-explanation-and-artifact-traceability.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-claim-linking-explanation-and-artifact-traceability.md)

## Hypotheses

1. Local relation suggestions are enough for useful explanation and navigation.
2. Claim-based artifact basis improves trust in generated drafts.
3. Traceability is more valuable than broad graph exploration in early phases.

## In Scope

- local relation suggestions
- answer explanation through claims
- claim-based artifact basis and trace links

## Out Of Scope

- graph-first browsing
- broad topic maps
- cross-project relation federation

## Planned Tickets

- [C07 Local Relation Suggestions](#c07-local-relation-suggestions)
- [C08 Answer-To-Claim Explanation](#c08-answer-to-claim-explanation)
- [C09 Claim-Based Artifact Basis](#c09-claim-based-artifact-basis)

## Demo Or Review Path

Inspect one answer and one generated artifact, then verify that the user can see which reviewed claims and evidence materially influenced each output.

## Success Criteria

- answer explanation becomes easier to follow than source-only grounding
- artifact basis is visible and inspectable through claims
- local relation views feel useful without triggering graph sprawl

## Failure Signals

- relation suggestions remain too noisy to aid explanation
- artifact traceability adds complexity without increasing trust
- users demand global graph exploration because local neighborhoods are insufficient

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### C07 Local Relation Suggestions

Add conservative local relation suggestions such as supports, contradicts, and relates-to around focal claims.

### C08 Answer-To-Claim Explanation

Expose a local explanation path from answers to supporting or contested claims and their evidence.

### C09 Claim-Based Artifact Basis

Attach accepted claims explicitly to artifact generation and show the claim basis in the resulting draft.