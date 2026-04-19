# Step 02: Multi-Format Normalization And Provenance

Status: draft
Scope: workbench

## Purpose

This step turns the current plain-text-heavy file ingest into a format-aware normalization layer that preserves provenance, locators, and extraction quality across common source types, including attached external evidence already introduced in Spike02.

## Depends On

- [step-01-knowledge-source-and-ingest-backbone.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-knowledge-source-and-ingest-backbone.md)
- [step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)
- [step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

## Questions To Answer

1. How should PDF, DOCX, XLSX, image, and HTML sources be normalized so retrieval remains trustworthy?
2. Which locator model is sufficient for user-facing provenance without overcomplicating the source model?
3. How should weak extraction be surfaced to the user and to retrieval logic?
4. Which format-specific chunking rules are necessary for tables, sections, and OCR blocks?
5. How should explicitly attached web evidence inherit the same normalization and provenance rules as uploaded files?

## In Scope

- format-aware extraction contracts
- page, section, sheet, row, and OCR block locators where relevant
- table-aware normalization and chunking guidance
- extraction quality signals and failure visibility
- HTML normalization for fetched web evidence
- provenance alignment across uploaded files and explicitly attached web evidence

## Out Of Scope

- perfect OCR for all scans
- advanced document layout AI
- connector-specific authorization semantics

## Primary Sprint

- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)