# Spike Ticket 09: Claim Search And Filter

Status: draft
Scope: workbench

## Purpose

Test whether claim-oriented search and filtering help users navigate project knowledge faster than raw source browsing.

## Related Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Related Sprint

[Spike Sprint 03: Claim Candidates And Review](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-03-claim-candidates-and-review.md)

## User Or Reviewer Outcome

A reviewer can search and filter claims by text and type to locate relevant requirements, decisions, risks, or open questions.

## In Scope

- text search over claims
- filter by claim type
- filter by review status

## Out of Scope

- semantic global search
- graph navigation as required path
- cross-project search federation

## Implementation Notes

- optimize for speed and clarity over advanced retrieval sophistication
- keep search behavior explainable
- support inspection of source evidence from result items

## Verification Path

- run targeted searches for claims
- compare effort against source-only browsing
- verify filtered views remain understandable

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop