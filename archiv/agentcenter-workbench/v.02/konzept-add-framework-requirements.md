# Framework Requirements

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Cross-cutting framework requirements that apply to both AgentCenter and Workbench.

---

## Security and Compliance

- All API boundaries between products require authenticated and authorized requests with versioned entitlement tokens
- Learning Envelope API must enforce PII scope declarations and reject envelopes with undeclared personal data
- Capability Concierge policy gates must include security posture checks as a mandatory hard gate tier
- Every cross-product action (execution request, envelope submission, promotion submission) must produce an audit event
- Compliance admin roles must be able to export audit trails without developer access

## Identity and Access

- Neither product maintains its own canonical user or entitlement store
- Identity and entitlements are owned by the shared platform layer
- Both products consume the shared platform's identity API; both must handle platform unavailability gracefully (fail-safe posture)
- Role assignments (Capability Owner, Domain Owner, Power User) are managed in AgentCenter but resolved against the shared platform identity

## Observability and Auditability

- Every agent execution produces: input context snapshot, output, policy decision log, selected agent reference, cost event
- Every learning envelope produces: submission timestamp, scope declaration, acceptance/rejection status
- Every promotion decision produces: candidate ID, reviewer identity, decision, rationale
- Audit events are immutable; retention policy set by Compliance Admin
- Cost events federate to AgentCenter commercial control in near-real time

## Multi-Tenancy and Enterprise Controls

- Both products must support organizational hierarchy (tenant / org unit / team) for entitlement scoping
- Cost attribution must support cost center assignment at the project, team, and org unit level
- Domainpack access can be scoped to org units or roles
- Organization Knowledge access policies are configurable per domain and per consumer (agent vs. Workbench)

## Availability and Resilience

- Workbench must degrade gracefully when AgentCenter is unavailable: assistant continues in standalone mode, governed execution requests queued or surfaced as unavailable with explanation
- AgentCenter must not create hard latency dependencies on Workbench: learning and promotion flows are asynchronous
- Cross-product contracts are versioned; both products must support a one-version migration window

## Privacy

- Project Knowledge remains in Workbench unless explicitly included in a Learning Envelope
- Learning Envelope creation is always user-confirmable (or owner-authorized for auto flows)
- Agent Knowledge is not accessible from Workbench under any configuration
- PII handling follows tenant-level data residency configuration managed in the shared platform layer
