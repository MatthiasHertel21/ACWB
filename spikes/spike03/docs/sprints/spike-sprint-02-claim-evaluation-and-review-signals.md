# Spike Sprint 02: Claim Evaluation And Review Signals

Status: draft
Scope: workbench

## Purpose

Test whether explainable evaluation reasons, contradiction hints, and supersession signals are strong enough to support everyday review on top of a stronger retrieval and provenance basis.

## Spike Step

[step-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)

## Hypotheses

1. Users trust short evaluation reasons more than opaque confidence scores.
2. Conservative contradiction and supersession hints are useful before full resolution workflows exist.
3. Recheck and disputed states help preserve quality when sources evolve.

## In Scope

- claim usability reasons
- contradiction and tension hinting
- supersession and recheck state handling

## Out Of Scope

- formal governance escalation
- global quality dashboards
- automated final truth labels

## Planned Tickets

- [C04 Claim Usability Reasons](#c04-claim-usability-reasons)
- [C05 Contradiction And Tension Hints](#c05-contradiction-and-tension-hints)
- [C06 Temporal Supersession And Recheck States](#c06-temporal-supersession-and-recheck-states)

## Demo Or Review Path

Inspect a mixed project corpus containing one strong claim set, one weak ambiguous claim set, one genuine contradiction, and one changed-over-time decision.

## Success Criteria

- evaluation reasons are understandable without specialist training
- contradiction hints stay conservative enough to feel useful
- supersession and recheck states prevent naive contradiction handling

## Failure Signals

- review reasons feel redundant or noisy
- contradiction hints create too many false positives
- users cannot distinguish contested-now from changed-over-time

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### C04 Claim Usability Reasons

Add short user-facing reasons for claim quality, evidence sufficiency, and review prompts.

### C05 Contradiction And Tension Hints

Surface conservative contradiction and tension hints together with side-by-side evidence.

### C06 Temporal Supersession And Recheck States

Introduce changed-over-time handling and recheck states for claims affected by newer sources.