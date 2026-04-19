# Spike Ticket C02: Ambiguity Handling And Standalone Claims

Status: draft
Scope: workbench

## Purpose

Prevent durable claim creation when the source statement cannot be resolved safely, and improve claim readability by rewriting or decomposing ambiguous statements into standalone claims where possible.

## Related Step

- [step-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)

## Related Sprint

- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

## Depends On

- [spike-ticket-c01-multi-stage-claim-extraction.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c01-multi-stage-claim-extraction.md)
- stronger source and locator model from Sprint 1 foundation work

## Baseline Gap

Current claim extraction is prone to producing claims that depend on unresolved references, omitted subjects, or context that only exists in surrounding prose.

## User Or Reviewer Outcome

Reviewers see fewer claims that require rereading the whole source passage just to understand what the claim means.

## In Scope

- ambiguity detection rules
- standalone rewriting or decomposition for resolvable statements
- explicit rejection or downgrade path for unresolved ambiguity
- carry-through of ambiguity markers into review UI

## Out Of Scope

- contradiction handling
- relation inference
- final truth judgments

## Implementation Notes

- prioritize precision over recall; blocking unsafe claims is better than making brittle durable claims
- ambiguity handling should work with durable source locators and excerpts, not only loose text strings
- keep the output inspectable so reviewers can see whether a claim was rewritten, decomposed, or blocked

## Technical Questions

1. Which ambiguity cases are safe to rewrite automatically, and which should be blocked?
2. Should blocked claims be surfaced as review candidates with warnings or dropped entirely?
3. How should decomposed claims keep links back to the same source passage?

## Verification Path

- run ambiguity-heavy source examples through the extraction flow
- compare blocked, rewritten, and decomposed outputs
- inspect whether reviewers find the new claims more understandable without extra context

## Evidence To Capture

- examples of ambiguity categories encountered
- before/after claim wording for rewritten cases
- recommendation on block versus rewrite thresholds