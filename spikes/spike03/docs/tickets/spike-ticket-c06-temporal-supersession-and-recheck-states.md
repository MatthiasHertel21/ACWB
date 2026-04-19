# Spike Ticket C06: Temporal Supersession And Recheck States

Status: draft
Scope: workbench

## Purpose

Define how claims move into recheck, superseded, or disputed states when newer source revisions, changed evidence, or refresh events affect their basis.

## Depends On

- [step-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)
- [spike-ticket-03-source-refresh-and-purge-semantics.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-03-source-refresh-and-purge-semantics.md)
- [spike-ticket-08-re-embedding-and-index-refresh.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-08-re-embedding-and-index-refresh.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)

## Problem

Claims are not static. Once the source backbone supports revisions and refresh jobs, claim state must reflect changed evidence instead of pretending old validation is still current.

## Planned State Model

Minimum claim lifecycle additions:

- `accepted`
- `review_needed`
- `recheck_required`
- `superseded`
- `disputed`

## Planned Triggers

- a linked source revision changes
- the previously supporting derived form set becomes stale or superseded
- refresh jobs fail and leave evidence coverage incomplete
- newer evidence narrows, weakens, or reverses the prior basis

## Planning Rule

- claim state transitions should be caused by source and evidence lifecycle events, not by prompt-only heuristics

## Evidence To Produce

- a state transition table
- examples for changed-over-time, obsolete policy, and incomplete refresh coverage
- a rule for when users should see `recheck_required` versus `superseded`

## Acceptance Criteria

This ticket is complete when claim state can be tied to source revision and refresh lifecycle inputs and when temporal change is clearly separated from direct contradiction.