# Spike Sprint 02: Context Forms And Resolver

Status: draft
Scope: workbench

## Purpose

Introduce multi-form context preparation and replace flat context assembly with a minimal Context Resolver.

## Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Hypotheses

1. Abstracts and chunks are enough to improve prompt assembly without full retrieval infrastructure.
2. A policy-driven resolver can stay explainable while selecting better context than the current full append approach.
3. Visible rationale is necessary for user trust and reviewer clarity.

## In Scope

- source, abstract, and chunk forms
- context derivation baseline
- Context Request and Context Package contracts
- chat integration with resolver output

## Out of Scope

- final embedding infrastructure
- advanced graph or claim-network fusion
- implicit retrieval outside user-controlled scope

## Planned Tickets

- [T05 Derived Context Forms](#t05-derived-context-forms)
- [T06 Abstract And Chunk Derivation](#t06-abstract-and-chunk-derivation)
- [T07 Context Resolver Schema](#t07-context-resolver-schema)
- [T08 Minimal Resolver Service](#t08-minimal-resolver-service)
- [T09 Chat Integration With Resolver](#t09-chat-integration-with-resolver)

## Demo Or Review Path

Inspect a chat flow where the UI shows selected context elements, chosen representations, and a readable rationale for why they were included.

## Success Criteria

- Project Items can expose derived forms
- resolver returns a structured Context Package
- chat consumes resolver output instead of building a flat context string locally

## Failure Signals

- users cannot understand why an item was chosen
- derived forms drift away from source truth
- the resolver behaves like a hidden search black box

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### T05 Derived Context Forms

Extend the Project Item model with abstract, chunk, and vector-status metadata while keeping the source object authoritative.

### T06 Abstract And Chunk Derivation

Add baseline derivation for summaries and chunks suitable for lightweight retrieval and prompt assembly.

### T07 Context Resolver Schema

Define Context Request and Context Package contracts with explicit consumer, scope, budget, and rationale fields.

### T08 Minimal Resolver Service

Implement the first bounded resolver that filters, ranks, and chooses the representation for each selected object.

### T09 Chat Integration With Resolver

Replace local `chatContextTexts()` assembly with a resolve-then-chat flow grounded in a Context Package.