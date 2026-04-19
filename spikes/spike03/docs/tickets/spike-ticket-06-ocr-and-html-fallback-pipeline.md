# Spike Ticket 06: OCR And HTML Fallback Pipeline

Status: draft
Scope: workbench

## Purpose

Make weak extraction cases visible and normalized enough for later retrieval rather than silently collapsing them into low-confidence plain text.

## Related Step

- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)

## Related Sprint

- [spike-sprint-02-format-aware-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-02-format-aware-normalization-and-provenance.md)

## Baseline Gap

Current OCR and fetched HTML handling in [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py) produces plain text with little explicit quality metadata or normalized provenance.

## User Or Reviewer Outcome

Users can tell when source extraction is weak or degraded, and attached web evidence follows the same normalization and provenance rules as uploaded files.

## In Scope

- OCR extraction quality flags
- normalized block output for OCR text and fetched HTML text
- fallback behavior when OCR or fetch cleaning is weak
- provenance alignment between attached web evidence and uploaded files

## Out Of Scope

- full visual OCR understanding
- browser-grade page rendering fidelity
- large-scale crawling strategy

## Implementation Notes

- preserve explicit attach semantics from Spike02
- fetched web evidence should become a durable source snapshot before later derive and embed work
- define a visible warning model for weak extraction rather than only returning empty or low-value text

## Technical Questions

1. Which quality signals should be carried for OCR and HTML extraction?
2. What is the minimum normalized block model shared between OCR and fetched HTML?
3. How should partial fetch failure or partial OCR confidence affect retrieval eligibility?

## Verification Path

- ingest one image-based source and one attached web page
- inspect normalized output and quality flags
- confirm retrieval can distinguish strong from weak extracted evidence

## Evidence To Capture

- example OCR and HTML normalized outputs
- list of proposed quality and warning signals
- recommendation for retrieval behavior under weak extraction