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

## Relationship to Use Cases

Feature descriptions should reference the use cases they support, but they should not restate entire scenario flows, preconditions, or test matrices. The use case layer remains the canonical source for implementation tracking and verification logic.

---

## Feature Cluster: Artifact Optimization Loops

**Wave:** 2 (planned — not in scope for Wave 1)
**Status:** concept-stage, not yet backed by a use case or detail concept

### What the user can do

Run controlled iterative improvement cycles against a specific deliverable artifact. The user defines an explicit goal (e.g. "sharpen the argumentation", "reduce length by 30%", "resolve all open objections"), and the system executes a bounded improvement loop: Goal → Plan → Act → Measure → Adjust → Repeat — stopping when the goal is met or the iteration budget is exhausted.

### User value

Eliminates the manual edit-review-edit cycle for structured deliverables. The assistant can run multiple refinement passes against an explicit target, with the human reviewing results at checkpoints — not micromanaging each step.

### Key product rules (from source basis)

- A loop is always bound to a specific artifact. There are no tenant-wide or free-roaming loops.
- Every loop requires an explicit, user-defined goal. Implicit or ambient improvement is not a loop.
- Loops degrade gracefully: if the system cannot make meaningful progress, it surfaces findings rather than cycling pointlessly.
- Autonomy levels are configurable: from human-approved-at-every-step to fully-unattended within the iteration budget.

### Multi-artifact loops (core case)

A loop may span multiple artifacts in an adversarial or complementary configuration. The canonical pattern is:

- **Primary artifact:** the deliverable under improvement
- **Counterpart artifact:** a challenger or alternative perspective
- **Judge artifact:** an evaluation surface that scores progress against the goal

This enables structured adversarial refinement (e.g. draft brief vs. counterbrief vs. decision matrix) without requiring manual coordination between artifacts.

### What must exist before this is buildable

1. A use case definition for single-artifact loop behavior
2. A detail concept (`konzept-add-artifact-optimization-loops.md` or equivalent)
3. Explicit integration with the artifact lifecycle model
4. Before the roof concept may reference this: the detail concept must be complete and cross-product behavior must be scoped

### Source basis

`archiv/old_workbench/konzept-add-loops.md` — migration classification: **adapt** (structure and product rules are solid; terminology and integration points need alignment with current document space).