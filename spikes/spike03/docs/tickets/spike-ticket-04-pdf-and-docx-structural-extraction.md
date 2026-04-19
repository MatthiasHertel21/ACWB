# Spike Ticket 04: PDF And DOCX Structural Extraction

Status: draft
Scope: workbench

## Purpose

Upgrade PDF and DOCX extraction from plain flattened text toward structure-aware normalized output with usable provenance and locators.

## Related Step

- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)

## Related Sprint

- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

## Baseline Gap

Current extraction in [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py) turns PDFs and DOCX files into plain text without durable page, section, or block locators.

## User Or Reviewer Outcome

Users can inspect where a chunk or claim excerpt came from in a PDF or DOCX source using page or section-level provenance rather than opaque free text alone.

## In Scope

- page-aware PDF extraction metadata
- heading or section-aware DOCX extraction metadata
- normalized block model for paragraphs, tables, and headings where practical
- locator model suitable for chunk provenance and evidence excerpts

## Out Of Scope

- perfect layout reconstruction
- scanned-PDF OCR quality work
- full style-preserving document rendering

## Implementation Notes

- preserve current fallback to plain text if richer extraction fails, but surface that degradation explicitly
- define one normalized source-block shape that both PDF and DOCX flows can emit
- keep the representation inspectable and easy to serialize; the goal is provenance and retrieval quality, not document re-rendering

## Technical Questions

1. What is the minimum normalized block schema that works for both PDF and DOCX?
2. Should tables in DOCX be emitted as separate table blocks immediately or only marked for later table-aware processing?
3. Which locator granularity is enough for user-facing evidence review: page + block, section + paragraph, or both?

## Verification Path

- ingest one representative PDF and one DOCX document
- inspect normalized blocks and locators
- confirm chunk records can carry locator references back to page or section origin

## Evidence To Capture

- example normalized output for one PDF and one DOCX file
- list of locator fields carried into chunk provenance
- observed failure cases and fallback behavior