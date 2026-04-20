# Spike Sprint 03: Claim Candidates And Review

Status: draft
Scope: workbench

## Purpose

Introduce a minimal claim layer with evidence links and a lightweight review flow.

## Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Hypotheses

1. Claim candidates are understandable when tied to explicit evidence.
2. A small claim type set is enough for early value.
3. Review actions such as accept, dismiss, and correct are sufficient for the spike stage.

## In Scope

- claim candidate extraction
- evidence references
- small claim type set
- lightweight review state

## Out of Scope

- advanced claim relations
- contradiction handling beyond simple hints
- graph-first claim navigation

## Planned Tickets

- [spike-ticket-07-claim-candidate-extraction.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-07-claim-candidate-extraction.md)
- [spike-ticket-08-claim-evidence-and-review-panel.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-08-claim-evidence-and-review-panel.md)
- [spike-ticket-09-claim-search-and-filter.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-09-claim-search-and-filter.md)

## Demo Or Review Path

Extract claims from a realistic project corpus, inspect the evidence links, and review a small set of candidates with accept, dismiss, and correction actions.

## Success Criteria

- claim candidates are explainable and not opaque
- evidence links are strong enough to let a reviewer judge claim quality
- claim search already shows value over source-only browsing

## Failure Signals

- claim candidates are too noisy to review efficiently
- evidence links are too weak to support trust
- the review flow creates more friction than value

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard