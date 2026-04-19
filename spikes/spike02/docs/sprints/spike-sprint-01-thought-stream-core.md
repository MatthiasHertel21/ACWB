# Spike Sprint 01: Thought Stream Core

Status: draft
Scope: workbench

## Purpose

Establish a Thought Stream as the primary exploration state instead of a plain chat log.

## Spike Step

[step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

## Hypotheses

1. Exploration becomes more useful when the session has durable stream state.
2. A rolling summary can replace raw full-history prompt replay in most cases.
3. Pinned fragments and unresolved questions are enough to carry forward context in wave one.

## In Scope

- Thought Stream domain model
- state persistence changes in the frontend
- rolling summary baseline
- stream-aware chat contract

## Out of Scope

- resolver selection logic
- vector search
- external web evidence

## Planned Tickets

- [T01 Thought Stream Model](#t01-thought-stream-model)
- [T02 Thought Stream UI Wiring](#t02-thought-stream-ui-wiring)
- [T03 Chat Contract V2](#t03-chat-contract-v2)
- [T04 Rolling Summary Baseline](#t04-rolling-summary-baseline)

## Demo Or Review Path

Inspect whether a longer exploratory exchange can continue with stream state, summary, and pinned fragments without replaying the full raw history.

## Success Criteria

- chat state is stored as a Thought Stream
- stream-aware requests work end-to-end
- rolling summary is available and reused

## Failure Signals

- stream state feels like hidden project structure
- summary loses important user intent too quickly
- raw history is still the only viable context source

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### T01 Thought Stream Model

Create a persistent Thought Stream model with turns, focus placeholders, unresolved questions, pinned fragments, and summary fields.

### T02 Thought Stream UI Wiring

Move the current chat UI from plain `chatHistory` to Thought Stream-backed state without breaking the existing conversation surface.

### T03 Chat Contract V2

Update chat requests and responses to carry stream-aware identifiers and context-package references.

### T04 Rolling Summary Baseline

Generate and persist a rolling stream summary suitable for future resolver use.