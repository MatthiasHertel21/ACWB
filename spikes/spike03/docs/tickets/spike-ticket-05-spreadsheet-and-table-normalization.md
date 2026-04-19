# Spike Ticket 05: Spreadsheet And Table Normalization

Status: draft
Scope: workbench

## Purpose

Replace line-flattened spreadsheet ingestion with structured normalization so sheet, row, column, and table context can survive into retrieval and evidence use.

## Related Step

- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)

## Related Sprint

- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

## Baseline Gap

Current XLSX extraction in [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py) flattens worksheets into tab-separated lines, losing table semantics and making provenance weak.

## User Or Reviewer Outcome

Spreadsheet-based evidence can be retrieved and explained as structured slices with sheet and row context instead of opaque text blobs.

## In Scope

- worksheet-aware normalization
- row and column locator model
- table or region segmentation where practical
- chunking guidance for tabular data
- serialization format that remains inspectable and retrieval-friendly

## Out Of Scope

- formula lineage analysis
- pivot-table semantics
- full spreadsheet rendering in the UI

## Implementation Notes

- the target is not to preserve every spreadsheet affordance; it is to preserve enough structure for trustworthy retrieval
- define how header rows are carried with row slices so chunked tables stay legible
- design the output to support later claim evidence excerpts without requiring cell-by-cell UI immediately

## Technical Questions

1. What is the minimum useful spreadsheet slice: row-based, table-based, or mixed?
2. How should header rows be repeated into chunkable units?
3. How should empty rows, merged cells, and sparse sheets be normalized for retrieval?

## Verification Path

- ingest a representative spreadsheet with multiple sheets
- inspect normalized row or table slices
- confirm retrieval can reference sheet and row provenance

## Evidence To Capture

- example normalized spreadsheet output
- proposed locator schema for sheet and row provenance
- recommendation for row-based versus table-based chunking