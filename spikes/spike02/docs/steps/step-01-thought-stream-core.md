# Step 01: Thought Stream Core

Status: draft
Scope: workbench

## Purpose

This step tests whether Exploration Mode should persist interaction as a Thought Stream rather than as disposable chat.

## Depends On

- [concept-detail-exploration-mode.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-exploration-mode.md)
- [concept-detail-knowledge-governance-and-learning.md](/home/ga/fb1/agentcenter/docs/concepts/concept-detail-knowledge-governance-and-learning.md)

## Questions To Answer

1. Does a Thought Stream improve continuity without introducing structure pressure?
2. Is a rolling summary sufficient to avoid sending raw full history on every request?
3. Which history signals are useful in wave one: recent turns, focus, unresolved questions, pinned fragments?

## In Scope

- Thought Stream state model
- stream-aware chat request contract
- rolling summary baseline
- pinned fragments and unresolved-question placeholders

## Out Of Scope

- governed transfer into AgentCenter
- learning envelopes
- multi-stream orchestration

## Primary Sprints

- [spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)