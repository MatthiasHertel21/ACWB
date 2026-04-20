# Spike Ticket 10: Explain Conclusion From Claims

Status: draft
Scope: workbench

## Purpose

Show how a conclusion or answer can be explained through claims and their supporting evidence.

## Related Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Related Sprint

[Spike Sprint 04: Claim-Aware Reasoning](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-04-claim-aware-reasoning.md)

## User Or Reviewer Outcome

A reviewer can inspect an answer or conclusion and see which claims and evidence support it.

## In Scope

- conclusion explanation view
- link from answer to supporting claims
- evidence visibility

## Out of Scope

- formal proof logic
- complete reasoning trace
- governance-grade audit artifacts

## Implementation Notes

- optimize for useful explanation, not perfect logical completeness
- keep the view local to a current answer or claim set
- avoid overwhelming the user with raw internals

## Verification Path

- generate an answer from project context
- open the explanation view
- inspect whether a reviewer can follow the support structure

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop