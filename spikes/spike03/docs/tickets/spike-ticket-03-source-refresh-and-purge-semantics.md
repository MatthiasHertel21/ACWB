# Spike Ticket 03: Source Refresh And Purge Semantics

Status: draft
Scope: workbench

## Purpose

Define and implement the lifecycle rules for what happens when a source changes, is re-ingested, is detached, or is deleted, so chunks, embeddings, and retrieval traces do not silently drift out of sync.

## Related Step

- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)

## Related Sprint

- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

## Baseline Gap

Current derive and embed outputs are attached to in-memory or browser-local item state, with no explicit stale, superseded, or purged semantics when sources change.

## User Or Reviewer Outcome

When a source is updated or removed, the system can explain what derived forms and vectors are now stale, what has been superseded, and what has been purged from active retrieval.

## In Scope

- source refresh semantics after content change
- stale marking for derived forms and vector state
- purge or detach behavior for deleted items and evidence
- retrieval eligibility rules for stale versus purged items
- legible lifecycle status for users and reviewers

## Out Of Scope

- legal retention policy framework
- tenant-level compliance purge guarantees
- full historical reconstruction UI

## Implementation Notes

- distinguish between `stale`, `superseded`, `deleted`, and `purged`
- retrieval should exclude purged material and should not silently prefer stale material without signaling
- attached web evidence should follow the same lifecycle model as uploaded or pasted sources wherever possible
- retrieval traces may reference superseded basis items historically, but active resolution should not use them without explicit policy

## Technical Questions

1. What should happen to old chunks and embeddings after source edits: immediate purge, soft supersession, or both?
2. Should source refresh automatically enqueue derive and embed work, or only mark stale state first?
3. Which states must remain visible in claim and artifact trace views later?

## Verification Path

- update an existing source and confirm derived forms become stale
- rerun derive/embed and confirm stale state clears with new versions
- delete a source and confirm active retrieval no longer includes it
- inspect whether historical basis references remain legible without making deleted material active again

## Evidence To Capture

- lifecycle state matrix for source, derived form, and vector records
- recommended retrieval behavior for stale and purged content
- unresolved product questions around historical trace visibility