# Spike Ticket 10: Fragment Pinning And History Signals

Status: draft
Scope: workbench

## Purpose

Add explicit history signals so users and the system can carry forward relevant exploration fragments without replaying the entire stream.

## Related Spike Step

[step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

## Related Sprint

[spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

## User Or Reviewer Outcome

Users can explicitly pin useful fragments, and the resolver can prefer them without inventing hidden structure.

## In Scope

- pin and unpin flow for fragments
- unresolved-question and focus signal storage
- resolver input from explicit history signals

## Out Of Scope

- full pattern hint automation
- governed promotion from fragments
- collaborative review workflows

## Implementation Notes

- favor explicit user control over passive automation
- keep signals ignorable and removable
- ensure pinned fragments remain traceable to source turns

## Technical Spec

### Wave-1: Client-Side Only

Fragment pinning is handled entirely in `useProject.ts`. No new backend endpoint in wave one.

### Pin Flow

```
User selects text in a ThoughtTurn → "Pin" action:
  1. Frontend creates Fragment { id: uuid(), turnId, text, pinnedAt: new Date().toISOString() }
  2. Fragment added to activeThoughtStream.pinnedFragments
  3. State persisted to localStorage immediately

On next apiResolveContext call:
  4. pinnedFragments mapped to high-priority ContextRequestItems:
       itemId:     fragment.id
       title:      "Pinned: " + fragment.text.slice(0, 60) + "…"
       sourceText: fragment.text
  5. Resolver treats them as priority-a items (see T08 algorithm step 2a)
```

### Unresolved Questions

`unresolvedQuestions: string[]` on the `ThoughtStream` stores free-text question strings added by the user. These are passed to `POST /thought-streams/{id}/summarize` as context so they survive stream compression. They are displayed as a list below the rolling summary in the UI.

## Verification Path

- pin a fragment from a conversation
- confirm the next resolver request can reference it
- remove the pin and confirm the signal is gone

## Evidence To Capture

- short pinning walkthrough
- observed usefulness or friction
- recommendation for keep, refine, or drop