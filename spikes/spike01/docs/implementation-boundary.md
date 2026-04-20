# Implementation Boundary

Status: draft
Scope: workbench

## Principle

Spike implementation must be isolated from the future production structure.

## Boundary Rules

1. Keep all spike-only code under `spikes/spike01/app/`.
2. Keep all spike-only documents under `spikes/spike01/docs/`.
3. Prefer fake adapters and local fixtures over early production integration.
4. Do not treat spike storage, APIs, or UI contracts as stable product contracts.
5. Promote only proven slices into the regular app structure later.

## Recommended Development Split

- `app/web/`: spike UI, local state, demo flows
- `app/server/`: optional local extraction, claim helpers, and artifact-generation endpoints

## Promotion Rule

A spike slice may move into the main product path only if:

1. the user value is validated
2. the concept impact is understood
3. the interfaces can be restated as stable contracts
4. the disposable shortcuts are removed or replaced