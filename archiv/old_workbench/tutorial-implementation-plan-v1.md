# Tutorial v1 — MVP Implementierungsplan (TKT-145/146/147)

Stand: 6. März 2026  
Ziel: Umsetzung des Tutorial-Systems mit minimalem, releasefähigem Scope in zwei Sprints (`2.10`, `2.11`).

## 1) Scope (verbindlich)

- **In Scope (MVP):**
  - `TKT-145`: `maturity_level` in Konto-/Profil-Settings (pro User)
  - `TKT-147`: Challenge-Katalog als JSON + Read-Endpoint `GET /tutorial/challenges`
  - `TKT-146`: Tutorial-State + Activate/Complete + deterministisches Reveal
  - Session-1-Pfad: `onb.wish_01 → onb.confirm_01 → onb.edit_01 → core.artifact_02 → onb.register_01 → onb.approve_01 → power.expert_run_01`
- **Out of Scope (später):**
  - komplexe Gamification (Badges, Leaderboards)
  - ML-basierte Challenge-Auswahl
  - rollen- oder tenant-spezifische Challenge-Autorenoberfläche

## 2) Architekturentscheidungen

- **Single Source of Truth für Challenges:** `backend/app/data/tutorial_challenges.json`
- **Engine-Entscheidung:** serverseitig (deterministisch, auditierbar, testbar)
- **State-Speicher (MVP):** `users.profile_json["tutorial"]` + `users.profile_json["maturity_level"]`
- **Gate-Prinzip:** vorerst Soft-Gates im Frontend + Telemetrie; harte API-Gates iterativ pro Endpoint nachziehen

## 3) API-Verträge (MVP)

### 3.1 Read
- `GET /tutorial/challenges`
  - Antwort: Array von Challenge-Definitionen (stabil sortiert nach `id`)

- `GET /tutorial/state`
  - Antwort:
    - `active_challenge_id`
    - `next_challenge_id` (optional)
    - `visible_challenge_ids[]`
    - `completed[]`
    - `unlocked_features[]`
    - `xp`, `level`, `credits_balance`

### 3.2 Write
- `POST /tutorial/challenges/{challenge_id}/activate`
  - aktiviert Challenge nur wenn sichtbar + eligible

- `POST /tutorial/challenges/{challenge_id}/complete`
  - idempotent
  - prüft `done_criteria`
  - schreibt rewards + reveal + next challenge

## 4) Datenmodell (MVP)

`users.profile_json`:

- `maturity_level`: `new | guided | independent | power | admin` ← auch im Backend (`_VALID_MATURITY_LEVELS`)
- `tutorial`:
  - `active_challenge_id: string | null`
  - `visible_challenge_ids: string[]`
  - `completed: { challenge_id: string; completed_at: string }[]`
  - `unlocked_features: string[]`
  - `xp: number`
  - `level: number`
  - `credits_balance: number`
  - `credit_ledger: { ts: string; delta: number; reason: string; ref?: string }[]`

Hinweis: Bei späterer Skalierung kann `tutorial` in eigene Tabelle migriert werden, API bleibt gleich.

## 5) Reveal-Algorithmus (deterministisch)

1. `eligible_hidden` bestimmen:
   - prereqs erfüllt
   - nicht completed
   - noch nicht sichtbar
2. Sortierung:
   - `priority`: `ttfv > core > quality > power > admin`
   - danach Module-Coverage-Lücke
   - dann stabiler Tie-Break (`id`)
3. Reveal-Count je `maturity_level`:
   - `new`: 1
   - `guided`: 1
   - `independent`: 2
   - `power`: 3
   - `admin`: 2
4. Top-N zu `visible_challenge_ids` hinzufügen

## 6) Frontend-Plan

1. Settings: Dropdown „Onboarding-Modus“ (`maturity_level`) in Konto-Tab.
2. Tutorial Card im Workbench-Kontext:
   - Titel, Nutzen-Text, 1 Primäraktion, Fortschritt
   - optional „Nächste Challenge“ Preview
3. API-Integration:
   - Laden von `/tutorial/state` beim Session-Start
   - Aktionen `activate` / `complete`
4. Feature-Gate Helper:
   - `hasTutorialFeature(gate)` auf Basis `unlocked_features`

## 7) Backend-Plan

1. JSON-Lader + Schema-Validator für `tutorial_challenges.json`.
2. Neue Route `backend/app/routes/tutorial.py`:
   - `GET /tutorial/challenges`
   - `GET /tutorial/state`
   - `POST /tutorial/challenges/{id}/activate`
   - `POST /tutorial/challenges/{id}/complete`
3. Service `tutorial_engine.py`:
   - Eligibility
   - Done-Prüfung
   - Reward-Anwendung
   - Reveal/Next-Auswahl
4. Telemetrie-Events:
   - `challenge_activated`
   - `challenge_completed`
   - `tutorial_gate_denied`

## 8) Tests (MVP-Minimum)

- Backend Contract Tests:
  - `GET /tutorial/challenges` Schema + stabile Sortierung
  - `activate` nur bei eligibility
  - `complete` idempotent + reward nur einmal
  - Reveal folgt `maturity_level`
- Frontend Smoke:
  - Tutorial Card rendert
  - Activate/Complete-Flow
  - Settings-Wechsel beeinflusst Reveal-Count im nächsten Complete-Flow

## 9) Rollout-Reihenfolge

1. **Sprint 2.9:** `TKT-145` (Settings + Persistenz)
2. **Sprint 3.0 / Teil 1:** `TKT-147` (Katalog + Read API)
3. **Sprint 3.0 / Teil 2:** `TKT-146` (State + Engine + UI-Karte)
4. **Sprint 3.0 Exit:** TTFV-basierte Telemetrie prüfen (Completion Rate Session-1)

## 10) Abnahmekriterien für „Tutorial MVP live“

- Nutzer sieht genau eine aktive Challenge (+ optional eine Vorschau).
- Session-1-Pfad ist ohne manuelle Eingriffe vollständig durchspielbar.
- Completion triggert deterministisch nächste sichtbare Challenges.
- `maturity_level` beeinflusst sichtbar das Reveal-Verhalten.
- Kein Datenverlust bei Logout/Login (State persistiert pro User).
