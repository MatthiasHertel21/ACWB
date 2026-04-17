# Interaction Model and Interfaces

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Defines how AgentCenter and Workbench interact: execution flows, API contracts, data ownership boundaries, and interface conventions.

---

## Cross-Product Flows

### Execution Request Flow

1. User works in Workbench (project, session, assistant)
2. Assistant identifies need for governed capability
3. Assistant issues execution request to AgentCenter with: capability intent, context packages (session, domainpack reference, project knowledge scope), entitlement token
4. Capability Concierge applies policy gates and scoring, selects agent
5. AgentCenter executes or delegates to the selected agent
6. Result package returned to Workbench (output + cost signal + audit reference)
7. Workbench presents result to user; assistant integrates into working context

### Learning Envelope Flow

1. Workbench session or project generates execution and quality signals
2. Power User or automatic trigger identifies learning-relevant signal set
3. Workbench creates Learning Envelope: scoped signal samples + context metadata + quality signals
4. Envelope transmitted to AgentCenter learning API
5. AgentCenter validates envelope against policy, routes to relevant agent's learning model
6. Agent knowledge updated or queued for review (per agent's learning policy)

### Promotion Candidate Flow

1. Power User or assistant identifies a potentially reusable pattern in Workbench
2. Promotion candidate intake form presented: type selection, description, quality evidence, context reference
3. Candidate submitted to AgentCenter promotion API
4. AgentCenter routes to appropriate reviewer pool based on candidate type
5. Reviewer evaluates, approves, or rejects
6. On approval: new versioned asset created in AgentCenter; Workbench notified

### Policy and Cost Signal Flow

1. AgentCenter publishes policy and cost envelope metadata to Workbench via policy API
2. Workbench uses policy signals to: filter visible capability options, show cost estimates, restrict feature access per entitlement profile
3. Cost events from execution federate back to AgentCenter commercial control

---

## Interface Contracts

### Execution Contract

- **Input:** capability intent, session context package, domainpack reference, entitlement token
- **Output:** result package, cost event, audit reference, execution explanation
- **Versioning:** contract version required on every call
- **Error modes:** policy rejection (with rejection reason), no compliant candidate found, execution timeout

### Learning Envelope Contract

- **Input:** signal batch (samples, metadata, quality signals), agent reference, envelope scope declaration
- **Output:** acceptance acknowledgment, envelope ID for tracking
- **Privacy:** envelope must not contain PII outside declared scope
- **Validation:** envelope schema validated before acceptance

### Promotion Intake Contract

- **Input:** candidate type, description, quality evidence, context reference, submitter metadata
- **Output:** candidate ID, routing assignment, expected review timeline
- **Required fields:** type and description are mandatory; all other fields improve review quality

### Policy API

- **Provides:** current policy classes, change type classifications, auto-promotion rules by asset class
- **Consumed by:** Workbench (feature gating, capability filtering), promotion subsystem
- **Update frequency:** eventual consistency acceptable; Workbench must handle stale policy gracefully

---

## Boundary Rules

- Workbench never directly reads or writes Agent Knowledge
- Workbench never creates or governs Agents — only submits promotion candidates
- AgentCenter never stores Workbench project context beyond the Learning Envelope boundary
- Identity and entitlements pass through the shared platform layer — neither product maintains its own canonical user store
- Commercial events originate from AgentCenter; Workbench receives cost signals but does not own billing state
