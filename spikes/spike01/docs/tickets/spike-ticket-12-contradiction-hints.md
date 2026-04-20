# Spike Ticket 12: Contradiction Hints

Status: draft
Scope: workbench

## Purpose

Surface possible contradictions between claim candidates without pretending to fully resolve them.

## Related Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Related Sprint

[Spike Sprint 04: Claim-Aware Reasoning](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-04-claim-aware-reasoning.md)

## User Or Reviewer Outcome

A reviewer can spot likely contradictions and inspect the relevant claims and evidence before deciding what they mean.

## In Scope

- contradiction hints
- side-by-side claim comparison
- evidence inspection for flagged claims

## Out of Scope

- automated contradiction resolution
- global truth arbitration
- workflow escalation for conflict governance

## Implementation Notes

- prefer conservative hinting over aggressive contradiction labeling
- keep time and scope differences visible where possible
- optimize for review support, not automated adjudication

## Verification Path

- prepare source material with conflicting statements
- inspect contradiction hints
- review whether the hints are understandable and not overly noisy

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop