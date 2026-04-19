# Spike Sprint 02: Format-Aware Normalization And Provenance

Status: draft
Scope: workbench

## Purpose

Move from generic text extraction to format-aware normalization that preserves provenance and improves retrieval quality across document types.

## Spike Step

- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)

## Hypotheses

1. Plain-text extraction alone is insufficient for product-grade RAG over mixed document formats.
2. Locator metadata materially improves inspectability and downstream evidence use.
3. Tables and OCR outputs need their own normalization rules to avoid weak chunks and misleading retrieval.

## In Scope

- format-specific extraction contracts
- page, section, sheet, row, and OCR locators where available
- table-aware normalization
- HTML normalization for fetched web content

## Out Of Scope

- perfect OCR for all inputs
- full visual layout understanding
- vendor-specific connector semantics

## Planned Tickets

- T04 PDF And DOCX Structural Extraction
- T05 Spreadsheet And Table Normalization
- T06 OCR And HTML Fallback Pipeline

## Success Criteria

- at least four source types produce provenance-rich normalized outputs
- weak extraction is surfaced instead of silently accepted
- table and section structures survive into chunk preparation

## Failure Signals

- structured locators are missing for common formats
- spreadsheets flatten into low-value text blobs
- OCR failure is indistinguishable from empty content