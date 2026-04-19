# Spike Sprint 01: Claim Generation Quality

Status: draft
Scope: workbench

## Purpose

Improve claim candidate quality through staged extraction, ambiguity handling, and stronger evidence capture on top of the hardened ingest and retrieval basis.

## Spike Step

[step-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)

## Hypotheses

1. Multi-stage extraction produces fewer noisy or non-standalone claims than one-pass extraction.
2. Ambiguity handling improves later review trust more than additional type sophistication.
3. Better evidence excerpts reduce dismissal rates during review.

## In Scope

- staged extraction pipeline
- ambiguity detection and resolution
- improved evidence excerpt and provenance capture

## Out of Scope

- contradiction handling
- durable relation suggestions
- artifact traceability

## Planned Tickets

- [C01 Multi-Stage Claim Extraction](#c01-multi-stage-claim-extraction)
- [C02 Ambiguity Handling And Standalone Claims](#c02-ambiguity-handling-and-standalone-claims)
- [C03 Evidence Excerpt Quality And Provenance](#c03-evidence-excerpt-quality-and-provenance)

## Demo Or Review Path

Compare claim extraction results on the same project corpus before and after staged processing, then inspect whether users can review the new claims with less confusion.

## Success Criteria

- candidate claims are more self-contained and less rhetorical
- unresolved ambiguity is surfaced rather than silently collapsed
- evidence excerpts make review faster and more confident

## Failure Signals

- staged extraction adds complexity without visible review benefit
- ambiguity handling still produces misleading durable claims
- evidence capture remains too weak to justify review actions

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### C01 Multi-Stage Claim Extraction

Replace one-pass extraction with a staged flow that separates selection, decomposition, and candidate creation.

### C02 Ambiguity Handling And Standalone Claims

Resolve local references when possible and block durable claim creation when ambiguity cannot be resolved safely.

### C03 Evidence Excerpt Quality And Provenance

Improve excerpt selection and source metadata so claim review remains evidence-first.