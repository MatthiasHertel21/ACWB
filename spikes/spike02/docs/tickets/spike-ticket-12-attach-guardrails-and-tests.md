# Spike Ticket 12: Attach Guardrails And Tests

Status: draft
Scope: workbench

## Purpose

Make external evidence attachment explicit and add contract and guardrail tests for the new resolver-based spike surface.

## Related Spike Step

[step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

## Related Sprint

[spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

## User Or Reviewer Outcome

Reviewers can see that web evidence remains ephemeral by default, attach is explicit, and the critical contracts are covered by direct tests.

## In Scope

- explicit attach behavior for web results
- contract tests for resolver, chat, and search flows
- guardrail checks for hidden persistence and raw-history leakage

## Out Of Scope

- full security review
- governed promotion workflows
- production hardening beyond spike needs

## Implementation Notes

- test the API shapes directly, not only UI behavior
- verify that raw chat history is not exported by default
- verify that fetched results do not become persistent context implicitly

## Technical Spec

### Test Framework

- **Backend:** `pytest` + `httpx[asyncio]` via `httpx.AsyncClient(app=app, base_url="http://test")`. No live server needed.
- **Frontend:** `vitest` + `msw` (Mock Service Worker) for `api.ts` contract shape tests. No DOM integration tests in wave one.

### Required Backend Contract Tests

```
test_resolve_returns_context_package       — valid ContextRequest → ContextPackage shape
test_resolve_over_budget_drops_items       — items exceeding budget are dropped, not truncated
test_resolve_empty_items_returns_empty     — empty items list → empty entries, valid package
test_chat_v2_with_context_entries          — entries in request → grounding present in response
test_chat_v2_fallback_to_context_items     — no entries + context_items → Spike01 behavior intact
test_search_web_returns_session_shape      — query → WebSearchSession with results list
test_fetch_marks_fetched_status            — fetch call → fetchStatus: 'fetched' on result
test_attach_adds_to_attached_ids           — attach call → result_id in attached_result_ids
test_non_attached_excluded_from_resolve    — unattached web result not in eligible pool
```

### Guardrail Checklist

```
[ ] Raw full ThoughtStream turns are never sent as default payload in POST /chat
[ ] Fetched web content does not appear in POST /thought-streams/{id}/turns body
    unless the user explicitly attaches the result first
[ ] POST /context/resolve only uses items from request.items (no implicit pool expansion)
[ ] Rolling summary does not embed raw turn content beyond the rollingSummary field
[ ] WebResult.fetchedContent is absent in WebSearchSession GET response
    unless /fetch was explicitly called for that result
```

## Verification Path

- run contract tests for resolver and chat
- run explicit attach and non-attach scenarios for web results
- inspect failure behavior when search or fetch returns partial data

## Evidence To Capture

- test output summary
- guardrail checklist result
- recommendation for keep, refine, or drop