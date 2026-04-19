# Spike Sprint 03: External Evidence And Hardening

Status: draft
Scope: workbench

## Purpose

Add explicit external web evidence via SearXNG and harden the new contracts and guardrails.

## Spike Step

[step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

## Hypotheses

1. Explicit web evidence improves exploration quality when the user controls its use.
2. Ephemeral-by-default web results preserve Exploration Mode boundaries better than automatic persistence.
3. Resolver and chat contracts need direct tests to avoid runtime contract drift.

## In Scope

- SearXNG search and fetch integration
- attach vs ephemeral web evidence behavior
- fragment pinning and history signals
- contract tests and guardrail checks

## Out of Scope

- automatic background web retrieval
- governed learning transfer from web search
- AgentCenter invocation or cross-product sync

## Planned Tickets

- [T10 Fragment Pinning And History Signals](#t10-fragment-pinning-and-history-signals)
- [T11 SearXNG Search And Fetch](#t11-searxng-search-and-fetch)
- [T12 Attach Guardrails And Tests](#t12-attach-guardrails-and-tests)

## Demo Or Review Path

Inspect a flow where the user searches the web, fetches selected results, chooses whether to attach them, and sees that only explicit attachments influence persistent context.

## Success Criteria

- web search is explicit and visible
- fetched results can remain ephemeral by default
- contract and guardrail tests cover the critical flows

## Failure Signals

- external search silently expands context scope
- attached and ephemeral evidence are not clearly separated
- runtime contract mismatches reappear in search or resolver flows

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### T10 Fragment Pinning And History Signals

Expose and persist the minimum useful history signals for resolver selection without turning exploration into mandatory structure.

### T11 SearXNG Search And Fetch

Add explicit external search and optional page fetch as a separate evidence layer.

### T12 Attach Guardrails And Tests

Make attach behavior explicit and add test coverage for resolver, chat, and web evidence contracts.