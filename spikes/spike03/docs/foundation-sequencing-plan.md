# Foundation Sequencing Plan

Status: draft
Scope: workbench

## Purpose

This document sequences the first three foundation sprints so Spike03 can move from spike-local behavior to product-grade ingest and retrieval without opening too many moving parts at once.

The goal is not to maximize parallel work. The goal is to preserve the validated Spike02 interaction model while progressively replacing the hidden weak layers underneath it.

## Sequencing Principle

The correct order is:

1. make source and job state explicit
2. make derived forms and provenance reliable across formats
3. harden vector lifecycle and retrieval on top of that durable base

If Sprint 03 starts before Sprint 01 and Sprint 02 define durable source, revision, and derived-form identity, vector hardening will remain coupled to spike-local assumptions.

## Sprint 01: Durable Ingest And Source Lifecycle

Primary goal:

- replace local-only project item truth with durable source, revision, and job concepts

Planning focus:

- T01 Durable Project Item Store
- T02 Ingest Job And Status Model
- T03 Source Refresh And Purge Semantics

What must become stable here:

- durable `Project`, `ProjectWorkspace`, `SourceRecord`, `SourceRevision`, and `SourceAttachment` identity
- explicit job states for ingest, derive, embed, refresh, and purge
- source lifecycle rules that define when derived forms and vectors stay active, become stale, or are purged

Why this sprint comes first:

- all later provenance, embedding, and retrieval rules need stable source and revision identity
- later failure handling cannot be reasoned about if ingest and refresh remain inline best effort work

Exit signal for planning:

- the team can describe where truth lives, which jobs exist, and what a source edit or delete means operationally

## Sprint 02: Format-Aware Normalization And Provenance

Primary goal:

- make extracted structure and provenance legible enough that later retrieval and claim review have trustworthy basis material

Planning focus:

- T04 PDF And DOCX Structural Extraction
- T05 Spreadsheet And Table Normalization
- T06 OCR And HTML Fallback Pipeline

What must become stable here:

- source-level and chunk-level locators
- extraction quality signals and fallback markers
- structured slice representation for documents and tables
- normalization rules for attached web evidence that fit the same source and revision model as uploaded files

Why this sprint comes second:

- T07 through T09 depend on stable derived-form identity and provenance semantics
- claim quality work cannot improve materially if evidence slices are still opaque or lossy

Exit signal for planning:

- the team can define what a chunk, section, table slice, and fallback extraction output mean across the main source formats

## Sprint 03: Vector Lifecycle And Retrieval Hardening

Primary goal:

- harden retrieval only after source identity, derived forms, and provenance semantics are defined
- do that beneath the current Workbench UI so the polished shell remains the stable product surface

Planning focus:

- T07 Embedding Contract And Collection Versioning
- T08 Re-Embedding And Index Refresh
- T09 Hybrid Resolver Path And Retrieval Trace

What must become stable here:

- explicit embedding contract identity
- rules for stale and superseded vectors
- re-embedding triggers and refresh coverage expectations
- retrieval trace shape across policy filters, ranking, and selected evidence slices
- the UI-facing retrieval contract, so the existing project-centric shell, Thought Streams, and explicit attach flow do not need to be redesigned during foundation work

Why this sprint comes third:

- hybrid retrieval without stable contract and provenance rules will only hide root-cause quality problems
- resolver explainability depends on identifiable source, derived-form, and contract records
- keeping the UI fixed during this sprint limits scope and prevents platform work from leaking into unnecessary shell redesign

Exit signal for planning:

- the team can explain which source material was eligible, which contract and collection were used, why specific slices were selected, and how stale vectors are excluded
- the team can keep the current UI surface unchanged while pointing to explicit backend seams that will later support a dedicated transition sprint that moves Workbench V01 planning into `docs/delivery/`

## Cross-Sprint Dependencies

### Sprint 01 -> Sprint 02

- Sprint 02 assumes source revisions and job outcomes already exist as durable references

### Sprint 02 -> Sprint 03

- Sprint 03 assumes derived forms already carry locators, structure markers, and extraction quality metadata

### Sprint 01 -> Sprint 03

- Sprint 03 assumes stale and refresh semantics are defined before vector refresh and collection versioning are finalized

## Risks If Sequencing Is Broken

- starting T07 before T01-T03 will force vector contracts to encode unstable source assumptions
- starting T09 before T04-T06 will bias retrieval around low-quality opaque chunks
- starting claim-layer hardening before Sprint 02 and Sprint 03 are planned will hide evidence quality and retrieval failures behind better prompting

## Recommended Planning Gates

Sprint 01 implementation start is approved only if the following decisions remain fixed:

- `WorkspaceClaim` and `WorkspaceArtifact` persistence stay out of the first cut
- explicit attach of external evidence creates a new `SourceRevision`
- ephemeral web search stays non-durable until attach
- the current Spike02 workspace shell remains the fixed UI baseline during the foundation cut

Before Sprint 02 planning is considered stable:

- source revision lifecycle is documented
- job kinds and status transitions are documented
- refresh and purge semantics are documented

Before Sprint 03 planning is considered stable:

- main derived-form types are documented
- provenance fields are documented
- extraction quality and fallback states are documented

Before claim-track planning is expanded further:

- the team can point to a stable source model, a stable derived-form model, and a stable embedding contract model