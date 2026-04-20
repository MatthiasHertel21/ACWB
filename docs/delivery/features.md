# Features

Status: draft
Scope: cross-product

## Purpose

This document describes user-visible feature groups from the user perspective. It is the inspection surface for polish and qualitative product refinement.

Feature means: a **user-visible capability slice** that can be experienced, inspected, evaluated, and polished as part of the product.

This document is not the canonical place for scenario logic or behavioral acceptance. That belongs to use cases.

The distinction is strict:
- `usecases` describe target behavior, scenarios, preconditions, variants, and testability
- `features` describe user-visible capability slices and their product experience

## Working Rules

1. Features are not sprints.
2. Features are not use cases.
3. Features are derived from implemented or planned behavior.
4. Every feature should identify polish opportunities and inspection focus.
5. A feature may support multiple use cases.

## Required Feature Lens

Every feature entry should answer these questions:

1. What can the user do?
2. What is the user value?
3. How is the feature activated or encountered?
4. What should be inspected during manual review?
5. Which polish opportunities are visible?

## Planned Initial Feature Areas

- Workbench exploration mode and transition affordances
- Workbench assistant-first operational workspace
- governed capability invocation from Workbench
- promotion suggestions and reusable asset intake
- AgentCenter reusable capability governance surfaces

## Comparative Candidate Directions

The following feature directions are newly prioritized from the comparative best-practice extraction in [docs/reference/best-practices/best-practices-features.md](/home/ga/fb1/agentcenter/docs/reference/best-practices/best-practices-features.md). They are not all delivery commitments, but they should shape feature clustering and sequencing.

- adaptive intelligence modes behind one coherent Workbench and AgentCenter surface
- answer-first outputs with inspectable provenance and secondary metadata
- Project-scoped continuity and memory as a baseline user experience
- one authoring surface for multiple Artifact output classes
- automation entry ladder from lightweight flow to governed execution
- graph, lineage, and topology as projection surfaces rather than baseline source objects
- first-class publishable or deployable Artifact outcomes
- typed integration surfaces for cross-tool continuity and reusable execution

## Near-Term Feature Implications

- Wave 1 should prioritize answer-first, evidence-aware, project-scoped flows over broad graph or canvas ambitions.
- Wave 1 should preserve one coherent assistant surface while differentiating low-friction and governed paths by behavior rather than by separate user tooling.
- Wave 2 should expand Artifact-centered authoring, publishable outputs, and automation escalation patterns.
- Later waves may broaden projection surfaces, richer integration contracts, and stronger multi-mode execution experiences once the object and governance model is stable.

## Relationship to Use Cases

Feature descriptions should reference the use cases they support, but they should not restate entire scenario flows, preconditions, or test matrices. The use case layer remains the canonical source for implementation tracking and verification logic.

---

## Feature Cluster: Artifact Optimization Loops

**Wave:** 2 (planned — not in scope for Wave 1)
**Status:** concept-stage, not yet backed by a use case or detail concept

### What the user can do

Run controlled iterative improvement cycles against a specific artifact. The user defines an explicit goal (e.g. "sharpen the argumentation", "reduce length by 30%", "resolve all open objections"), and the system executes a bounded improvement loop: Goal → Plan → Act → Measure → Adjust → Repeat — stopping when the goal is met or the iteration budget is exhausted.

### User value

Eliminates the manual edit-review-edit cycle for structured artifacts. The assistant can run multiple refinement passes against an explicit target, with the human reviewing results at checkpoints — not micromanaging each step.

### Key product rules (from source basis)

- A loop is always bound to a specific artifact. There are no tenant-wide or free-roaming loops.
- Every loop requires an explicit, user-defined goal. Implicit or ambient improvement is not a loop.
- Loops degrade gracefully: if the system cannot make meaningful progress, it surfaces findings rather than cycling pointlessly.
- Autonomy levels are configurable: from human-approved-at-every-step to fully-unattended within the iteration budget.

### Multi-artifact loops (core case)

A loop may span multiple artifacts in an adversarial or complementary configuration. The canonical pattern is:

- **Primary artifact:** the artifact under improvement
- **Counterpart artifact:** a challenger or alternative perspective
- **Judge artifact:** an evaluation surface that scores progress against the goal

This enables structured adversarial refinement (e.g. draft brief vs. counterbrief vs. decision matrix) without requiring manual coordination between artifacts.

### What must exist before this is buildable

1. A use case definition for single-artifact loop behavior
2. A detail concept (`concept-add-artifact-optimization-loops.md` or equivalent)
3. Explicit integration with the artifact lifecycle model
4. Before the roof concept may reference this: the detail concept must be complete and cross-product behavior must be scoped

### Source basis

`archiv/old_workbench/concept-add-loops.md` — migration classification: **adapt** (structure and product rules are solid; terminology and integration points need alignment with current document space).

---

## Feature Cluster: Claim-Aware Knowledge Review

**Wave:** 1 candidate
**Status:** concept-backed and spike-backed, not yet promoted to active delivery scope

### What the user can do

Work with project knowledge as inspectable claims rather than only as raw notes, excerpts, and chat turns. The user can extract claim candidates from project material, inspect the evidence behind them, review or dismiss them, search and filter them, inspect why an answer was produced, and surface local contradictions or tensions before they are silently flattened.

### User value

This feature cluster reduces orientation cost in dense projects. It gives the user a practical middle layer between raw source browsing and opaque assistant synthesis: concise statements, explicit evidence, visible disagreement, and a clearer path from project material to artifact decisions.

### Key product rules (from source basis)

- Claims remain derived and inspectable. They are not the primary domain model.
- Every user-visible claim must stay anchored to evidence and source provenance.
- Contradictions are surfaced as review support, not auto-resolved as truth.
- Temporal change and supersession matter and should not be collapsed into naive contradiction.
- Claim-aware experiences must remain optional and must not replace baseline source-based workflows.

### Activation and encounter model

The feature cluster is encountered when a user has already assembled project material and wants stronger orientation, reviewability, or explanation support. It should appear as a compact review and reasoning surface inside the Workbench, not as a separate graph-first mode.

### Wave 1 claim feature focus

The following seven features are the strongest Wave 1 candidates because they are already supported by the current spike direction and have the clearest user-facing value.

| Priority | Feature | User value | Main risk | Main dependencies |
| --- | --- | --- | --- | --- |
| 1 | Claim review workspace | Gives users one place to inspect, accept, dismiss, and correct extracted claims. | Review friction may exceed value if candidate quality is noisy. | claim extraction, evidence references, review state handling |
| 2 | Evidence-first claim cards | Keeps trust anchored in visible excerpts and source context instead of abstract scores. | Cards may become cluttered if evidence presentation is too verbose. | excerpt-level evidence capture, source metadata, compact UI patterns |
| 3 | Claim search and saved views | Makes requirements, decisions, risks, and open questions retrievable faster than raw browsing. | Search may feel redundant if claim typing is weak or inconsistent. | claim typing, text search, review-status filters |
| 4 | Explain this answer | Lets users inspect which claims and evidence supported a given answer or conclusion. | Explanations may become noisy if support selection is weak. | claim-aware retrieval, answer-to-claim trace links |
| 5 | Contradiction and tension hints | Surfaces contested areas early without pretending to arbitrate truth. | False positives can undermine trust quickly. | conservative contradiction detection, side-by-side evidence comparison |
| 6 | Claim timeline and supersession view | Helps users distinguish changed decisions from true conflict. | Time handling may add complexity before source timestamps are reliable. | observed-at data, valid-from or valid-until semantics, supersession rules |
| 7 | Claim-based artifact basis | Makes artifact drafts more inspectable by showing which accepted claims influenced them. | Users may over-trust reviewed claims and under-inspect the source basis. | accepted-claim selection, artifact traceability, basis notes |

### What should be inspected during manual review

- whether users can understand claims without specialist training
- whether evidence is strong enough to justify review actions
- whether contradiction hints feel useful rather than noisy
- whether answer explanations improve trust faster than raw source excerpts alone
- whether claim-assisted artifact work remains optional rather than becoming a hidden requirement

### Polish opportunities

- keep the visual language evidence-first rather than metadata-first
- make review states glanceable without turning the surface into moderation UI
- distinguish changed-over-time from disputed-now
- keep local neighborhoods small and readable instead of expanding into a dense graph surface
- show uncertainty through reasons and provenance, not only through scores

### Source basis

- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)
- [step-02-claim-function-probe.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)
- [spike-ticket-07-claim-candidate-extraction.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-07-claim-candidate-extraction.md)
- [spike-ticket-08-claim-evidence-and-review-panel.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-08-claim-evidence-and-review-panel.md)
- [spike-ticket-09-claim-search-and-filter.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-09-claim-search-and-filter.md)
- [spike-ticket-10-explain-conclusion-from-claims.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-10-explain-conclusion-from-claims.md)
- [spike-ticket-11-premise-and-related-claim-view.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-11-premise-and-related-claim-view.md)
- [spike-ticket-12-contradiction-hints.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/tickets/spike-ticket-12-contradiction-hints.md)