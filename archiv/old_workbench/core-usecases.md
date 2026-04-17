# AI Workbench — 3 Core Usecases (implementierungsreif)

Stand: 2. März 2026  
Autor: Produkt × Tech (Spezifikations-Session 01.03.2026)

**Zweck dieses Dokuments:**  
Implementierungsreife Beschreibung der drei Core Usecases, die als nächstes geliefert werden sollen.  
Dieses Dokument ist SPOT für die UC-Spezifikation — Roadmap, Backlog und Konzept referenzieren es, duplizieren es nicht.

**Querverweise:**
- Operative Regeln/Datenmodell → `docs/konzept.md`
- Einzel-UC DoDs → `docs/usecases.md` (UC-IDs unten vermerkt)
- Sprint-Zuordnung → `docs/roadmap-phasen-sprints-status.md`
- Backlog-Tickets → `docs/backlog-phase0-phase1.md` (TKT-069, TKT-070, TKT-073–TKT-105)

---

## UC1 — Dialog → Bedarf entdecken → Artefakt-Struktur anlegen

**Lieferung:** Sprint 2.1  
**Einzel-UC Refs:** UC-003, UC-007, UC-008, UC-009, UC-010, UC-011, UC-012

### Was der User erlebt
Der User schreibt in natürlicher Sprache, was er will oder braucht. Das System interpretiert den
Wunsch, spiegelt das Verstandene kurz zurück und legt bei ausreichender Klarheit eine
Artefakt-Struktur an — ohne dass der User vorher Typen, Felder oder Templates kennen muss.

### Kernregeln (MVP, normativ)

**Schreibregel (Festlegung):** Welche Eingaben erzeugen Writes?

| Eingabetyp | Verhalten |
|---|---|
| **Kommando** (`update title "…"`, `set owner …`) | Immer ausführen |
| **Wunsch** (`Ich möchte …`, `Erstell mir …`) | Ausführen, wenn Interpretation ausreichend klar |
| **Frage** (`Was wäre sinnvoll?`) | Kein direkter Write; Antwort im Chat |
| **Noise / Kommentar** | Kein Write; bleibt im Chat-Verlauf |

- „Noise" darf stehen bleiben — nicht jede Eingabe muss ein Artefakt erzeugen.
- Zwischen-Ideen (Parken) bleiben nur im Chat-Session-Verlauf, werden nicht als Artefakte persistiert.

**Nachfragen (Festlegung):**
- Kein fixer Confidence-Threshold; Heuristik + angesammeltes Wissen des Personal Expert steuern, wann nachgefragt wird.
- Nachfragen erscheinen als Freitext im Chat mit Optionen (A / B / …).
- Antwort: sowohl Buchstabe als auch Freitext werden akzeptiert.
- Maximal eine offene Rückfrage gleichzeitig (bestehende Rückfragen werden durch neue Eingabe auf `cancelled` gesetzt).
- Wenn sinnvolle Alternativen existieren, wird eine Folgefrage gestellt (kein stilles Entscheiden bei echter Ambiguität).

**Personal Expert Profil (Festlegung):**
- Personal Expert lernt durch Beobachtung des Nutzerverhaltens und passt sich dynamisch an.
- Gelerntes wird in einem **privaten, editierbaren Markdown-Profil** pro `(User × Tenant)` festgehalten.
- Nur der User selbst kann lesen und editieren — kein anderer User im Workspace.
- Erreichbar über `GET/PATCH /users/{user_id}/personal-expert/profile`.

### DoD (UC1 MVP)
- [ ] Wünsche, die ausreichend klar sind, erzeugen mindestens einen bestätigten Node + Artefakt mit Trace/Undo.
- [ ] Rückfrage erscheint im Chat als Optionen-Text; Antwort per Buchstabe oder Freitext möglich.
- [ ] Noise / Fragen erzeugen keinen Write am Graph.
- [ ] Personal Expert Profil ist als privates Markdown lesbar und editierbar.
- [ ] Spiegelung erscheint im Chat (System gibt kurz wieder, was es verstanden hat).

---

## UC2 — Chat-Editing am Fokusartefakt (inkl. Locks & Feedback verarbeiten)

**Lieferung:** Sprint 2.2 (TKT-069) — Sprint 2.3: TKT-077 (Schreib-Aktion), TKT-080 (Intent-Aktionsrouter), TKT-081 (Kontext-Scoring)  
**Einzel-UC Refs:** UC-026, UC-027, UC-069

### Was der User erlebt
Der User chattet über ein Artefakt oder schickt direkte Änderungswünsche. Das System weiß, welches
Artefakt gemeint ist, und wendet Änderungen an — oder speichert sie als Feedback, wenn das Artefakt
gesperrt ist. Feedback kann später gezielt übernommen werden.

### Kernregeln (MVP, normativ)

**Ziel-Artefakt bestimmen (Festlegung):**
- Default: Fokus-Artefakt, solange kein explizites Ziel genannt ist.
- Bei sehr hoher Sicherheit darf das System auf ein anderes, „offensichtlich gemeintest" Artefakt routen — mit kurzem Chat-Hinweis.
- MVP: genau **ein primäres Artefakt** wird mutiert + optionale sekundäre Artefakte als Kontext.

**Interpretations-Klassen (Festlegung, 7 Typen, erweiterbar):**

| # | Klasse | Beispiel |
|---|---|---|
| 1 | `title_edit` | „Benenn das um in…" |
| 2 | `body_edit` | „Ergänze folgenden Abschnitt…" |
| 3 | `field_set` | `set owner @max`, `set status draft` |
| 4 | `structural` | Merge/Split/Neue Verbindung |
| 5 | `approval` | `approve`, `reject` |
| 6 | `context_query` | „Was steht in diesem Artefakt?" |
| 7 | `feedback` | Wunsch an gelocktes Artefakt |

**Kontext für die Interpretation (Festlegung):**
- Top 5 Nachrichten nach Relevanz + letzte 5 nach Zeitstempel.
- „Distanz" zwischen Artefakten = Graph-Proximity + Embedding-Ähnlichkeit (gleichgewichtet).
- Embeddings: nur für Artefakte; Berechnung debounced/batch; gespeichert in Postgres via pgvector.
- Standardmäßig Suche im aktuellen Graphen; workspace-weiter Fallback nur wenn User explizit anfragt oder kein guter Match gefunden.

**Lock-Verhalten (Festlegung, normativ):**

3 Fälle:

| Situation | Verhalten |
|---|---|
| User ist Lock-Holder | Änderung wird angewendet + transparenter Hinweis im Chat |
| Artefakt von **anderem** User gelockt | **Kein Write** am Artefakt; Eingabe wird als Feedback gespeichert (`status=open`) + Hinweis im Chat |
| Artefakt **nicht** gelockt | Direkt anwenden (kein Auto-Lock nötig) |

- Chat-Nachricht, die als Feedback gespeichert wird, erhält `message_kind=feedback`, `feedback_status=open`, `artifact_id`.
- Kein verdeckter Write — nie.

**„Feedback verarbeiten" (Festlegung, normativ):**
- Nutzer wählt **genau ein** Feedback-Item aus.
- System integriert es in den Artefakt-Inhalt (AI-Edit von title/body), erzeugt Trace/Undo.
- Feedback-Record wird auf `applied` gesetzt inkl. `applied_by`, `applied_at`, `applied_trace_id`.
- **Berechtigung:** Lock-Holder oder Workspace-Admin.
- Feedback kann auch auf `dismissed` gesetzt werden (ohne Artefakt-Änderung).

**Datenfelder (Festlegung, chat_messages-Erweiterung):**

```
chat_messages.artifact_id          FK → artifacts.id (nullable)
chat_messages.message_kind         normal | feedback
chat_messages.feedback_status      open | applied | dismissed (nur bei kind=feedback)
chat_messages.feedback_applied_trace_id   STRING (nullable)
chat_messages.feedback_applied_by_user_id FK → users.id (nullable)
chat_messages.feedback_applied_at  DATETIME (nullable)
```

### DoD (UC2 MVP)
- [ ] Änderungswunsch ohne explizites Ziel wirkt auf Fokus-Artefakt.
- [ ] Bei Lock durch anderen: kein Write; Feedback wird gespeichert; Chat-Hinweis erscheint.
- [ ] „Feedback verarbeiten": genau ein Item auswählen → KI integriert es → Trace/Undo erzeugt → `applied` gesetzt.
- [ ] Berechtigung: nur Lock-Holder oder Workspace-Admin darf anwenden.
- [ ] Audit: `applied_by`, `applied_at`, `applied_trace_id` korrekt gesetzt.
- [ ] Keine verdeckten Writes an gelockten Artefakten.

---

## UC3 — Persönlicher Expert findet digitale Expert:innen

**Lieferung:** Sprint 2.4 (TKT-070, TKT-079, TKT-082, TKT-083)  
**Einzel-UC Refs:** UC-049, UC-050, UC-070

### Was der User erlebt
Der User möchte wissen, wer im Team sich mit einem bestimmten Thema auskennt. Er fragt den
Personal Expert oder ruft die Suche auf, erhält eine Liste passender Kolleg:innen mit einer kurzen
Begründung (welche Tags haben gematcht).

### Kernregeln (MVP, normativ)

**Quellen-Architektur (Festlegung, offen gehalten für Erweiterung):**

| Stufe | Quelle | Status |
|---|---|---|
| A | Bestehende Tenant-User-Accounts | **MVP** |
| B | Expert-Profil-Artefakte (auch Nicht-User) | Phase 2 |
| C | Externe Quellen (AD/LDAP/HR) | Phase 3+ |

- Architektur sieht A+B+C vor; MVP liefert ausschließlich A.
- Keine Ableitung von Skills aus Chat-Verlauf oder Artefakt-Aktivität im MVP.

**Matching (Festlegung, MVP):**
- Ausschließlich über explizite Profil-Tags/Skills, die Nutzer selbst gepflegt haben.
- Tags sind **privat/tenant-spezifisch** (nicht workspace-übergreifend).
- Ergebnis ist transparent: jedes Suchergebnis zeigt, welche Tags gematcht haben.

**Ergebnis-Format (Festlegung, MVP):**
- Liste von Nutzern mit: Name, Matched-Tags, optionales Freitext-Profil-Snippet.
- Ranking: Anzahl und Qualität der Tag-Matches.
- Keine Fähigkeits-Scores, keine Capability-Modelle im MVP.

**Profil-Verwaltung (Festlegung, MVP):**
- Nutzer pflegt Tags über ein einfaches UI oder Chat-Kommando.
- Profil ist privat pro `(User × Tenant)`; kein anderer Nutzer liest es direkt (Suchergebnis zeigt nur gematchte Tags, keinen vollen Profil-Inhalt).

### DoD (UC3 MVP)
- [ ] Nutzer kann Profil-Tags pflegen (PUT/PATCH).
- [ ] Suche nach Stichwort liefert Liste passender Tenant-User inkl. matched Tags.
- [ ] Ergebnis-Format ist transparent (warum gematcht — welche Tags).
- [ ] Keine externen Quellen, keine Artefakt-Ableitung im MVP.
- [ ] Datenschutz: voller Profil-Inhalt bleibt privat; Suchergebnis zeigt nur gematchte Tags.

---

## Abgrenzung: Was explizit NICHT zum MVP gehört

| Feature | Zuordnung |
|---|---|
| Embeddings-basiertes Expert-Ranking | Phase 2 |
| Expert-Profil-Artefakte (Nicht-User) | Phase 2 |
| Externe Expert:innen-Quellen (AD/LDAP/HR) | Phase 3+ |
| Knowledge-Items aus Feedback ableiten | Phase 2 (TKT-055) |
| Capability-Scores / Performance-Profile | Phase 2 |
| Multi-Delegation (parallele Experts) | Phase 2 |
| Interaction Contract v2 (Public UUID) | Sprint 2.6 |

---

## Sprint-Zuschnitt (Kurzübersicht)

| Sprint | Fokus | Kern-Tickets |
|---|---|---|
| 2.1 | UC1 Content + Artefakt-Qualität | TKT-046, 047, 049, 050 |
| 2.2 | UC2 Locks → Feedback → Anwenden | TKT-069, 060, 061, 071, 072 |
| 2.3 | Intent-Gate + Schreib-Pipeline (UC1/UC2) | TKT-073, 074, 075, 076, 077, 078, 080, 081, 084, 085, 086, 087, 088, 089, 090, 091, 092, 093, 094, 095, 044 |
| 2.4 | UC3 MVP + Personal Expert Profil | TKT-070, 079, 082, 083, 096 |
| 2.5 | Registry Full (funktional) + ID/Contract-Doku | TKT-041, TKT-048 |
| 2.5a | Registry Hardening-Delta (QS) | TKT-102, TKT-103, TKT-104, TKT-105 |
| 2.5b | add_context + fortlaufendes Dokument (Code) | TKT-101 |
| 2.6 | Kontextintelligenz / Operability + TKT-115 Follow-up | TKT-042–045, 054–058, 065–068, 115 (Trennlinie/Header-Update) |

---

## Addendum (2. März 2026) — MVP-Definition „1-Seiten-Version" (Pilot-Profil)

Zweck: Dieses Addendum ergänzt die Core-Usecases um ein **striktes Pilot-MVP-Profil** für den Launch mit 6–10 Enterprise-Tenants.

Normative Leitlinie für dieses Profil:
- Einzige bindende Go/No-Go-Metrik ist **TTFV ≤ 10 Minuten**.
- TTFV endet erst bei `approval_status = approved`.
- Der Freigabeschritt muss als **1-Klick-Aktion** verfügbar sein (UI-Button „Accept" oder Chat-Kommando `approve`).

### A) 7 Must-Haves im Pilot-MVP (ergänzend, priorisiert)

1. **Zero-Click Start & Trial-Setup (Flow-first)**
	- Self-Signup erzeugt Trial-Tenant + Variant + Workspace + Graph.
	- Startscreen zeigt genau einen leeren `generic_container`-Node + Chat-Placeholder.
	- Für dieses Pilot-Profil: kein Seed-Inhalt, kein vorbefüllter Plan.

2. **Chat → Live Graph (Blau/Grau + Undo/Redo)**
	- Jede relevante Eingabe führt zu AI-Antwort + `graph_patch` (`confirmed` + `proposed`).
	- `confirmed` wird sofort persistiert (Auto-confirm), `proposed` bleibt Vorschlag.
	- Undo/Redo ist workspace-weit mit mind. 20 Schritten verfügbar (Toolbar + Chat `undo`/`redo`).
	- Typ bleibt initial `generic_container` (Late Binding).

3. **Semantischer Zoom mit 3 harten Levels**
	- Level 1: Titel + Badge.
	- Level 2: Titel + erste Body-Zeile.
	- Level 3: voller Inhalt.
	- Zoom steuert Darstellung **und** Prompt-Kontextumfang.

4. **Artefakt-Overlay als primäre Edit-Fläche**
	- Vollständige Bearbeitung im Overlay (Titel, Body, Metadaten, Freigabe).
	- Inline bleibt auf Titel/Snippet begrenzt.
	- „Accept" im Overlay setzt mit 1 Klick `approval_status = approved`.

5. **Typauflösung (Late Binding) mit max. 2 Rückfragen**
	- Bei Unsicherheit (`confidence < 0.75` oder `margin < 0.20`) zeigt das System 3–5 Kandidaten + „Unsure / skip for now".
	- Nach maximal 2 Rückfragen bleibt Typ offen (`generic_container`) und blockiert den Flow nicht.
	- Solange ungebunden zeigt die UI ein Badge „Typ offen".

6. **Minimales Rollen- & Freigabemodell**
	- Rollen im Pilot-Profil: `member`, `workspace_admin`, `approver`.
	- Freigabe per Nutzer selbst oder `approver`.
	- `persisted_unapproved` bleibt als Kontext mit Gewicht 0.5 nutzbar.

7. **Telemetrie & Isolation (Minimum)**
	- TTFV-Messung (`first_login_at` → `first_approved_at`) ist vorhanden.
	- Tenant-/Variant-Isolation ist auf DB- und App-Ebene erzwungen.
	- Jeder Run ist tracebar (`trace_id`) und undo-fähig.

### B) Explizite Nicht-Ziele im Pilot-MVP

Nicht im Pilot-MVP dieses Addendums:
- Adaptive Artefakt-Klassen, Querschnittsartefakte, Constraint-Injection
- Merge/Split (auch nicht als vorgeschlagene UX-Pflicht)
- Vollständige Edge-Semantik, Path-Highlighting, Layer-Toggles
- Registry-Bulk-/Vollausbau
- Cross-Tenant-Experts, Contribution-/Package-Modelle
- Evidence-Normalform, Glossary-Impact im PromptAssembler

### C) Erwarteter Magic Moment (Akzeptanzbild)

1. User loggt ein und sieht Chat + einen leeren blauen Node.
2. User schreibt 1–2 Sätze.
3. AI antwortet, Graph wächst sofort (blau + grau).
4. User öffnet einen Vorschlag im Overlay, prüft/editiert kurz.
5. User klickt „Accept" (1 Klick), Artefakt ist `approved`, TTFV-Ziel ist erreicht.
