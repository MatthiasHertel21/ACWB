# Spike Tickets

Use this directory for spike-local execution tickets.

Each ticket should:
- support one sprint or one spike step
- keep a tight technical and UX boundary
- state what evidence it should produce

## Planned Ticket Set

Foundation track:

### T01 Durable Project Item Store

- [spike-ticket-01-durable-project-item-store.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-01-durable-project-item-store.md)

Related sprint:
- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

Outcome:
- Project items, derived forms, and source metadata stop living only in spike-local frontend state.

### T02 Ingest Job And Status Model

- [spike-ticket-02-ingest-job-and-status-model.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-02-ingest-job-and-status-model.md)

Related sprint:
- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

Outcome:
- File ingest, derivation, embedding, refresh, and failure states become explicit jobs instead of inline best-effort work.

### T03 Source Refresh And Purge Semantics

- [spike-ticket-03-source-refresh-and-purge-semantics.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-03-source-refresh-and-purge-semantics.md)

Related sprint:
- [spike-sprint-01-durable-ingest-and-source-lifecycle.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-durable-ingest-and-source-lifecycle.md)

Outcome:
- Source updates, deletions, and re-ingest flows have consistent effects on chunks, embeddings, and retrieval eligibility.

### T04 PDF And DOCX Structural Extraction

- [spike-ticket-04-pdf-and-docx-structural-extraction.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-04-pdf-and-docx-structural-extraction.md)

Related sprint:
- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

Outcome:
- Section, page, and block provenance become available for common document formats.

### T05 Spreadsheet And Table Normalization

- [spike-ticket-05-spreadsheet-and-table-normalization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-05-spreadsheet-and-table-normalization.md)

Related sprint:
- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

Outcome:
- Tabular inputs stop collapsing into opaque plain text and become retrievable as structured slices.

### T06 OCR And HTML Fallback Pipeline

- [spike-ticket-06-ocr-and-html-fallback-pipeline.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-06-ocr-and-html-fallback-pipeline.md)

Related sprint:
- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

Outcome:
- Weak extraction cases remain visible and fall back gracefully instead of silently degrading retrieval quality.

### T07 Embedding Contract And Collection Versioning

- [spike-ticket-07-embedding-contract-and-collection-versioning.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-07-embedding-contract-and-collection-versioning.md)

Related sprint:
- [spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md)

Outcome:
- Vector collections are tied to one embedding contract so model and dimension drift no longer corrupt indexing.

### T08 Re-Embedding And Index Refresh

- [spike-ticket-08-re-embedding-and-index-refresh.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-08-re-embedding-and-index-refresh.md)

Related sprint:
- [spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md)

Outcome:
- Source changes can trigger safe re-embedding and stale index detection instead of silent mismatch.

### T09 Hybrid Resolver Path And Retrieval Trace

- [spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md)

Related sprint:
- [spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-vector-lifecycle-and-retrieval-hardening.md)

Outcome:
- Resolver selection becomes stronger and more legible through policy filters, hybrid ranking, representation choice, and stored trace data.

### T10 Contract Test Suite

Related sprint:
- [spike-sprint-04-evaluation-observability-and-release-gates.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-04-evaluation-observability-and-release-gates.md)

Outcome:
- Ingest, retrieval, and vector lifecycle contracts become directly testable and regression-resistant.

### T11 Retrieval Eval Corpus And Quality Gates

Related sprint:
- [spike-sprint-04-evaluation-observability-and-release-gates.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-04-evaluation-observability-and-release-gates.md)

Outcome:
- Retrieval quality is judged against explicit evaluation cases instead of anecdotal demos.

### T12 Observability, Retry, And Release Gates

Related sprint:
- [spike-sprint-04-evaluation-observability-and-release-gates.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-04-evaluation-observability-and-release-gates.md)

Outcome:
- The productization path gains metrics, retry policy, and minimum release gates for promoting the backbone toward MVP.

## Claim Track Tickets

Claim work remains part of Spike03, but depends on the foundation track above.

### C01 Multi-Stage Claim Extraction

- [spike-ticket-c01-multi-stage-claim-extraction.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c01-multi-stage-claim-extraction.md)

Related sprint:
- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

Outcome:
- Claim generation is split into explicit stages instead of one-pass extraction.

### C02 Ambiguity Handling And Standalone Claims

- [spike-ticket-c02-ambiguity-handling-and-standalone-claims.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c02-ambiguity-handling-and-standalone-claims.md)

Related sprint:
- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

Outcome:
- Unresolved ambiguity is surfaced and durable claims become more standalone.

### C03 Evidence Excerpt Quality And Provenance

- [spike-ticket-c03-evidence-excerpt-quality-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c03-evidence-excerpt-quality-and-provenance.md)

Related sprint:
- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

Outcome:
- Claim review uses stronger excerpts and more legible provenance metadata from the hardened source layer.

### C04 Claim Usability Reasons

- [spike-ticket-c04-claim-usability-reasons.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c04-claim-usability-reasons.md)

Related sprint:
- [spike-sprint-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-claim-evaluation-and-review-signals.md)

Outcome:
- Claims expose short, user-facing quality and review reasons.

### C05 Contradiction And Tension Hints

- [spike-ticket-c05-contradiction-and-tension-hints.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c05-contradiction-and-tension-hints.md)

Related sprint:
- [spike-sprint-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-claim-evaluation-and-review-signals.md)

Outcome:
- Workbench surfaces conservative contradiction and tension hints with evidence.

### C06 Temporal Supersession And Recheck States

- [spike-ticket-c06-temporal-supersession-and-recheck-states.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c06-temporal-supersession-and-recheck-states.md)

Related sprint:
- [spike-sprint-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-claim-evaluation-and-review-signals.md)

Outcome:
- Changed-over-time and recheck semantics become explicit in the claim layer.

### C07 Local Relation Suggestions

Related sprint:
- [spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md)

Outcome:
- Claims can expose conservative local support, contradiction, and relatedness suggestions.

### C08 Answer-To-Claim Explanation

Related sprint:
- [spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md)

Outcome:
- Users can inspect which claims and evidence supported a given answer.

### C09 Claim-Based Artifact Basis

Related sprint:
- [spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-03-claim-linking-explanation-and-artifact-traceability.md)

Outcome:
- Artifact drafts expose which accepted claims influenced their structure and basis.