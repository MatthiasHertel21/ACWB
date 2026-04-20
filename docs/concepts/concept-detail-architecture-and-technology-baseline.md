# Concept Detail: Architecture and Technology Baseline

## 1. Purpose

This document defines the initial architectural and technology baseline for AgentCenter and Workbench.

This document is the source of truth for:
- mainstream stack baseline
- product and service separation principles
- contract-first architecture rules
- deployability and observability baseline
- scaling and operability assumptions

## 2. Mainstream Stack Baseline

The target platform uses one mainstream stack family across both products.

- Frontend: React and TypeScript
- Backend APIs: Python and FastAPI
- Persistence: PostgreSQL
- Async execution: durable workers and queue-backed processing
- Identity: enterprise SSO standards and a shared identity baseline

The purpose of this choice is not novelty. It is delivery speed, maintainability, hiring leverage, and compatibility with strong AI-assisted development.

## 3. Product Separation Rule

The two products must preserve separate runtime and service boundaries where they own materially different responsibilities.

- Workbench owns operational work runtime concerns
- AgentCenter owns reusable capability governance runtime concerns

Shared platform capabilities may exist, but they must not collapse product ownership boundaries.

## 4. Contract-First Cross-Product Architecture

Cross-product behavior must rely on explicit contracts rather than a shared implicit operational database. The preferred model is:
- synchronous APIs for discovery and invocation
- asynchronous events for lifecycle and learning
- explicit versioning and compatibility rules

## 5. Data Separation

The architecture should separate:
- product-specific schemas and state
- shared identity baseline
- explicit references and snapshots across boundaries

Implicit shared ownership of operational work state is out of scope.

## 6. AI Runtime Baseline

The AI layer should be multi-provider and routing-aware. AgentCenter owns the central model policy and reusable capability routing. Workbench may use controlled standalone defaults when disconnected.

## 7. Observability Baseline

Observability must include:
- health and readiness
- trace identifiers across product boundaries
- audit-relevant event lineage
- product-specific SLIs and SLOs

Thin observability around AI behavior is insufficient for the target posture.

## 8. Deployability and Operability

The system should be deployable in cloud, on-prem, and mixed topologies. Each application must degrade gracefully when the other is unavailable within its defined standalone scope.

## 9. Scaling Assumption

The target architecture should support roughly 10,000 users through service sizing and operational scaling rather than a later architectural rewrite.

## 10. Mandatory Output Types and Integration Families

### 10.1 Wave-one mandatory set

Output types:
- text and Markdown artifacts for delivery-oriented work
- structured JSON and CSV outputs
- file references and downloadable documents

Integration families:
- REST API baseline for all cross-product contracts
- SAML 2.0 and OIDC for enterprise identity and SSO
- Webhook basics for outbound event notification

### 10.2 Wave-two planned set

- Google Drive read and write integration
- Microsoft 365 file and document integration
- Microsoft Teams notification integration

Wave-two integrations are explicitly planned but not mandatory for wave-one delivery. The wave-one architecture must not make them structurally harder to add.

## 11. Open Questions

- Which service splits are required in wave one versus later?
- Which event backbone and worker patterns best balance simplicity and durability?
- Which observability fields are mandatory for cross-product execution lineage?