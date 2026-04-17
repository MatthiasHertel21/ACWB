# Incident Runbook & Restore Drill (Phase 1)

Stand: 28.02.2026

## 1) Sev-Klassen

- **SEV-1 (kritisch):** API nicht erreichbar, Auth-Ausfall, Datenverlust-Risiko.
- **SEV-2 (hoch):** Kernfunktion gestört (Chat/Undo/GraphPatch), Workaround vorhanden.
- **SEV-3 (mittel):** Teilfunktion fehlerhaft, keine kritische Blockade.

## 2) Erstmaßnahmen

1. Incident in Team-Channel eröffnen, Incident-Owner benennen.
2. Status prüfen:
   - `GET /health`
   - `GET /ready`
   - `GET /ops/slo` (Admin)
3. Letzte API-Logs prüfen (`request_id`, `trace_id`, Statuscodes).
4. Bei Queue-Problemen:
   - Worker-Status prüfen (`backend/scripts/run_worker.sh`)
   - DLQ prüfen: `GET /ops/jobs/dlq`

## 3) Eindämmung

- Fehlerhafte Deploys sofort rollbacken.
- Bei Auth-Problemen: betroffene Tokens revoken (`/auth/logout`), Login/Refresh testen.
- Bei Undo/Redo-Inkonsistenz: betroffenen `trace_id` via `/traces/{trace_id}` inspizieren.

## 4) Kommunikation

- Interne Updates alle 15 min (SEV-1/2), alle 60 min (SEV-3).
- Enthalten: Impact, betroffene Tenant(s), aktueller Mitigation-Stand, ETA.

## 5) Wiederherstellung

- Success-Kriterien:
  - `/health` und `/ready` grün
  - Fehlerquote normalisiert (`/ops/slo`)
  - Kernpfade OK: register/login/refresh, chat patch, undo/redo, graph view

## 6) Postmortem Pflichtpunkte

- Timeline (inkl. `request_id`/`trace_id`)
- Root Cause
- Corrective Actions (Code + Ops)
- Präventionsmaßnahmen + Owner + Termin

## 7) Restore-Drill Checkliste (quartalsweise)

- [ ] Frisches DB-Backup vorhanden und verifiziert
- [ ] Restore in isolierter Umgebung durchgeführt
- [ ] App gegen restored DB gestartet
- [ ] Smoke-Flow erfolgreich:
  - [ ] Register/Login/Refresh
  - [ ] Session + Message + Trace
  - [ ] Undo/Redo
  - [ ] Graph View + Node/Edge CRUD
- [ ] Queue/Worker gestartet, Retry/DLQ validiert (`/ops/jobs/failing`, `/ops/jobs/dlq`)
- [ ] Wiederanlaufzeit dokumentiert (RTO)
- [ ] Datenverlustfenster dokumentiert (RPO)
