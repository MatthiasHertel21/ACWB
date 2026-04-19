# Spike Ticket 02: Thought Stream UI Wiring

Status: draft
Scope: workbench

## Purpose

Wire the existing chat surface to the Thought Stream state so the user-facing behavior remains simple while the internal model becomes stateful.

## Related Spike Step

[step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

## Related Sprint

[spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

## User Or Reviewer Outcome

The chat still feels lightweight, but turns are clearly backed by an active Thought Stream rather than a raw list.

## In Scope

- frontend state wiring for active Thought Stream
- loading and writing turns through the new model
- clear and reset actions on stream state

## Out Of Scope

- rolling summary generation
- resolver UI
- pattern hint UI

## Implementation Notes

- preserve the current ChatPanel surface in wave one
- keep the delta focused on state and data flow
- avoid introducing visible structural pressure in the UI

## Technical Spec

### Files to Modify

- `src/useProject.ts` — replace `chatHistory: ChatTurn[]` with `thoughtStreams: ThoughtStream[]` and `activeThoughtStreamId: string | null`
- `src/App.tsx` — read/write turns through `activeThoughtStream.turns` instead of `chatHistory`
- Computed helper: `activeThoughtStream` derived via `thoughtStreams.find(s => s.id === activeThoughtStreamId)`

### localStorage Migration

See T01 Technical Spec. T02 assumes T01 migration is already applied. The first render after migration uses the initial `ThoughtStream` created from the migrated `chatHistory` data.

### Reset Behavior

- "New Stream" action: creates a new `ThoughtStream`, sets it as active. Does not clear other streams.
- "Clear" action: clears only the active stream's turns, preserving the stream identity.

## Verification Path

- create a short exploratory conversation
- reload the page and confirm the active stream persists
- reset the stream and confirm state cleanup

## Evidence To Capture

- short UI walkthrough
- observed continuity improvement
- recommendation for keep, refine, or drop