# Spike Ticket C04: Claim Usability Reasons

Status: draft
Scope: workbench

## Purpose

Define short, user-facing reasons that explain why a claim is easy to use, questionable, or blocked for review, based on the hardened source, derived-form, and retrieval model.

## Depends On

- [step-02-claim-evaluation-and-review-signals.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-claim-evaluation-and-review-signals.md)
- [api-and-data-model-workspace-sources-jobs.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/api-and-data-model-workspace-sources-jobs.md)
- [spike-ticket-c03-evidence-excerpt-quality-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-c03-evidence-excerpt-quality-and-provenance.md)
- [spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/tickets/spike-ticket-09-hybrid-resolver-path-and-retrieval-trace.md)

## Problem

Claim review becomes noisy if reasons are detached from the actual source and retrieval model. A claim should not just say that it is weak or strong. It should say why in terms of evidence quality, provenance completeness, ambiguity, and freshness.

## Proposed Reason Families

- evidence sufficiency
- provenance clarity
- ambiguity or unresolved references
- source freshness
- cross-source consistency
- review-needed warnings

## Required Inputs From The Backbone

- source revision identity
- derived form type and locator completeness
- extraction quality flags
- retrieval trace or evidence selection rationale
- stale or superseded state markers

## Planned Output Shape

Each claim should be able to expose:

- `reason_code`
- `short_label`
- `user_facing_text`
- `evidence_refs`
- `severity` with at least `info`, `warning`, `blocking`

## Evidence To Produce

- a compact reason taxonomy
- examples mapped to source and derived-form states
- a rule for when a reason is merely informative versus blocking

## Acceptance Criteria

This ticket is complete when claim review reasons can be specified without falling back to opaque scoring language and when every reason can be traced to source, derived-form, or retrieval-state inputs.