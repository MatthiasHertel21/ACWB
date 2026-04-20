# Spike Sprint 04: Claim-Aware Reasoning

Status: draft
Scope: workbench

## Purpose

Test whether claim-based explanation, premise surfacing, and contradiction hints create meaningful additional value.

## Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Hypotheses

1. Explanation and premises are stronger value probes than a large graph view.
2. Contradiction hints are useful even without full automated contradiction resolution.
3. Related-claim navigation helps users understand local argument context.

## In Scope

- explain-a-conclusion interaction
- premise surfacing
- contradiction hints
- related-claim navigation

## Out of Scope

- durable truth arbitration
- broad relation taxonomies
- automatic contradiction resolution workflows

## Planned Tickets

- [spike-ticket-10-explain-conclusion-from-claims.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-10-explain-conclusion-from-claims.md)
- [spike-ticket-11-premise-and-related-claim-view.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-11-premise-and-related-claim-view.md)
- [spike-ticket-12-contradiction-hints.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-12-contradiction-hints.md)

## Demo Or Review Path

Compare ordinary grounded answers against claim-aware explanation views and inspect whether contradiction hints improve understanding of contested material.

## Success Criteria

- at least two claim-aware reasoning functions feel clearly useful
- users can understand premises and contradiction hints without specialist training
- the team can identify which claim-aware functions deserve MVP scope

## Failure Signals

- claim-aware reasoning adds explanation noise rather than clarity
- contradiction hints produce too many false positives
- users prefer plain source excerpts over the claim layer

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard