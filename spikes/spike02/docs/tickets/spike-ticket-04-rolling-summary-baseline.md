# Spike Ticket 04: Rolling Summary Baseline

Status: draft
Scope: workbench

## Purpose

Create a compact rolling summary for an active Thought Stream so future resolver and chat calls do not depend on raw full-history replay.

## Related Spike Step

[step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

## Related Sprint

[spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

## User Or Reviewer Outcome

Reviewers can see a compact stream summary that captures the current thread without exposing raw full history by default.

## In Scope

- rolling summary generation baseline
- summary persistence on the Thought Stream
- refresh trigger strategy for wave one

## Out Of Scope

- final summarization quality tuning
- governance export behavior
- automated fragment detection

## Implementation Notes

- prefer a small, predictable summary shape
- keep summary refresh bounded and inspectable
- treat summary as operational aid, not as source truth

## Technical Spec

### Rolling Summary Trigger — Wave-1 Rule

After every **5th turn** appended to the active stream, automatically call `POST /thought-streams/{id}/summarize`. Also callable explicitly via a "Refresh summary" button.

Rationale: lazy-on-read is rejected because it makes token usage unpredictable. Time-based triggers require background workers. Turn-count is simple, deterministic, and inspectable.

### POST /thought-streams/{stream_id}/summarize

```
Request:  {
  "turns": [{ "id": string, "role": string, "text": string }],
  "current_summary": string | null
}
Response: { "summary": string }
```

Server generates the summary via LLM: condense provided turns into 3–5 sentences covering key intent, open questions, and decisions. If `current_summary` is non-null, use it as prior context for the next condensation.

### Summary Shape on ThoughtStream

```
rollingSummary: string  // target ≤ 300 words; empty string on new stream
```

## Verification Path

- create a multi-turn conversation
- trigger or observe summary refresh
- inspect summary reuse in the next request

## Evidence To Capture

- before and after summary example
- observed information loss or gain
- recommendation for keep, refine, or drop