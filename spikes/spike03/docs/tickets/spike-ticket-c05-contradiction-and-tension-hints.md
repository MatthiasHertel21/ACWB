# Spike Ticket C05: Contradiction And Tension Hints

Status: draft
Scope: workbench

## Purpose

Define conservative contradiction and tension hints that rely on provenance-rich evidence slices and retrieval traces instead of raw claim text comparison alone.

## Depends On

- [step-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)
- [spike-ticket-c03-evidence-excerpt-quality-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c03-evidence-excerpt-quality-and-provenance.md)
- [spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md)
- [entity-relationship-diagram-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/entity-relationship-diagram-workspace-sources-jobs.md)

## Problem

Naive contradiction detection will overfire if it ignores source revision identity, temporal order, excerpt quality, or whether the compared claims actually rest on comparable evidence slices.

## Planned Hint Preconditions

- both claims have inspectable evidence references
- evidence slices have compatible provenance granularity
- stale-only evidence does not trigger a live contradiction hint by itself
- temporal context is checked before contradiction is shown

## Planned Hint Types

- direct contradiction candidate
- unresolved tension
- likely duplicate phrasing with different evidence
- insufficient evidence to compare

## Evidence To Produce

- a conservative hint rule set
- examples that distinguish contradiction, tension, and not-comparable
- a mapping from hint types to required provenance and retrieval inputs

## Acceptance Criteria

This ticket is complete when contradiction logic is specified as evidence-aware comparison rather than text-only comparison and when stale, low-quality, or temporally superseded evidence is explicitly handled.