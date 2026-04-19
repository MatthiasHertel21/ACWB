# Spike Tickets

Use this directory for spike-local execution tickets.

Each ticket should:
- support one sprint or one spike step
- keep a tight technical and UX boundary
- state what evidence it should produce

## Planned Ticket Set

### T01 Thought Stream Model

- [spike-ticket-01-thought-stream-model.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-01-thought-stream-model.md)

Related sprint:
- [spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

Outcome:
- Exploration state is stored as a Thought Stream instead of only a raw chat list.

### T02 Thought Stream UI Wiring

- [spike-ticket-02-thought-stream-ui-wiring.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-02-thought-stream-ui-wiring.md)

Related sprint:
- [spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

Outcome:
- The existing chat surface reads and writes Thought Stream state.

### T03 Chat Contract V2

- [spike-ticket-03-chat-contract-v2.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-03-chat-contract-v2.md)

Related sprint:
- [spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

Outcome:
- Chat requests become stream-aware and can reference a Context Package.

### T04 Rolling Summary Baseline

- [spike-ticket-04-rolling-summary-baseline.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-04-rolling-summary-baseline.md)

Related sprint:
- [spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

Outcome:
- The active Thought Stream maintains a compact, reusable summary.

### T05 Derived Context Forms

- [spike-ticket-05-derived-context-forms.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-05-derived-context-forms.md)

Related sprint:
- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

Outcome:
- Project Items can expose source, abstract, and chunk-oriented metadata.

### T06 Abstract And Chunk Derivation

- [spike-ticket-06-abstract-and-chunk-derivation.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-06-abstract-and-chunk-derivation.md)

Related sprint:
- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

Outcome:
- Project Items can produce operational forms for prompt assembly.

### T07 Context Resolver Schema

- [spike-ticket-07-context-resolver-schema.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-07-context-resolver-schema.md)

Related sprint:
- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

Outcome:
- Context Request and Context Package contracts are explicit and testable.

### T08 Minimal Resolver Service

- [spike-ticket-08-minimal-resolver-service.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-08-minimal-resolver-service.md)

Related sprint:
- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

Outcome:
- A small resolver selects eligible context and chooses the right representation.

### T09 Chat Integration With Resolver

- [spike-ticket-09-chat-integration-with-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-09-chat-integration-with-resolver.md)

Related sprint:
- [spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

Outcome:
- Chat no longer assembles flat context locally and instead consumes resolver output.

### T10 Fragment Pinning And History Signals

- [spike-ticket-10-fragment-pinning-and-history-signals.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-10-fragment-pinning-and-history-signals.md)

Related sprint:
- [spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

Outcome:
- Pinned fragments and stream signals become explicit selection hints.

### T11 SearXNG Search And Fetch

- [spike-ticket-11-searxng-search-and-fetch.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-11-searxng-search-and-fetch.md)

Related sprint:
- [spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

Outcome:
- External web evidence can be searched and fetched explicitly.

### T12 Attach Guardrails And Tests

- [spike-ticket-12-attach-guardrails-and-tests.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-12-attach-guardrails-and-tests.md)

Related sprint:
- [spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

Outcome:
- External evidence remains bounded, explicit, and covered by tests.- Resolver and chat contracts have explicit guardrail checks and contract tests.

### T13 File Upload And Text Extraction

- [spike-ticket-13-file-upload-and-text-extraction.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-13-file-upload-and-text-extraction.md)

Related sprint:
- [spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

Outcome:
- Binary files (PDF, DOCX, XLS, images) can be uploaded and converted to plain-text Project Items.

### T14 Embedding Generation

- [spike-ticket-14-embedding-generation.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-14-embedding-generation.md)

Related sprint:
- [spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

Outcome:
- Project Item chunks carry real embeddings stored in a local ChromaDB collection.

### T15 Embedding-Based Resolver Path

- [spike-ticket-15-embedding-based-resolver-path.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-15-embedding-based-resolver-path.md)

Related sprint:
- [spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

Outcome:
- The resolver can rank context candidates by cosine similarity alongside the existing heuristic path.

### T16 File Ingest UI

- [spike-ticket-16-file-ingest-ui.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-16-file-ingest-ui.md)

Related sprint:
- [spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

Outcome:
- Users can add Project Items by uploading files from the context panel.

### T17 Project Shell And Main Chat

- [spike-ticket-17-project-shell-and-main-chat.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-17-project-shell-and-main-chat.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- A project opens into one primary chat-centered workspace instead of the current spike-step UI.

### T18 Chat Composer Ingest

- [spike-ticket-18-chat-composer-ingest.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-18-chat-composer-ingest.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- Files and pasted text can be added to Project Context directly through the main chat composer.

### T19 Side Panel Tabs

- [spike-ticket-19-side-panel-tabs.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-19-side-panel-tabs.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- Secondary project objects are organized in one project-local tabbed side panel.

### T20 Focus And Scope Signaling

- [spike-ticket-20-focus-and-scope-signaling.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-20-focus-and-scope-signaling.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- The chat shows what is in scope and which object is currently in focus.

### T21 Draft Opening And Revision Thread

- [spike-ticket-21-draft-opening-and-revision-thread.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-21-draft-opening-and-revision-thread.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- Drafts open in the main pane and support a dedicated revision thread.

### T22 Linked Project Context

- [spike-ticket-22-linked-project-context.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/tickets/spike-ticket-22-linked-project-context.md)

Related sprint:
- [spike-sprint-05-project-centric-workspace.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-05-project-centric-workspace.md)

Outcome:
- Another project's context can be attached explicitly into the current project chat scope.
