# Tutorial v1 — Feature Gates Matrix (v0)

Stand: 2. März 2026  
Zweck: Konkrete Zuordnung **Feature-Gate → UI-Stellen → Frontend-API → Backend-Endpoints**.

Hinweis: Das ist bewusst *mechanisch* formuliert, damit man die Gates 1:1 im Code prüfen kann.

---

## 1) Prinzip

- **Ein Gate** ist ein String (z. B. `F_APPROVE`).
- Frontend blendet UI aus oder disabled Aktionen.
- Backend sollte *zusätzlich* serverseitig prüfen, sobald Challenge-State persistiert ist.
- RBAC (Capabilities) bleibt bestehen; Challenges sind ein **zusätzlicher** Progress-Gate (nicht Security-Ersatz).

---

## 2) Gate → UI/Frontend/Backend

| Gate | Typische UI-Stellen (Frontend) | Frontend API (frontend/src/api.ts) | Backend Endpoints (FastAPI) | Notizen |
|---|---|---|---|---|
| `F_CHAT_WISH` | Chat Input / Send Button | `POST /sessions/{id}/messages` (indirekt via `sendMessage`-Funktion) | `POST /sessions/{session_id}/messages` | Kern-Flow „Wunsch → Patch“ |
| `F_CONFIRM` | Klick auf graues Artefakt / Confirm im Kontextmenü | (in der Regel: Chat/GraphPatch apply; abhängig von UI-Flow) | (bestätigen läuft meist als Patch/Trace; kein separater Confirm-Endpoint in v0) | Wenn ihr Confirm als eigene Aktion wollt, wäre ein eigener Endpoint sinnvoll |
| `F_EDIT` | Detail-Overlay: Edit/Save Title/Body | (je nach Implementierung: Node/Artifact patch calls) | z. B. `PATCH /nodes/{id}` / `PATCH /artifacts/{id}/context` (Context), plus ggf. Node-Update | In v0 existiert sicher: `PATCH /artifacts/{artifact_id}/context` |
| `F_MARKDOWN` | Preview-Toggle / Markdown-Renderer sichtbar | kein Backend nötig | – | Reiner UI/Renderer-Gate |
| `F_ZOOM` | Zoom Controls im Graph + „Zoom steuert KI-Kontext“-Hint | `GET /graphs/{graph_id}/view?zoom=...` | `GET /graphs/{graph_id}/view` | Zoom beeinflusst Slice und Kontext |
| `F_UNDO_REDO` | Toolbar: Undo/Redo Buttons + Chat Commands | `undo()`, `redo()` | `POST /traces/{trace_id}/undo`, `POST /traces/{trace_id}/redo` | benötigt `undo_token` |
| `F_LOCKS` | Lock/Unlock Buttons, Lock-Status Badge | `getArtifactLock`, `acquireArtifactLock`, `releaseArtifactLock` | `GET /artifacts/{id}/lock`, `POST /artifacts/{id}/lock`, `DELETE /artifacts/{id}/lock` | Bis Registrierung reicht Lock/Unlock als „quasi-Approve“-Ersatz |
| `F_REGISTER` | Register/Login UI + „Save your work“ Prompt | `POST /auth/register`, `POST /auth/login` | Auth-Routen in `backend/app/routes/auth.py` | Zusätzlich: Guest→Account Migration (Challenge-State + Daten) |
| `F_APPROVE` | Detail-Overlay: „Accept/Approve“ Button | `approveArtifact()` | `POST /artifacts/{artifact_id}/approve` | TTFV endet hier (normativ) |
| `F_EXPERT_RUN` | Overlay: „Refine / Run expert“ | (Expert APIs in `api.ts`, je nach Typ) | `backend/app/routes/experts.py` (Jobs/Run) | Credits/Budget hängt oft hier dran |
| `F_FEEDBACK` | Overlay: Feedback Tab + Apply/Dismiss | `listFeedback`, `applyFeedback`, `dismissFeedback` | `GET /artifacts/{id}/feedback`, `POST /artifacts/{id}/feedback/{fid}/apply`, `POST /artifacts/{id}/feedback/{fid}/dismiss` | UC2-konform: bei Fremd-Lock kein Write, nur Feedback |
| `F_STRUCTURAL_MERGE_SPLIT` | Graph Kontextmenü: Merge/Split | (Merge/Split API Calls) | `POST /graphs/{id}/merge-preview`, `POST /graphs/{id}/merge-apply`, `POST /graphs/{id}/split-preview`, `POST /graphs/{id}/split-apply` | Structural Ops sind „Power“ |
| `F_ARTIFACT_DELETE` | Kontextmenü: Delete | (Delete call) | `DELETE /artifacts/{artifact_id}` | Achtung Legal Hold (423) in Workspace-Routen |
| `F_GRAPH_MGMT` | Graph Dropdown: Create/Rename/Delete/Switch | `createGraph()`, `deleteGraph()` | `POST /graphs` (Workspace scope), `DELETE /graphs/{graph_id}`, `PATCH /graphs/{graph_id}` | Implementiert in `backend/app/routes/workspaces.py` |
| `F_REGISTRY` | Toolbar Toggle `Graph | Registry` | `listRegistry()` | `GET /workspaces/{workspace_id}/registry` | Registry ist in Workspace-Routen |
| `F_REGISTRY_FILTERS` | Registry Filter UI (q/type/tags/approval/etc.) | `listRegistry(...params)` | `GET /workspaces/{workspace_id}/registry` (Query-Params) | Filterzustand bleibt in URL/UI |
| `F_REGISTRY_BULK` | Bulk-Select + Bulk Action Menu | `POST /workspaces/{id}/registry/bulk` | `POST /workspaces/{workspace_id}/registry/bulk` + Job-Status | Bulk Actions erzeugen Trace (teilw. Undo) |
| `F_EXPORT` | Registry Export Button | (Export API falls vorhanden) | (Konzept sieht Export vor; bitte Endpoint im Code verifizieren) | Implementiert in TKT-041 als Teil von Registry Full (Bulk + Export); Endpoint in `backend/app/routes/workspaces.py` |
| `F_TYPE_BINDING` | UI: Artefakt-Typ auswählen/binden | (Type binding call, je nach Endpoint) | `PATCH /artifacts/{id}/meta` (Teil von TKT-159 Typ-Wechsler + TKT-139 detail_fields) | Implementiert in TKT-159 (Typ-Wechsler im Overlay) und TKT-139 (detail_fields/meta) |
| `F_PERSONAL_EXPERT_PROFILE` | Settings: Personal Expert Profil | `GET/PATCH /users/{id}/personal-expert/profile` (wenn vorhanden) | `backend/app/routes/users.py` (bitte konkret prüfen) | In `chat.py` existiert bereits `/profile tags` Kommando |
| `F_EXPERT_SEARCH` | UI: „Wer kennt sich aus…“ | (Search endpoint) | `backend/app/routes/experts.py` oder `users.py` | UC3 MVP |
| `F_SETTINGS_LANGUAGE` | Settings Dialog: Language Select | kein Backend nötig | – | i18n ist client-side (`react-i18next`) |
| `F_DOMAINPACK_BROWSE` | Settings: Domainpack Liste | Domainpack APIs | `backend/app/routes/domainpacks.py` (z. B. `GET /domainpacks`) | Konzept: Packs browse/resolve |
| `F_DOMAINPACK_SELECT` | Settings: Domainpack für Variant wählen | Domainpack/Variant update | (Konzept: Domainpack Wechsel evtl. `tenant_admin` only) | Gate + RBAC zusammendenken |
| `F_ORG_SETUP` | Admin: Tenant/Workspace Settings, Rollen | Workspace/Tenant APIs | `backend/app/routes/workspaces.py` + Admin Routen | meist ab Login |
| `F_COLLAB_INVITES` | Invite UI | (Invite API) | (Auth/Users/Workspaces Invite Endpoints) | im Code ggf. noch nicht vorhanden |
| `F_INTEGRATIONS` | Integrations UI | (Connector APIs) | (Knowledge/Integrations Routen) | im MVP evtl. stub |
| `F_MCP_CONNECT` | MCP Connector Setup | (MCP APIs) | (nicht sichtbar im aktuellen Routes-Snapshot) | als Phase/Plugin vorbereiten |

---

## 3) Praktische Umsetzung (MVP)

### 3.1 Frontend
- Ein zentraler Helper: `hasFeature(gate: string): boolean`.
- UI: Buttons/Views an `hasFeature` koppeln.
- Actions: bevor eine API aufgerufen wird, ebenfalls prüfen (sonst leere UI, aber Shortcut/Hotkey ruft trotzdem API).

### 3.2 Backend
- Sobald Challenge-State persistiert ist: `require_feature(gate)` als Dependency je Endpoint-Gruppe.
- Reihenfolge der Checks: (1) Auth (2) Workspace Capability (3) Feature Gate.

### 3.3 Telemetrie
- Pro Gate: Event „gate_denied“ (UI + API), damit man sieht, wo Nutzer hängen.
