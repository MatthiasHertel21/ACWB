# Tutorial v1 — Challenge Catalog (v0)

Stand: 2. März 2026  
Zweck: Ein konsistenter Katalog von Challenges (≈50), die (a) den Kern-Flow TTFV sichern und (b) Features progressiv freischalten.

## 0) Leitplanken (aus Konzept / Core Usecases)
- **TTFV-Definition (normativ):** TTFV endet bei erstem Artefakt mit `approval_status = approved` (nicht nur `confirmed`).
- **Progressive Guidance:** max. **1 aktive Challenge** zur Zeit; optional 1 „Next“-Vorschau.
- **Guest-Start:** Arbeiten ohne Login via Cookie-Session; **Registrierung** ist eine Challenge.
- **Unlocks sind echte Gates:** UI *und* API müssen Feature-Gates prüfen (nicht nur UI verstecken).
- **Credits = echtes Budget:** Free Credits erweitern Budget (z. B. für Expert Jobs / Integrations).

---

## 1) Einheitliches Schema (Integration)

### 1.1 Challenge Template (Katalogeintrag)
Pflichtfelder:
- `id` (stabil, z. B. `onb.wish_01`)
- `title`
- `description_md` (1–3 Sätze)
- `prereq_ids[]` (harte Abhängigkeiten)
- `trigger` (wann *anbieten*; regelbasiert, nicht ML)
- `done_criteria` (prüfbar: Events + Zustand)
- `recommendation` (Meta für die nicht-lineare Auswahl)
   - `priority`: `ttfv | core | quality | power | admin`
   - `modules[]`: 1–3 Module-Tags (für „xx% der Anwendung“)
   - `cooldown_hours?`: optional, falls wiederholbar/zu spammy
- `rewards`:
  - `unlocks[]` (Feature-Gates)
  - `xp` (für Level)
  - optional `credits` (selten; besser Credits nur bei Level-Up)
- `next_policy` (z. B. `auto_recommend` oder `pick_from_pool`)

### 1.2 User State (pro User, inkl. Gastmodus)
- `active_challenge_id` (nullable)
- `completed`: `{ challenge_id, completed_at }[]`
- `visible_challenge_ids`: `string[]` (die der Nutzer überhaupt sehen/auswählen kann)
- `unlocked_features`: `string[]` (Set)
- `xp`, `level`
- `credits_balance`
- `credit_ledger`: `{ ts, delta, reason, ref }[]`

**Guest → Account Migration:**
- guest state wird cookie-backed geführt; bei Registrierung wird er serverseitig übernommen (kein Datenverlust).

### 1.3 Nicht-lineare Progression (sichtbar vs. aktivierbar)
Wir trennen bewusst:
- **Eligibility:** Challenge *dürfte* aktiviert werden, wenn `prereq_ids` erfüllt sind.
- **Visibility:** Challenge *wird angezeigt*, wenn sie in `visible_challenge_ids` ist.

Regel (dein Wunsch):
- Beim Abschluss einer Challenge werden **maximal 1–3 neue Challenges sichtbar** (nicht 10 auf einmal).

Deterministische Auswahl (MVP, ohne ML):
1. Bestimme `eligible_hidden` = alle Challenges, die **prereqs erfüllt** sind, **nicht completed** sind und **noch nicht sichtbar** sind.
2. Sortiere nach:
   - `priority` (ttfv > core > quality > power > admin)
   - fehlende `modules[]` (Module-Coverage erhöhen)
   - dann stabile Tie-Breaker (z. B. Challenge-ID)
3. Nimm die Top 1–3 und füge sie `visible_challenge_ids` hinzu.

Konsequenz:
- Die Challenge-Liste bleibt klein und „spielbar“.
- Die Abhängigkeiten bleiben trotzdem korrekt, weil Eligibility weiterhin über prereqs läuft.

### 1.3 Completion Ablauf (was passiert beim Erledigen)
1. `mark_done(challenge_id)` (idempotent)
2. Rewards anwenden:
   - `unlocked_features += unlocks`
   - `xp += xp`
3. Level prüfen: wenn `xp >= threshold(level+1)` → `level_up`
4. Level-Up Rewards:
   - `credits += credits_for_level(level+1)`
5. Nächste Challenge:
   - Priorität: (a) TTFV / blockierende Schritte → (b) Core UX → (c) Quality → (d) Power/Admin
6. **Nicht-linear:** 1–3 neue Challenges sichtbar machen (siehe 1.3)

### 1.4 Progress „Sie kennen xx% der Anwendung“
Stabiler als „% der Challenges“: **Module-Progress**.
- Definiere `modules_total` (z. B. 10): `chat`, `confirm/approve`, `edit`, `undo`, `experts`, `structural`, `registry`, `graph_mgmt`, `collab`, `settings+packs`.
- Ein Modul ist „known“, wenn 1–2 zugeordnete Challenges erledigt sind.
- Anzeige: `known_modules / modules_total * 100`.

---

## 2) Feature-Gates (Unlock-Schlüssel)
Minimaler Satz (aus UI/Usecases ableitbar):
- `F_CHAT_WISH`
- `F_CONFIRM`
- `F_EDIT`
- `F_MARKDOWN`
- `F_ZOOM`
- `F_UNDO_REDO`
- `F_LOCKS`
- `F_REGISTER`
- `F_APPROVE`
- `F_EXPERT_RUN`
- `F_FEEDBACK`
- `F_STRUCTURAL_MERGE_SPLIT`
- `F_ARTIFACT_DELETE`
- `F_GRAPH_MGMT`
- `F_REGISTRY`
- `F_REGISTRY_FILTERS`
- `F_REGISTRY_BULK`
- `F_EXPORT`
- `F_TYPE_BINDING`
- `F_PERSONAL_EXPERT_PROFILE`
- `F_EXPERT_SEARCH`
- `F_COLLAB_INVITES`
- `F_ORG_SETUP`
- `F_DOMAINPACK_BROWSE`
- `F_DOMAINPACK_SELECT`
- `F_INTEGRATIONS`
- `F_MCP_CONNECT`
- `F_SETTINGS_LANGUAGE`

---

## 3) Challenge-Katalog (v0, 50 Stück)

Hinweis: Prereqs referenzieren **Nummern** dieser Tabelle.

| # | Bezeichnung | Beschreibung | Vorauss. erledigte Challenges | Freigeschaltete Funktionen |
|---:|---|---|---|---|
| 1 | Gaststart: Wunsch äußern | 1–2 Sätze Ziel/Wunsch im Chat → erste Struktur entsteht. | – | `F_CHAT_WISH` |
| 2 | Vorschlag bestätigen | Ein graues Artefakt (proposed) bestätigen (confirmed). | 1 | `F_CONFIRM` |
| 3 | Artefakt bearbeiten (Gast) | Titel/Body editieren und speichern. | 2 | `F_EDIT` |
| 4 | Markdown nutzen | Eine Überschrift/Liste im Artefakt verwenden und im Preview prüfen. | 3 | `F_MARKDOWN` |
| 5 | Zoom verstehen | Zoom-Level wechseln und sehen, wie Detailgrad/AI-Kontext sich ändern. | 1 | `F_ZOOM` |
| 6 | Node bewegen | Einen Node im Graph verschieben (Position persistiert). | 1 | – |
| 7 | Fit / Fokus | Eine Node selektieren und „Fit to selection“ / Fokus nutzen. | 1 | – |
| 8 | Undo/Redo | Eine Änderung rückgängig machen und wiederholen. | 2 | `F_UNDO_REDO` |
| 9 | Lock/Unlock nutzen | Artefakt sperren und wieder entsperren. | 3 | `F_LOCKS` |
| 10 | Zweites Artefakt erzeugen | Aus dem Stand ein zusätzliches Artefakt erzeugen. | 3 | – |
| 11 | Kante hinzufügen | Zwei Artefakte über eine Edge verbinden (Beziehung sichtbar). | 10 | – |
| 12 | Interpretation korrigieren | „Nein, ich meinte …“ → System passt Operational Model/Plan an. | 1 | – |
| 13 | Rückfrage beantworten | Eine System-Rückfrage (A/B/…) beantworten, sodass ein Write entsteht. | 1 | – |
| 14 | Plan-Panel nutzen | Einen vorgeschlagenen nächsten Schritt im Plan-Panel öffnen/nachvollziehen. | 1 | – |
| 15 | Readiness-Gap schließen | Ein Readiness-Gap bearbeiten (z. B. Tradeoffs dokumentieren) und Gap verschwindet. | 14 | – |
| 16 | Registrieren & Arbeit sichern | Account anlegen/einloggen; Gastarbeit wird übernommen. | 10 | `F_REGISTER` |
| 17 | Approve (First Value) | Ein Artefakt mit 1 Klick „Accept/Approve“ freigeben. | 16 | `F_APPROVE` |
| 18 | Typ binden (Late Binding) | Ein `generic_container` auf einen konkreten Artefakt-Typ binden. | 17 | `F_TYPE_BINDING` |
| 19 | Expert-Überarbeitung | Expert-Run starten und Ergebnis übernehmen/ablehnen. | 17 | `F_EXPERT_RUN` |
| 20 | Feedback speichern (bei Lock) | Wenn Artefakt von anderem gelockt: Änderung als Feedback speichern (kein Write). | 9, 16 | `F_FEEDBACK` |
| 21 | Feedback anwenden | Genau ein Feedback auswählen und anwenden (Trace/Undo entsteht). | 20 | `F_FEEDBACK` |
| 22 | Artefakte mergen | Zwei Artefakte zu einem konsolidieren (Preview → Result). | 19 | `F_STRUCTURAL_MERGE_SPLIT` |
| 23 | Artefakt splitten | Ein Artefakt in mehrere Teil-Artefakte splitten. | 19 | `F_STRUCTURAL_MERGE_SPLIT` |
| 24 | Artefakt löschen | Ein Artefakt löschen (mit klarer Warnung). | 19 | `F_ARTIFACT_DELETE` |
| 25 | Registry öffnen | Von Graph auf Registry-Ansicht wechseln. | 17 | `F_REGISTRY` |
| 26 | Registry filtern | Status/Owner/Approval filtern und Filterzustand behalten. | 25 | `F_REGISTRY_FILTERS` |
| 27 | Open in Graph / Registry | Wechsel „Open in Graph“ und zurück „Open in Registry“ nutzen. | 25 | `F_REGISTRY` |
| 28 | Bulk-Approve (Registry) | Mehrere Artefakte selektieren und bulk-approven (Trace). | 26 | `F_REGISTRY_BULK` |
| 29 | Export aus Registry | Registry-Export auslösen und Ergebnis verwenden (Download/Link). | 25 | `F_EXPORT` |
| 30 | Tags setzen (Artefakt) | Ein Artefakt taggen und Tags in Registry filtern. | 26 | `F_REGISTRY_FILTERS` |
| 31 | Owner setzen | Owner für ein Artefakt setzen (UI oder Chat-Command). | 16 | – |
| 32 | Due Date setzen | Fälligkeitsdatum setzen und im Registry-Filter wiederfinden. | 26 | `F_REGISTRY_FILTERS` |
| 33 | Trace ansehen | Eine Änderung im Trace ansehen („was ist passiert?“). | 8 | – |
| 34 | Revert auf Trace | Auf einen bestimmten Trace-Punkt zurückrollen (falls unterstützt). | 33 | `F_UNDO_REDO` |
| 35 | Neuen Graph anlegen | Neuen Graph erstellen und benennen. | 17 | `F_GRAPH_MGMT` |
| 36 | Zwischen Graphen wechseln | Graph-Liste nutzen und zwischen Graphen wechseln. | 35 | `F_GRAPH_MGMT` |
| 37 | Graph löschen | Einen Graph löschen (Guardrails beachten). | 35 | `F_GRAPH_MGMT` |
| 38 | Mehr als N Artefakte | Einen Graph auf mehr als N Artefakte ausbauen (Skalierungs-Milestone). | 10 | – |
| 39 | Mehr als 3 Graphen | Mindestens 4 Graphen anlegen (Multi-Projekt-Nutzung). | 36 | `F_GRAPH_MGMT` |
| 40 | Sprache umstellen | Sprache in Settings ändern (i18n), UI aktualisiert sich. | 16 | `F_SETTINGS_LANGUAGE` |
| 41 | Personal Expert Profil öffnen | Profil des Personal Expert ansehen (privates Markdown). | 16 | `F_PERSONAL_EXPERT_PROFILE` |
| 42 | Personal Expert Profil pflegen | 1–3 Präferenzen/Tags im Profil ergänzen. | 41 | `F_PERSONAL_EXPERT_PROFILE` |
| 43 | Experten im Team finden | „Wer kennt sich mit X aus?“ → Liste + matched Tags ansehen. | 42 | `F_EXPERT_SEARCH` |
| 44 | Organisation einrichten | Org/Tenant/Workspace-Struktur konfigurieren (Admin). | 17 | `F_ORG_SETUP` |
| 45 | Kollegen einladen | Einladung senden und Member-Liste prüfen. | 44 | `F_COLLAB_INVITES` |
| 46 | Rollen prüfen | Eingeladenen Nutzer mit Rolle versehen (member/approver/admin). | 45 | `F_ORG_SETUP` |
| 47 | Domainpacks browsen | Installierte Domainpacks ansehen und Unterschiede verstehen. | 44 | `F_DOMAINPACK_BROWSE` |
| 48 | Domainpack auswählen | Domainpack/Stack für eine Variant setzen (falls im MVP gated). | 47 | `F_DOMAINPACK_SELECT` |
| 49 | Integration nutzen | Eine Integration aktiv verwenden (Import/Export/Connector-Action). | 44 | `F_INTEGRATIONS` |
| 50 | Externen Experten ankoppeln (MCP) | MCP-Connector konfigurieren und externen Expert einmal nutzen. | 44 | `F_MCP_CONNECT` |

---

## 4) Empfohlener „Session 1“ Pfad (TTFV ≤ 10min)
Minimal (6–8 Challenges):
1 → 2 → 3 → (8) → 10 → 16 → 17 → 19

Rationale:
- Vor Registrierung: Flow + Edit + Sicherheitsnetz.
- Nach Registrierung: 1-Klick Approve (First Value) + erster Expert-Run.
