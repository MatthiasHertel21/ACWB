# Development Methodology

> Parent concept: [konzept-add-agentcenter-workbench.md](konzept-add-agentcenter-workbench.md)
> Scope: cross-product

Development methodology, QA strategy, and predecessor transition planning for AgentCenter and Workbench.

---

## Development Approach

### Wave Model

Development is organized in waves, not continuous feature releases:

- **Wave 1:** Foundation — core product split, essential capability governance in AgentCenter, assistant-first work core in Workbench, initial cross-product contracts established
- **Wave 2:** Integration depth — full Capability Concierge, learning envelope flows, promotion system, domainpack authoring tooling
- **Wave 3:** Ecosystem — marketplace, advanced commercial control, extended integrations, advanced UX model

Open questions driving Wave 1 scope definition are tracked in the root concept (`konzept-add-agentcenter-workbench.md` → Section 7).

### Contract-First Development

Cross-product features are developed contract-first:
1. Interface contract defined and reviewed before implementation begins
2. Contract version pinned at the start of each wave
3. Both products implement against the contract independently, with integration tests at wave boundaries

---

## QA Strategy

### Product-Level Testing

- Each product maintains its own integration test suite
- Capability Concierge policy logic: deterministic behavior tests required for every policy rule
- Learning envelope validation: schema and privacy compliance tests in CI

### Cross-Product Testing

- Contract conformance tests run on every build against the published interface contract
- End-to-end scenario tests run at wave boundaries: execution request flow, learning envelope flow, promotion flow, policy/cost signal flow

### Predecessor Technology Evaluation

Before adopting any predecessor (vntrAI or AI Workbench) technology asset:
- Asset is evaluated on: current governance depth, ownership clarity, re-usability in the new product split model
- Assets that carry implicit BaaS or platform lock-in patterns are not adopted without isolation layer
- Assets that conflate work context and capability governance are analyzed for decomposition or rebuild

---

## Transition Planning

### Predecessor Domainpacks and Output Definitions

Predecessor domainpack and output-definition assets are not automatically migrated. Each is evaluated:
- **Transform:** Assets structurally compatible with new contracts, needing reformatting only
- **Rebuild:** Assets with embedded executable rules, platform dependencies, or governance conflicts
- **Archive:** Assets with no current domain usage

Evaluation timeline: post Wave 1 (see Open Questions in root concept).

### User Transition

- Workbench users: transition focus on assistant-first work patterns; legacy graph/card mental models reviewed
- AgentCenter users: Capability Owners and Domain Owners trained on new governance tooling; predecessor admin interfaces deprecated on timeline to be determined
