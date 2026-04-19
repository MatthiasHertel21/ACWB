# Spike Ticket 09: Chat Integration With Resolver

Status: draft
Scope: workbench

## Purpose

Replace local flat context assembly with a resolver-first flow so chat uses a real Context Package.

## Related Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Related Sprint

[spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

## User Or Reviewer Outcome

The chat UI shows the selected context basis from the resolver rather than a locally guessed or concatenated basis.

## In Scope

- resolve-then-chat request flow
- grounding display based on Context Package
- removal or deprecation of flat local context assembly

## Out Of Scope

- artifact integration
- web search integration
- pattern hint UI

## Implementation Notes

- keep the visible chat surface simple
- make the resolver output legible in the basis display
- preserve failure handling when resolve or chat fails independently

## Technical Spec

### Resolve-Then-Chat Flow (Frontend, `App.tsx`)

```
handleSendChat(message):
  1. Build ContextRequest:
       consumer:         'chat'
       items:            activeProject.items.filter(i => i.included).map(toContextRequestItem)
       budgetTokens:     4000
       queryHint:        message
       thoughtStreamId:  activeThoughtStream?.id

  2. Call apiResolveContext(req) → ContextPackage

  3. Call apiSendChat(message, package.entries, activeThoughtStream?.id)
     (entries passed inline in context_package_entries field; contextPackageId echoed back)

  4. On success: append ThoughtTurn, update grounding display from package.entries

  5. On error in step 2: fall back to existing flat context assembly (Spike01 behavior)
     and log a visible warning in the chat UI.
```

### Removal of Local Assembly

`chatContextTexts()` in `App.tsx` is replaced by the `ContextPackage` entries. The flat `context_items` field in `ChatRequest` is retained as a fallback path (error case) but must not be the primary path.

### Grounding Display

`ChatPanel` basis display shows `package.entries.map(e => e.title)`. Package `rationale` is shown as a collapsible detail below the basis list.

## Verification Path

- send chat message with resolver-enabled flow
- inspect grounding labels and rationale in the UI
- confirm behavior when resolver returns a reduced context set

## Evidence To Capture

- UI walkthrough
- observed trust or confusion around selected context
- recommendation for keep, refine, or drop