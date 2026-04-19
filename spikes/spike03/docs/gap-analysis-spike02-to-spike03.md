# Gap Analysis: Spike02 Baseline To Spike03 Plan

Status: draft
Scope: workbench

## Purpose

This document maps the current implementation baseline in `spikes/spike01/app/` to the Spike03 plan.

It answers two questions:

1. What does Spike02 already provide in code and behavior?
2. Where does the current Spike03 plan fit well, and where are the main implementation gaps?

## Overall Judgment

The current Spike03 plan is now directionally correct for continuing Spike02.

It fits because it treats Spike02 as the baseline product surface rather than as disposable prototype residue.
It is still ambitious because the current codebase remains heavily spike-shaped in persistence, service boundaries, testing, and vector lifecycle.

Practical reading:

- UX continuation fit: good
- retrieval and ingest productization fit: good
- technical readiness for implementation: medium-low
- risk of hidden platform work inside Sprint 1: high

## Implemented Spike02 Baseline

The following Spike02 outcomes are already materially present in code and should be treated as the continuation baseline for Spike03.

### 1. Thought Stream And Workspace Shell

Implemented in:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)
- [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx)
- [spikes/spike01/app/web/src/types.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/types.ts)

What exists:

- multi-project workspace state
- Thought Streams with `turns`, `rollingSummary`, `currentFocus`, `unresolvedQuestions`, `pinnedFragments`
- one main pane for chat or draft work
- side-panel tabs for Context, Findings, Drafts, Chats, and Linked Projects
- focus targeting for item, claim, chat, and draft

Assessment:

- This is already more than a toy chat shell.
- Spike03 must preserve these surfaces while replacing the storage and service assumptions under them.

### 2. Resolver And Multi-Form Context

Implemented in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)
- [spikes/spike01/app/web/src/api.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/api.ts)

What exists:

- context derivation endpoint for abstract and chunks
- resolver endpoint with `heuristic`, `embedding`, and `mixed` modes
- chat integration that sends `thought_stream_id`, recent turns, rolling summary, and resolved entries

Assessment:

- This is the correct product surface to continue.
- The internal implementation is still spike-grade and not yet durable or inspectable enough for MVP.

### 3. External Evidence Flow

Implemented in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)
- [spikes/spike01/app/web/src/api.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/api.ts)
- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)

What exists:

- SearXNG search sessions
- explicit fetch of result content
- explicit attach flow and `attachedResultIds`
- client-side session storage of search state

Assessment:

- The product semantics are good: attach is explicit.
- Persistence and normalization remain weak.

### 4. File Ingest And Embeddings

Implemented in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)
- [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx)

What exists:

- file ingest for PDF, DOCX, XLSX, text, JSON, and images
- auto-derive of abstract and chunks after ingest
- auto-triggered embedding after chunk derivation
- Chroma-backed vector query path

Assessment:

- The flow is real and usable as a baseline.
- The implementation is fragile and currently proven to break under embedding dimension drift.

### 5. Claims And Artifacts

Implemented in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)
- [spikes/spike01/app/web/src/types.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/types.ts)
- [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx)

What exists:

- claim extraction endpoint
- claim review state in frontend workspace state
- artifact generation and revision flows
- draft basis references in type model

Assessment:

- This is enough to justify a claim track in Spike03.
- It is not yet enough to justify claim-first productization without backbone hardening.

## Current Gaps Against Spike03

### Gap 1: Source Of Truth Still Lives In Local Storage

Observed in:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)

Current state:

- projects, Thought Streams, claims, artifacts, and web search sessions are stored in browser localStorage
- server has no durable project or workspace persistence layer

Impact on Spike03:

- Step 01 is mandatory, not optional
- productizing ingest without productizing workspace persistence would leave the app split between durable and non-durable truth

Planning fit:

- good fit to `T01`, `T02`, and `T03`
- missing nuance in early ticket phrasing before adjustment: Thought Streams and attached evidence also need durability, not only Project Items

### Gap 2: No Durable Backend Model For Thought Streams Or Attached Evidence

Observed in:

- [spikes/spike01/app/web/src/useProject.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/useProject.ts)
- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- Thought Streams are client-side only
- web search sessions are stored in process memory and disappear on restart
- attached evidence is not part of a durable source model

Impact on Spike03:

- If not addressed, retrieval trace and claim provenance will remain partly fake-durable

Planning fit:

- now covered after the planning update
- should be explicit acceptance criteria in Sprint 1

### Gap 3: Vector Lifecycle Is Operationally Unsafe

Observed in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- embeddings use `text-embedding-ada-002` despite Spike02 docs pointing at newer models
- fallback mock embeddings have dimension 128
- real embeddings are 1536-dimensional
- collection identity does not encode embedding contract
- live failure already observed: Chroma collection dimension mismatch

Impact on Spike03:

- `T07` and `T08` are critical-path work
- claim work that depends on retrieval quality should not start before this is stabilized

Planning fit:

- excellent fit to Step 03
- should be elevated as the first technical risk called out in Sprint 3

### Gap 4: Retrieval Is Still Request-Local And Thin

Observed in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- resolver only sees `request.items`
- no durable eligible pool
- no stored retrieval trace beyond returned rationale text
- no persisted operation record for chat or artifact runs
- no policy model beyond caller-provided scope

Impact on Spike03:

- this is fine for Spike02, but insufficient for product traceability and later claim explanation

Planning fit:

- strong fit to `T09`
- Step 03 should be interpreted as both ranking hardening and trace persistence, not only better vector search

### Gap 5: Format Handling Is Too Flat

Observed in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- PDF becomes plain extracted text without page locators
- DOCX becomes joined paragraph text without structure metadata
- XLSX becomes tab-separated lines without sheet, row, or table semantics
- fetched HTML becomes flattened text without durable provenance model

Impact on Spike03:

- retrieval may work superficially, but evidence inspection and claim provenance remain weak

Planning fit:

- very strong fit to `T04`, `T05`, `T06`
- Step 02 is essential if claims are meant to be evidence-first rather than just text-derived

### Gap 6: No Async Job System

Observed in:

- [spikes/spike01/app/web/src/App.tsx](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/App.tsx)
- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- ingest, derive, and embed are chained directly from the UI
- no persisted job status, queueing, retry, or recovery

Impact on Spike03:

- the current UX will not survive larger files, slower providers, retries, or multi-user conditions

Planning fit:

- covered by `T02`, but deserves explicit mention as product-enabling infrastructure, not polish

### Gap 7: Tests Are Essentially Missing

Observed in:

- no test files found under [spikes/spike01/app](spikes/spike01/app)

Current state:

- validation is mostly manual
- Spike02 planned test ideas exist in docs, but not as executable regression coverage

Impact on Spike03:

- release readiness and retrieval hardening cannot be trusted without test coverage

Planning fit:

- strong fit to `T10`, `T11`, `T12`
- should start earlier than Sprint 4 for at least the vector lifecycle regression surface

### Gap 8: Monolithic Server Boundary

Observed in:

- [spikes/spike01/app/server/main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py)

Current state:

- chat, claims, artifacts, retrieval, search, embedding, summarization, and file ingest all live in one module

Impact on Spike03:

- productization work will otherwise accumulate inside one file and become harder to validate or replace

Planning fit:

- implied by the Spike03 planning language about backend seams
- not yet broken into explicit ticket language

Recommendation:

- treat module boundary extraction as part of Sprint 1 and Sprint 3 execution, even if it does not become a first-class ticket title

## Fit Assessment By Spike03 Track

### Foundation Track

Assessment: strong fit, but underestimates how much Spike02 state and control behavior must remain intact.

What fits well:

- durable source backbone
- format-aware normalization
- vector contract hardening
- evaluation and observability

What needed adjustment:

- explicit continuation of Thought Streams
- explicit continuation of attached web evidence semantics
- explicit continuation of project-centric workspace controls

### Claim Track

Assessment: valid, but only after a minimum backbone threshold is reached.

What fits well:

- the current app already has claims and artifact basis surfaces
- claim work can start inside Spike03 without inventing a separate product surface

What remains risky:

- evidence excerpt quality depends on provenance hardening first
- answer explanation depends on stored retrieval and basis traces first
- contradiction and supersession quality will be misleading if source refresh and stale-index behavior are unresolved

## Recommended Execution Order

### Phase 1: Preserve Spike02 While Replacing Source Truth

- implement durable workspace and source persistence
- include Thought Streams and attached evidence references in the durable model
- keep the Spike02 workspace shell unchanged at the user level

### Phase 2: Harden File And Evidence Normalization

- add source locators and provenance for files and attached web evidence
- introduce format-aware chunk preparation

### Phase 3: Fix Vector Lifecycle Before Claim Expansion

- enforce embedding contract metadata
- fix collection versioning and stale index behavior
- add persisted retrieval trace

### Phase 4: Reintroduce Claim Expansion On Hardened Basis

- staged extraction
- evidence excerpt improvement
- explanation and artifact basis through stored traces and reviewed claims

### Phase 5: Add Release Gates

- contract tests
- retrieval eval cases
- regression checks for Thought Stream and explicit attach behavior

## Immediate Priorities For Sprint 1

If implementation starts now, the first priorities should be:

1. Define a durable server-side workspace model that includes Project Items, Thought Streams, and attached evidence references.
2. Separate source records from derived forms and from vector state.
3. Introduce job records for derive and embed flows.
4. Preserve the current Spike02 workspace UX while switching its backing state away from localStorage-only truth.

## Final Conclusion

Spike03 now fits the reality that it must continue Spike02.

The main remaining risk is not planning direction. It is execution scope: the current codebase still hides a large amount of platform work under what looks, in the plan, like normal feature tickets.

The most important discipline for Spike03 is therefore:

- do not regress the validated Spike02 control model
- do not expand claim ambition before vector and provenance safety are real
- do not treat persistence, tests, and module seams as optional cleanup