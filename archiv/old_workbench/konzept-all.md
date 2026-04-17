# AI Workbench — Konzept-All (Thematische Vollfassung)

Stand: 15. März 2026  
Zweck: Vollständige Zusammenführung aller bestehenden Konzeptdokumente ohne Detailverlust, aber thematisch sortiert für bessere Lesbarkeit.  
Hinweis: Diese Fassung ordnet die Originaldokumente nach Themenblöcken. Die Quelldokumente werden vollständig übernommen. Die chronologische Rohvollfassung bleibt in `docs/konzept-all-chronologisch.md` erhalten.

## Leseordnung

1. Produktkern & Gesamtarchitektur
2. Interaktion, Workbench & Onboarding
3. Wissenssystem, Kontext & Semantik
4. Strukturmodell, Authoring & Generierung
5. Kollaboration, Sharing & Betriebsregeln

## Inhaltsverzeichnis

### 1. Produktkern & Gesamtarchitektur
- Hauptkonzept (`docs/konzept.md`)
- Workbench-Übersicht in 1000 Zeilen (`docs/konzept-workbench-uebersicht-1000-zeilen.md`)

### 2. Interaktion, Workbench & Onboarding
- UI/UX-Detailkonzept (`docs/konzept-ux.md`)
- Tutorial UX (`docs/konzept-tutorial-ux.md`)

### 3. Wissenssystem, Kontext & Semantik
- RAG & Long Context (`docs/konzept-rag.md`)
- Semantisches Netz (`docs/konzept-semanticnetwork.md`)
- Knowledge Rulebase / IFTT (`docs/konzept-knowledge-iftt.md`)

### 4. Strukturmodell, Authoring & Generierung
- Domainpacks (`docs/konzept-domainpacks.md`)
- Formate (`docs/konzept-formate.md`)
- Mikroplanung (`docs/konzept-microplanning.md`)

### 5. Kollaboration, Sharing & Betriebsregeln
- Sharing (`docs/konzept-sharing.md`)

---

## 1. Produktkern & Gesamtarchitektur

Dieser Block bündelt das grundlegende Zielbild, das Domänenmodell, die Gesamtarchitektur und die verdichtete Gesamtübersicht.

### Quelle: `docs/konzept.md`

# AI Workbench (Enterprise) — Fachkonzept & Implementierungskonzept

Stand: 1. März 2026

## 1) Zielbild (Executive Summary)
Wir bauen ein Enterprise-Tool („AI Workbench“), das Chat-Interaktionen automatisch in einen **universellen, typisierten Graphen** und **wiederverwendbare Artefakte** überführt.

Kernnutzen: **Reduktion von Barrieren beim Zugriff auf AI und Informationen**.

**Go-Live Zielsegment (Festlegung):** ausgewählte Enterprise-Pilotkunden.
**Pilotgröße (Festlegung):** 6–10 Enterprise-Tenants in der ersten Rollout-Welle.
**Pilot-Enablement (Festlegung):** Self-Serve-Setup + Office-Hours.
**Primärer Go-Live KPI (Festlegung):** Time-to-First-Value (TTFV).
**TTFV-Ziel (Festlegung):** unter 10 Minuten bis zum ersten bestätigten Artefakt.
**First-Value KPI-Definition (Festlegung):** Als „erstes bestätigtes Artefakt“ zählen `strategy_outline` **oder** `decision_doc`.
**TTFV-Semantik (Festlegung, normativ):** TTFV endet bei `approval_status = approved` (User-Aktion, 1 Klick „Accept“). `confirmed` (= vom System auto-persistiert) zählt **nicht** als First Value. Approve-UI muss ultraleicht sein (max. 1 Klick im kritischen Pfad).

**UX-Kern:**
- **Chat + grafische Workbench (Graph)** als ein integriertes Arbeitsgefühl.
- Ergebnisse werden **live strukturiert**: 
  - **Blau** = bestätigt/real (existierende Nodes/Artefakte)
  - **Grau** = vorgeschlagen/erwartet (prognostizierte nächste Struktur)
- **Semantischer Zoom:** Je nach Zoom-Level sieht der Nutzer grobe Strukturen oder Details; der Zoom-Level steuert auch die AI-Kontextbildung.

**Enterprise-Prinzipien:**
- Multi-Tenant + Variantentrennung, aber technisch pragmatisch: **eine Datenbank**, strikt **logisch getrennt** (Tenant/Variant als First-Class Partitionierung).
- Flow-first: Erklärungen/Protokollierung nur **im Hintergrund / auf Anfrage**.
- **Betriebsmodell (Festlegung): Managed SaaS** (wir betreiben das System; Kunden sind logisch getrennte Tenants/Variants).
- **Auth (Festlegung für MVP): Dual** — E‑Mail/Passwort (schneller Start) **und** OIDC/SSO (Azure AD + Google Workspace).
- **Account Lifecycle (Festlegung): Hybrid** — Self‑Signup nur für Trial-Tenants; Enterprise-Tenants per Invite/Admin.

---

## 2) Problemraum & Anforderungen
### 2.1 Probleme, die gelöst werden
- **Navigation:** Lange Chats enthalten viele Themen; schwer auffindbar, schwer zu überblicken.
- **Wiederverwendbarkeit:** Ergebnisse bleiben im Chat „gefangen“; schlecht verlinkbar, versionierbar, anschlussfähig.
- **Wissensintegration:** Externes und Unternehmenswissen soll strukturiert in Kontexte/Prompts/Prozesse einfließen (ohne manuelles Copy-Paste).

### 2.2 Leitprinzipien
- **Flow-first:** Output-Erzeugung im Vordergrund; Erklärbarkeit nur on-demand.
- **Co-Creation:** Steuerung über Chat + direkte Manipulation der Struktur.
- **Struktur entsteht live:** Chat ist nicht „Timeline“, sondern „Struktur-Generator“.
- **Semantischer Zoom:** Nicht mehr Information, sondern angemessen granulierte Information.

### 2.3 Feineres Rollenmodell (MVP-Erweiterung)
Festlegung: Das MVP startet mit Basisrollen, nutzt aber intern ein capability-basiertes RBAC, damit Freigaben, Integrationen und Workspace-Administration ohne spätere Rollenbrüche skalieren.

MVP-Rollen (erweitert):
- `member` (Standard)
- `viewer` (Workspace-Mitglied mit reinem Lesezugriff; z. B. eingeladene Gäste via Sharing-Invite)
- `workspace_admin` (Mitglieder, Workspace-Settings, Domainpack im Workspace)
- `approver` (darf Freigabe-Gates setzen und Artefakte freigeben/ablehnen)
- `integration_admin` (Connector Tokens & Scopes)

Umsetzungsregel:
- Technisch werden Berechtigungen als feingranulare Capabilities geführt; Rollen sind kuratierte Capability-Bundles.
- Für MVP bleibt `tenant_admin` übergeordnet erhalten; die obigen Rollen gelten primär im Workspace-/Variant-Kontext.

---

## 3) Domänenmodell (Fachkonzept)
### 3.1 Hierarchie
- **Tenant** → **Variant** → **Workspace** → **Graph (universell)** → **Nodes/Edges** → **Artefakte**

### 3.2 Universeller Graph
Ein Graph-Typ mit typisierten Nodes/Edges; Spezialisierungen entstehen durch Views.

**Beispiel Node-Typen (nicht final, domainpack-getrieben):**
- `topic`, `decision`, `process_step`, `assumption`, `risk`, `claim`, `artifact_ref`, `source`
- Deep-Research/Knowledge: `trend`, `requirement`, `best_practice` (als spezialisierte `claim`-Ausprägungen via `metadata_json.subtype`; alternativ als eigenständige Typen in der Ontologie registrierbar)

Ergänzung (Festlegung, minimal MVP): Knoten/Beziehungen zur Operationalisierung von **Invention** (Lösungsraum + Trade-offs), domänenunabhängig.
- Node-Typen: `solution_option`, `approach`, `tradeoff`, `constraint`
- Edge-Typen: `alternative_to`, `tradeoff_with`, `satisfies`, `violates`, `compares_to`

**Beispiel Edge-Typen:**
- `belongs_to`, `depends_on`, `influences`, `contradicts`, `creates`, `requires`, `supports`

Detailregelwerk zu Kanten-Semantik (Scoring, Richtung, Transitivität, Ontologie-Validation) und GraphRAG-Cluster-Summaries ist in [`konzept-semanticnetwork.md`](konzept-semanticnetwork.md) normativ ausgelagert.


#### Adaptive Artefakt-Klassen (Festlegung, ab Phase 2)
Der Graph unterstützt keine vorab fest definierte, geschlossene Menge von Artefakt-Klassen. Klassen entstehen adaptiv zur Laufzeit:

- **Mustererkennung (Festlegung):** Die AI beobachtet den Konversationsverlauf und den entstehenden Graphen. Erkennt sie wiederkehrende Strukturmuster (z. B. Entitäten, die in vielen Artefakten gleichzeitig referenziert werden, oder Inhaltsgruppen mit homogener Tiefenstruktur), schlägt sie dem Nutzer eine neue Klasse vor.
- **Vorschlagsinhalt (Festlegung):** Ein Klassen-Vorschlag enthält mindestens:
  - Klassenname + Zweck (1 Satz)
  - Vorgeschlagener Scope (Workspace / Graph / Teilgraph)
  - Beziehungsregeln (wie verknüpft sich die Klasse mit anderen Node-Typen)
  - Constraint-Profil (welche Regeln/Einschränkungen gelten für Inhalte dieser Klasse)
- **Bestätigung (Festlegung):** Der Nutzer bestätigt oder verwirft. Bestätigte Klassen werden Teil der lokalen Workspace-Ontologie und wirken wie eingebaute Typen (selbe Mechaniken: Views, Zoom, Prompt-Repräsentation, Constraint-Injection).
- **Ontologie-Persistenz (Festlegung):** Bestätigte Klassen sind technisch als Domainpack-Erweiterungen im Workspace gespeichert.
- **Klassenrevision (Festlegung A):** Klassen können umbenannt, zusammengeführt oder gelöscht werden. Betroffene Artefakte erhalten automatisch einen Migrationsentwurf.

### 3.3 Artefakte als „funktionale“ Einheiten
Artefakte sind mehr als Dokumente. Jeder Artefakt-Typ definiert:
1) **Präsentation** (UI-Darstellung, z. B. Canvas, Outline, Matrix)
2) **Prompt-Repräsentation** (wie es in Prompts eingebunden wird)
3) **Verknüpfbarkeit** (Beziehungen im Graph)
4) **Properties/Metadaten** (Status, Reifegrad, Scope, Owner, Confidence, Version)

#### Artefakt-Typ-Bindung (Late Binding, normativ)

Festlegung: Ein Artefakt **MUST** als persistiertes Objekt existieren können, obwohl sein finaler Typ noch nicht gebunden ist (Late Binding). Das System trennt:
- **Persistenzstatus** (`artifacts.status`: `proposed|confirmed`) und
- **Typbindungsstatus** (`artifact_type_binding_status`: `unbound|narrowed|bound`).

**Implementierbare MVP-Variante (normativ):**
- `artifacts.artifact_type` **MUST** immer gesetzt sein (NOT NULL).
- Wenn der finale Typ noch nicht gebunden ist, **MUST** `artifacts.artifact_type = "generic_container"` gesetzt werden.
- Erst wenn `artifact_type_binding_status = bound` ist, **MUST** `artifacts.artifact_type` auf den finalen Typ gesetzt werden.

**Typbindungsfelder (normativ, Minimum):**
- `artifact_type_binding_status`: `unbound | narrowed | bound`
- `candidate_artifact_types`: `[{ type, score, rationale_ref? }]` (Top-K; K **SHOULD** = 10)
- `type_binding_confidence`: Zahl in `[0..1]`
- `type_binding_threshold`: Zahl in `[0..1]` (effektiv verwendeter Schwellenwert)
- `type_binding_margin`: Zahl in `[0..1]` (effektiver Abstand `p_max - p_second`)
- `binding_source`: `inferred | user_selected | rule_locked`

**Schwellenwerte (Defaults, normativ):**
- Default `type_binding_threshold = 0.75`
- Default `type_binding_margin = 0.20` (Bindung nur zulässig, wenn `p_max - p_second >= 0.20`)

**Compliance-Regel (mandatory, normativ):** Mandatory Compliance-Constraints **MAY** die Typenmenge hart einschränken oder einen Typ erzwingen. Wenn ein Typ erzwungen wird, **MUST** `binding_source = rule_locked` gesetzt werden und `candidate_artifact_types` **MUST** genau diesen Typ enthalten.

**Migration bei Bindung (optional, normativ wenn implementiert):**
- Wenn ein Artefakt von `generic_container` zu einem konkreten `artifact_type` gebunden wird, **MAY** das System eine Migration der strukturierten Felder/Sections durchführen (z. B. aus freiem Text in ein Sections-Template).
- Migration **MUST** nicht-destruktiv sein (alte Darstellung bleibt versionierbar/undo-fähig).
- Migration **MUST** als Teil desselben undo-fähigen Patch-Batches erfolgen wie die Bindung.

MVP-Artefaktkatalog (Festlegung, erweitert um Innovation):
- `project_plan`
- `strategy_outline`
- `decision_doc`
- `process_brief`
- `risk_register`
- `assumption_log`
- `action_plan`
- `market_analysis`
- `competitor_analysis`
- `trend_radar`
- `business_model`
- `opportunity_map`
- `innovation_portfolio`
- `research_dataset` (kuratiertes, zitierfähiges Wissens-Artefakt aus Deep Research; MVP)

Ergänzung (Festlegung, minimal MVP für Invention):
- `solution_space` (Optionen + Cluster)
- `options_comparison` (Matrix / Trade-offs)
- `constraints_brief`

Zuordnungsmodell (Festlegung):
- Artefakt-Typen sind Domainpacks zugeordnet (ein Typ kann in mehreren Domainpacks vorkommen).
- Experts sind Artefakt-Typen zugeordnet (ein Expert kann mehrere Typen erzeugen; ein Typ kann mehrere passende Experts haben).
- Damit entsteht eine skalierbare Matrix:
  - Zeilen: Artefakt-Typen
  - Spalten: Domainpacks
  - Tiefe: verfügbare Experts pro Typ/Pack-Kombination

Expert-Betriebsmodell (Festlegung, MVP vs. Ausbau):
- **MVP (normativ):** Jeder Job wird durch den **Personal Expert des anfragenden Users** ausgeführt.
- Vor der Ausführung **darf** ein „better expert candidate“-Lookup erfolgen (Tag-/Profil-basiert), aber dieser Lookup ist im MVP nur beratend und erzeugt **keine** Delegation an externe Tenants.
- Wenn kein besserer Kandidat gefunden wird (oder Kandidaten nicht verfügbar/freigegeben sind), bleibt der Ausführungspfad unverändert: Personal Expert übernimmt vollständig.
- **Cross-Tenant Experts** sind **nicht** Teil des MVP-Execution-Paths; sie werden als späterer Ausbau modelliert.

Cross-Tenant Expert Exchange (grobe Zielarchitektur, nach MVP):
- Tenant A kann Expert-Angebote von Tenant B nur über explizites `share_policy` sehen/nutzen (opt-in, revokierbar).
- Delegation erfolgt nur bei erfüllten Gates: Capability, Policy, Datenschutzklasse, Budget/Credit-Limit.
- Verrechnung läuft über metrierte „Expert Jobs“ (mindestens: `requesting_tenant_id`, `providing_tenant_id`, `expert_key`, `units`, `rate_card`, `cost_total`, `billing_period`).
- Jede Cross-Tenant-Delegation muss tracebar sein (`trace_id`, Delegationsgrund, angewendete Policy-Version, Kostenbeleg).
- Abrechnung/Settlement ist als Plattform-Funktion in Phase 4 vorgesehen und wird dort fachlich/rechtlich verfeinert.

**Ask Me — Adaptives Artefakt-Interview (Festlegung, Phase 4):**
- Alternativ zum direkten Prompt-Einstieg kann der Nutzer Ask Me aktivieren: der Personal Expert stellt ein adaptives Ein-Frage-Interview — die Initiative geht damit vom Graph aus, nicht vom Nutzer.
- Einsatz: neues Artefakt erarbeiten (leerer Kontext) oder bestehendes Artefakt durch Lückenanalyse verbessern.
- Antworten werden sofort in den Artefakt-Kontext konsolidiert; am Ende erscheint eine Personal-Expert-Summary im Chat.
- Details: konzept-ux.md §4.4a; Tickets: TKT-349–TKT-354 (SPRINT-4.2).

Automatisierter Entwurf (Festlegung):
- Neue Artefakt-Typen können durch AI vorgeschlagen/entworfen werden.
- Auto-Entwurf liefert mindestens:
  - Typname + Zweck
  - Pflichtfelder/Schema
  - Präsentationsmodus (Symbol + Vollansicht)
  - Prompt-Repräsentation
  - empfohlene Beziehungen/Abhängigkeiten
  - passende Expert-Zuordnung
- Aktivierung erfolgt über Domainpack-Konfiguration.

Ergänzende Festlegungen:
- Artefakte stehen explizit in Beziehung zueinander (Dependency/Referenz/Ableitung).
- Artefaktgraph wird fachlich wie ein Projekt verstanden: Artefakte haben eine sinnvolle Entstehungsreihenfolge, weil frühere Artefakte Kontext für spätere liefern.
- Abhängigkeiten sind daher nicht nur Links, sondern steuern auch Reihenfolge/Readiness der Artefakt-Erzeugung.
- Reihenfolge-Logik (Festlegung A): Die Erzeugungsreihenfolge wird primär automatisch aus den Abhängigkeiten berechnet.
- Human-Scale-Regel (Festlegung): Cluster/Graphen dürfen nicht zu groß werden; sie müssen so geschnitten sein, dass Menschen den Cluster in ihren mentalen Kontext übernehmen können.
- Cluster-Limit (Festlegung B): Default max. 40 Artefakte pro Cluster/Graph (überschreitende Cluster werden geteilt).
- Split-Strategie (Festlegung B): Rekursives Splitten, bis alle Cluster unter dem Limit liegen.
- Mindestgröße (Festlegung A): Cluster mit weniger als 8 Artefakten werden nicht weiter gesplittet.
- Readiness-Override (Festlegung B): Nutzer dürfen Artefakt-Erzeugung vor „ready“ erzwingen, erhalten dabei aber einen klaren Warnhinweis.
- Zyklusbehandlung (Festlegung A): Zyklische Abhängigkeiten werden automatisch per Best-Effort-Heuristik aufgelöst.
- Rückmeldung bei Zyklusauflösung (Festlegung B): kurze Notiz im Chat/Trace („Zyklus automatisch aufgelöst“).
- Freigabe-Gates (Festlegung): Bestimmte Artefakte benötigen formale Freigabe; nachgelagerte Schritte warten bis zur Freigabe.
- Freigabe-Rolle (Festlegung): Der jeweilige Nutzer selbst gibt AI-generierte Artefakte frei (Human-in-the-loop).
- Kontextregel (Festlegung A): Nicht freigegebene AI-Artefakte dürfen als Kontext genutzt werden, aber mit reduzierter `unapproved`-Gewichtung.
- Default-Gewichtung (Festlegung): `approved=1.0`, `unapproved=0.5` (pro Tenant/Domainpack überschreibbar).
- Feedback & Bewertung (Festlegung): Jedes Artefakt unterstützt strukturiertes Feedback und Bewertung.
- Learning Loop (Festlegung, ab Phase 2): Aus Artefakt-Feedback/Bewertungen **können** Knowledge-Items abgeleitet werden.
- Aktivierungsregel (Festlegung A, ab Phase 2): Aus Feedback erzeugte Knowledge-Items sind (wenn aktiviert) sofort aktiv.
- Zuordnungsregel (Festlegung): Jedes Knowledge-Item wird korrekt zugeordnet zu:
  - Expert
  - Artefakt-Typ
  - Benutzer
  - Tenant
  Mehrfachzuordnungen sind möglich.
- Qualitätsregel (Festlegung A): Als falsch markierte Knowledge-Items werden sofort deaktiviert.
- Reaktivierung (Festlegung A): Deaktivierte Knowledge-Items können durch den Nutzer selbst wieder aktiviert werden.
- Reaktivierungsgrund (Festlegung B): optional erfassbar; Eingaben fließen in die weitere Knowledge-Bildung ein.
- Artefakte besitzen Visualisierungs-Eigenschaften mit mindestens zwei Darstellungsmodi:
  - **Symbol-Repräsentation** (kompakt im Graph)
  - **Vollansicht** (formatierter Text, Grafik, Diagramm, Tabelle, gemischte Inhalte)
- Bearbeitungsmodus Vollansicht (Festlegung C): hybrid — direkte Inline-Bearbeitung **und** parallele Steuerung über Chat-Kommandos.
- Save-Verhalten Vollansicht (Festlegung B): Auto-Save mit kurzem Idle-Delay (z. B. 2–3 Sekunden).

Chat-Kommandos (Festlegung, normative Mindest-Menge MVP):
- `update title "<text>"` — setzt Titel des Fokus-Artefakts
- `set owner @<username>` — ändert Owner
- `set status <draft|in_review|approved|archived>` — setzt Status
- `set due <YYYY-MM-DD>` — setzt Fälligkeitsdatum / Milestone
- `approve` / `reject` — Freigabe-Aktion auf Fokus-Artefakt
- `confirm` — bestätigt proposed-Artefakt (proposed → confirmed)
- `undo` / `redo` — navigiert Undo-Stack
- `revert <trace_id>` — rollt auf bestimmten Trace-Punkt zurück
- `deep_research <thema>` — startet Research-Job
- Kommandos wirken auf das **Fokus-Artefakt**, sofern kein explizites Ziel angegeben.
- Lock-Regel (Festlegung, MVP): Wenn ein Kommando ein **explizites Zielartefakt** adressiert und dieses Artefakt von einem **anderen** Nutzer gelockt ist, **MUST NOT** das System Titel/Body dieses Artefakts ändern. Stattdessen **MUST** das System die Eingabe als Feedback zum Artefakt persistieren (Status `open`) und transparent darauf hinweisen.
- Feedback verarbeiten (Festlegung, MVP): Nutzer kann **genau ein** Feedback-Item auswählen und anwenden. Das System integriert das Feedback in den Artefakt-Inhalt (AI-Edit) und erzeugt einen `trace_id` (Undo-fähig). Das Feedback-Item wird auf `applied` gesetzt inkl. `applied_by` und `applied_at`.
- Berechtigung Feedback anwenden (Festlegung, MVP): Anwenden darf der aktuelle Lock-Holder; Workspace-Admin darf ebenfalls anwenden.
- Unbekannte Kommandos werden als freier Wunsch (Interpretation Layer) weitergeleitet, nicht als Fehler behandelt.
- Versionsspur (Festlegung B): Änderungen werden als sinnvolle Change-Batches (zeitlich/inhaltlich gebündelt) versioniert.
- Milestones (Festlegung A): Nutzer können pro Artefakt manuelle Milestones setzen.
- Artefakte besitzen veränderbare Parameter, die über UI und Chat angepasst werden können.

Projektplan-Modell (Festlegung):
- Projektplanung ist als eigener Artefakt-Typ vorhanden: `project_plan` (Makro-Plan auf Graph-/Projekt-Ebene).
- Zusätzlich kann jedes Artefakt einen Mikro-Plan enthalten (`micro_plan`) für seine eigenen nächsten Schritte.
- Makro- und Mikro-Pläne sind verknüpft:
  - Makro-Plan koordiniert Reihenfolge und Abhängigkeiten über Artefakte hinweg.
  - Mikro-Pläne treiben die konkrete Erzeugung/Überarbeitung einzelner Artefakte.

#### Querschnittsartefakte (Festlegung, ab Phase 2)
Querschnittsartefakte sind Nodes, die nicht einem einzelnen Inhalts-Artefakt gehören, sondern auf mehrere Artefakte gleichzeitig wirken (z. B. Figuren, Orte, Regelwerke, Motive, domänenübergreifende Constraints).

- **Entstehung (Festlegung):** Zweistufig: (a) Die AI extrahiert Querschnittskandidaten automatisch aus dem entstehenden Inhalt – sobald eine Entität in mindestens N Artefakten auftaucht, schlägt sie vor, daraus einen eigenständigen Querschnitts-Node zu machen. (b) Nutzer können Querschnittsartefakte jederzeit manuell anlegen.
- **Verknüpfung (Festlegung):** Querschnittsartefakte werden über typisierte Referenz-Edges mit Inhalts-Artefakten verbunden: `references`, `defines`, `constrains`, `appears_in`.
- **Konsistenzprüfung (Festlegung A):** Wird ein Querschnittsartefakt geändert, erhalten alle verknüpften Artefakte einen Konsistenz-Hinweis im Chat. Kein automatisches Content-Update — der Nutzer entscheidet.
- **Darstellung (Festlegung):** Querschnittsartefakte erscheinen im Graph als eigene Symbol-Form; per Filter ausblendbar.
- **Extraktionsschwelle (Festlegung B):** Default: Vorschlag ab 3 Nennungen in verschiedenen Artefakten (pro Workspace konfigurierbar).

#### Constraint-Injection beim AI-Aufruf (Festlegung, ab Phase 2)
Artefakte existieren in Hierarchien (Eltern → Kinder). Constraints und Klassenregeln des Elternartefakts werden automatisch beim AI-Aufruf für ein Kindartefakt injiziert.

- **Injektionsmechanismus (Festlegung):** Der PromptAssembler (vgl. Abschnitt 7) sammelt beim Aufbau eines Prompts alle aktiven Constraints aus der vollständigen Elternkette des Fokus-Artefakts und fügt sie als priorisierte Systempräambel vor dem eigentlichen Prompt ein.
- **Sichtbarkeit (Festlegung):** Die Injection ist im Chat-Output unsichtbar. Im `Context`-Tab des Sidepanels (vgl. [konzept-ux.md](konzept-ux.md) §4.4) sind alle aktiven Constraints für das aktuelle Artefakt auf Anfrage einsehbar.
- **Konfliktregel (Festlegung A):** Widersprechen sich Constraints aus verschiedenen Ebenen der Elternkette, gewinnt die nächstgelegene Ebene (spezifischerer Kontext überschreibt allgemeineren). Konflikte werden im Context-Tab angezeigt.
- **Injizierbare Constraint-Typen:**
  - Verbote (z. B. „keinen Terminus aus Domäne X in diesem Teilbaum“)
  - Pflichtinhalte (z. B. „Artefakte dieser Klasse müssen Feld Y enthalten“)
  - Stilpräambeln (Ton, Perspektive, Abstraktionsgrad)
  - Referenzpflicht (z. B. „Querschnittsartefakt Z muss berücksichtigt werden“)
- **Opt-out (Festlegung B):** Constraints einzelner Elternebenen können pro Artefakt explizit deaktiviert werden (mit Warnhinweis im Context-Tab).

---

## 4) Interaktion & UX-Mechanik

Dieser Abschnitt ist in ein eigenes Detailkonzept ausgelagert:

- [konzept-ux.md](konzept-ux.md) (kanonisch für §4.1–§4.8)

Im Hauptkonzept verbleiben nur die übergreifenden Produkt-/Systemfestlegungen; alle konkreten UI/UX-Mechaniken (Workbench, Blau/Grau, Zoom, Sidepanel, Kontextmenüs, Onboarding, visuelle Graph-Semantik, Registry-Views) stehen gesammelt im UX-Detailkonzept.

---

## 5) Multi-Tenant + Variantentrennung (logisch)
### 5.1 Trennungsprinzip
- Eine Datenbank ist zulässig.
- Jedes Objekt trägt `tenant_id` und `variant_id`.
- Jede Query enforced diese Filter serverseitig (AuthZ + Row-Level Filter).

### 5.2 Mindestanforderungen Enterprise
- RBAC/Scopes: Tenant → Variant → Workspace.
- Mindestrollen im MVP (Basis): `tenant_admin`, `member`.
- Rollen-/Capabilities-Erweiterung gemäß §2.3: `workspace_admin`, `approver`, `integration_admin` (Phase 1).
- Expert-Governance-Rollen (MVP): `central_ai_admin`, `tenant_admin`, `member`.
- Budget-Rolle (MVP): `team_owner` darf Kredit-Tageslimits im eigenen Team-Scope verwalten.
- Audit-trace über `trace_id` (on-demand sichtbar).
- Keine Vermischung von Retrieval/Embeddings über Tenant/Variant.
- Sichtbarkeit im MVP: `tenant_admin` volle Audit-Ansicht; `member` eingeschränkte Trace-Ansicht auf Anfrage.
- Member-Trace-Ansicht (Festlegung): nur eigene Aktionen/Traces.
- Deletion-Mode (Festlegung MVP): **Soft Delete + Purge nach Retention**.

### 5.3 Managed SaaS Konsequenzen (Produkt/Tech)
- **Tenant-Provisioning:** Erstellung/Deaktivierung von Tenants + Default-Variant + Domainpack-Set.
- **Tenant-Pläne:** mindestens `trial` und `enterprise` (steuert Signup-Flow, Quotas, SSO-Pflichten).
- **Trial Onboarding (Festlegung):** Bei Self‑Signup wird automatisch ein `trial` Tenant provisioniert (inkl. Default-Variant).
- **Zero-Click Start (Festlegung):** Beim Signup werden zusätzlich automatisch ein Default-Workspace und ein Default-Graph angelegt.
- **Domainpack-Default (Festlegung):** Trial startet mit `enterprise-core-2026` (System-Default via `default_domainpack_slug`, per ENV/Config überschreibbar).
- **Domainpack-Wechsel (Festlegung):** Im MVP dürfen Domainpacks nur durch `tenant_admin` gewechselt werden.
- **OIDC Tenant-Mapping (Festlegung):** Hybrid — Auto-Join nur für freigegebene Domains, sonst Invite/Claim-Flow.
- **Retention (Festlegung MVP):** tenant-konfigurierbar, Default 30 Tage für `chat_messages`, `interaction_events`.
- **Trace-Events Retention-Ausnahme (Festlegung, normativ):** `trace_events` sind **ausgenommen** vom Retention-Purge. Undo-Tokens bleiben gültig, solange der Workspace existiert. Purge-Jobs dürfen `trace_events` nur löschen, wenn der zugehörige Workspace gelöscht wird.
- **Limits/Quotas:** Rate Limits pro Tenant/Variant (Chat, Retrieval, Jobs), um „Noisy Neighbors“ zu vermeiden.
- **Rate-Limit-Policy (Festlegung MVP):** getrennte Limits pro Tenant/Variant für `chat`, `sync`, `jobs`.
- **Rate-Limit-Verhalten (Festlegung MVP):** Queue/Retry für `sync` und `jobs`; Chat erhält HTTP `429` mit `Retry-After`-Header bei Limit-Erreichung.
- **Observability:** Request/Trace IDs, Metriken pro Tenant, Fehlerbudget/Alerting.
- **Billing-Ready Telemetrie (später):** Zählung von Tokens/Requests/Jobs pro Tenant.
- **Monitoring (Festlegung MVP):** technische Metriken + tenant-spezifische Usage-Metriken.
- **Pilot-Daily-Metriken (Festlegung, normativ):** Die 5 täglich ausgewerteten KPIs im Pilotbetrieb:
  1. **TTFV** — Zeit von Login bis erstem `approved` Artefakt (Ziel: < 10 min)
  2. **Approval-Rate** — Anteil der Artefakte, die `approved` erreichen (Ziel: > 60 %)
  3. **Undo-Rate** — Anteil der Chat-Actions, die per Undo rückgängig gemacht werden (Ziel: < 15 %)
  4. **Search-Usage** — Anzahl Expert-/Artefaktsuchen pro Session (Baseline; kein Zielwert im Pilot)
  5. **Error-Budget** — API-Fehlerrate + p95-Latenz gegenüber Zielwert (Ziel: p95 < 8 s, Fehlerrate < 1 %)
- **Qualitätsmetriken (Ergänzung, normativ ab Sprint 2.6):** zusätzlich werden pro Tenant mindestens erfasst:
  - `time_to_approval`
  - `immediate_edit_rate`
  - `undo_after_generation_rate`
  - `rewrite_from_scratch_rate`
  - `clarification_rate`
  - `post_generation_corrections`
  - `approval_without_edit`
  - `reuse_rate` sowie `share_export_rate`
- **Businessmodell (Festlegung):** Experts verbrauchen Credits; belastet wird immer der Tenant des ausführenden Nutzers.

### 5.4 Security, Compliance & Data Governance

Festlegung (MVP-light, vertraglich bindend):
- Betrieb startet initial in einer Region (`EU-Frankfurt`), Data Residency wird aber als First-Class Tenant-Setting geführt.

Tenant-Einstellungen (in `tenants.settings_json`):
- `data_region: eu | us | custom` (Default `eu`)
- `data_residency_enforced: boolean` (bei `true` harte Blockierung von Cross-Region-Verarbeitung)
- `legal_hold: boolean` (bei `true` werden alle Purge-Jobs blockiert)
- `dpa_version: string` (z. B. `SCC-2026-v1`)

Subprocessor- & Provider-Policy:
- OpenRouter wird als Subprocessor mit Region-Locking und Zero-Logging-Default betrieben.
- Subprocessor-Liste + SCC/DPA-Vorlagen werden als separates Nicht-Produkt-Dokument geführt und für Pilotverträge mitgeliefert.
- „No training on customer data“ ist harte Policy für alle LLM-Calls (Provider-Vertrag + interne Guardrails).

Data Classification & Redaction:
- Klassen: `public | internal | confidential | restricted`
- `restricted`: niemals an externe LLMs (harte Blockierung im PromptAssembler + Audit-Event)
- `confidential`: nur mit expliziter Tenant-Policy und Redaction (PII-Masking)
- Redaction-Regeln sind tenant-konfigurierbar (Regex + ML-Klassifikator)
- Jeder Run protokolliert in `trace_events.payload_json` die verwendeten Klassen als `data_classes_used`

E-Discovery / Legal Hold:
- Bei `legal_hold=true` werden Purge-Jobs für den Tenant vollständig blockiert
- Export pro Workspace/Graph als „Legal Export“: vollständiges JSON + Attachments + Audit-Log
- Retention wird bei Legal Hold überschrieben (`hold until released`)
- Purge-Audit (Festlegung): Blockierungen werden als `trace_events.event_type=security_event` mit Code `purge_blocked_legal_hold` protokolliert.
- Legal-Hold-Änderungen werden als `legal_hold_change` protokolliert; nach Aufhebung können blockierte Purges erneut in die Queue gestellt werden.
- Admin-Benachrichtigung (Festlegung): Bei blockiertem Purge wird `tenant_admin` per UI-Toast benachrichtigt; optional E-Mail über Notification-Provider.
- Export-Filter (Festlegung): Legal-Export-Jobs unterstützen optional `from_date` und `to_date` (E-Discovery-Zeitschnitt).

---

## 6) Knowledge Engine (Fachkonzept)
Erweiterung (Festlegung): Wissenszufuhr ist ein First‑Class Flow im System (nicht „irgendwo im Hintergrund“), bleibt aber **Flow-first**: Intake läuft asynchron/leichtgewichtig, Ergebnisse werden als Artefakte/Nodes sichtbar und sind über Policies steuerbar.

Wissen entsteht/aktualisiert sich aus:
- Nutzerverhalten + Feedback (implizit/explicit)
- „Zugefütterte Inhalte“ (Uploads, interne Dokumente)
- Enterprise-Quellen via API (Mail, CRM/ERP, GDrive, …)
- Kuratierte, zitierfähige externe Recherche (Deep Research → Research Datasets)

### 6.1 Knowledge Intake — Wissensarten (Enterprise/Domain)
Festlegung: Es gibt vier Intake‑Arten; alle sind strikt tenant/variant-isoliert und policy-gesteuert.

1) **Data Sources (Dokumentenbestand)**
- Uploads (pdf/docx/md/txt)
- Connectoren (MVP: Google Drive read-only, nur ausgewählte Ordner via Whitelist)
- Mindest-Metadaten pro Dokument/Quelle: `uri`, `title`, `source_type`, `retrieved_at`, `source_quality_tier`, `tenant_id`, `variant_id`

2) **Live Data (Read-first API Zugriff)**
- Beispiele: CRM/ERP/Issue Tracker
- Festlegung (MVP): **Read-first**; Writes nur später und immer write-gated (Scope/RBAC + Audit/Trace + idempotency)
- Zugriff ist connector-spezifisch, aber immer policy-gefiltert (PII/Secrets/Scopes)

3) **Domain Glossaries (Begriffe/Definitionen/Synonyme)**
- Strukturierter Begriffskatalog, der beeinflusst:
  - PromptAssembler (Term‑Normalisierung + Synonym‑Expansion)
  - Search Ranking (Boost für Glossary‑Matches)
  - Entity Linking im Graph (konsequentes Benennen/Verknüpfen)

4) **Prozesshandbücher / Guidelines / Policies (Normative Sources)**
- Festlegung: Werden als „normative“ Wissensobjekte geführt.
- Nutzung: fließen in Artefakt‑Quality‑Requirements und Checks ein (z. B. „Decision Doc muss Richtlinie X erfüllen“).

### 6.2 Ingestion Pipeline (normativ, MVP-fähig)
Festlegung: Intake ist eine Pipeline mit deterministischen, auditierbaren Schritten.
1) **Import**
- Upload oder Connector Sync (manuell im MVP; Phase 2: scheduled)
- Jeder Import erzeugt `trace_id` und `trace_events` mit Quellenliste + Umfang
2) **Normalisierung**
- Text-Extraktion, Encoding, Content‑Hash, Metadaten‑Normalisierung
3) **Chunking**
- deterministische Chunking-Regeln; Chunk‑IDs sind stabil pro `content_hash`
4) **Embeddings**
- Embeddings strikt tenant/variant-separiert; keine Cross‑Tenant Indizes
5) **Linking in Graph (optional MVP, verpflichtend Phase 2)**
- Inhalte werden im Graph referenzierbar gemacht:
  - Node-Typ `source` (repräsentiert eine Dokumentquelle)
  - Edges z. B. `supports`, `cites`, `derived_from` (domainpack-getrieben)

Retention/Deletion (Festlegung MVP):
- Soft Delete + Purge nach tenant-spezifischer Retention.
- Embeddings/Chunks werden beim Purge vollständig entfernt (keine „Ghost“-Retrievals).

### 6.3 Governance, Policies, Isolation (Enterprise-ready)
Festlegung:
- Whitelist/Blacklist pro Tenant/Variant für Connectoren, Domains und Quellenkategorien.
- RBAC: Source‑Administration nur für `tenant_admin`.
- Audit/Trace: jeder Sync/Import/Job ist über `trace_id` nachvollziehbar; `trace_events` speichern Scope, Quellenliste, Output‑Refs.

#### 6.3.1 Knowledge Precedence & Konfliktlösung (Festlegung)

Wissensquellen können widersprüchlich sein. Das System folgt einer expliziten Priorisierung.

Standard-Prioritätsreihenfolge (Festlegung, fallend):
1. Gesetzliche / regulatorische Anforderungen (`knowledge_sources.type = regulatory` oder `source_policy_key` mit `tier = authoritative`)
2. Interne Richtlinien / normative Guidelines (`process_guidelines.status = active`)
3. Tenant-spezifische Knowledge Items (aus Feedback/Bewertung, `active = true`)
4. Approved Research Datasets (`approval_status = approved`)
5. Nicht freigegebene Research Datasets (`approval_status = unapproved`, reduziert gewichtet)
6. Externe Best Practices / allgemeine Knowledge Items

Konflikt-Handling (Festlegung):
- Der PromptAssembler markiert erkannte Konflikte zwischen Wissensquellen (gleiche Referenz, unterschiedliche Aussagen).
- UI zeigt bei Konflikten einen Hinweis: „Konflikt erkannt — [Quelle A] vs. [Quelle B] — [höhere Priorität] wird verwendet."
- Nutzende können Konflikte manuell übersteuern; Übersteuerung wird als `conflict_override` in `trace_events` protokolliert.
- Konflikterkennung ist optional (Festlegung C): tenant-policy-gesteuert; Default = eingeschaltet.

Vertrauenssignale (Festlegung ab Phase 2):
- Knowledge-Elemente können optional tragen: `confidence`, `consensus_level`, `source_authority`.
- Diese Signale fließen in die Gewichtung im PromptAssembler ein und werden in der Evidence-Ansicht angezeigt.

### 6.4 Deep Research & Research Datasets (neu, MVP → Phase 3)
Definition (Festlegung): Ein **Research Dataset** ist ein kuratiertes, strukturiertes Wissensartefakt (nicht nur Dokumentliste) mit extrahierten Einheiten (Claims/Requirements/Best Practices/Trends/Risiken) inkl. Evidence.

**Artefakt-Typ (Festlegung MVP):** `research_dataset`.
- Präsentation: Outline + Evidence List (klickbar)
- Freigabe: startet als `persisted_unapproved` bis `approve`

Pipeline (normativ):
1) **Research Scope Definition**: Topic/Subtopics, Relevanzkriterien, Geo/Time horizon, Domainpack-Kontext
2) **Source Selection**: nur über zugelassene Kategorien/Domains/Quality Tiers (Tenant-Policy)
3) **Deep Research Run (Job)**: Retrieval + Zusammenstellung, Dedupe, Relevanzfilter
4) **Strukturierte Extraktion**:
- Nodes/Edges/Artefakte entstehen als `graph_patch` (confirmed/proposed) und sind undo-fähig
- Node-Typen (Festlegung): `claim`, `trend`, `requirement`, `best_practice`, `risk` (oder als Spezialisierung via `metadata_json`, falls Ontologie restriktiv ist)
- Jede Einheit hat Evidence (Zitierpflicht):
  - `{ "ref": "ref:source:<id>", "note": "...", "quote_snippet": "...", "retrieved_at": "..." }`
5) **Qualitäts-/Vertrauensbewertung** (Phase 2+): `source_quality_score`, `recency_score`, `consensus_level`, `confidence`
6) **Dataset Versionierung & Freshness**:
- MVP: Versionierung über `artifacts.version` + `properties_json.last_updated_at/freshness_score`
- Phase 2: Diff (`dataset_update`) + Scheduled Refresh
- Phase 3: Continuous Feeds + Alerts

Integration (Festlegung):
- PromptAssembler kann approved Datasets als Kontext nutzen (gewichtbar, tenant-policy-gesteuert).
- Nicht freigegebene Datasets dürfen als Kontext einfließen, aber reduziert gewichtet (analog `unapproved`).
- Artefakt‑Quality‑Requirements können normative Guidelines/Datasets als Checks referenzieren.

MVP UX (minimal, Festlegung):
- Research Trigger im Chat: `deep_research <topic>` (oder UI Action „Deep Research“).
- Dataset Artefaktkarte zeigt: `freshness_score`, `confidence` (falls vorhanden), Quellenanzahl, `last_updated_at`.
- Evidence-Panel: klickbar, zeigt kurze Snippets + `ref:source:<id>`.
- Apply-Flow: Research-Ergebnis kann als `proposed` erscheinen und wird per Klick/Chat bestätigt.
- Research-Progress-UX (Festlegung MVP): Während ein Run läuft, zeigt die UI:
  - Fortschrittsbalken basierend auf `research_runs.progress_pct`
  - wachsende Quellenanzahl (live aus `sources_json` Partial-Update)
  - Step-Text passend zu `current_step` (z. B. „Retrieving sources…", „Extracting findings…", „Finalizing dataset…")
  - Hinweis „Findings emerging…" sobald erste Teilresultate vorliegen (optional, policy-gesteuert)
  - Abbruch-Button: erzeugt `POST /research/runs/{run_id}/cancel` → `status = cancelled`

### 6.5 Decision Outcome Learning & Organisationales Lernen

#### 6.5.1 Decision Outcome Review (Phase 2)
Problem: Entscheidungen werden vorbereitet, aber Umsetzungsergebnisse fließen nicht zurück ins System.

Decision Outcome Review Flow (Festlegung Phase 2):
- Nach einer definierten Zeitspanne (konfigurierbar, Default 30 Tage nach `approve`) kann ein Nutzer zu einem `decision_doc`-Artefakt einen Outcome erfassen:
  - Ergebnis: `successful | partial | unsuccessful | not_yet_measurable`
  - Freitext: Lessons Learned
  - Qualitätsdimension: Welche Aspekte haben gefehlt / welche waren gut?
- Outcome-Daten werden als `artifact_outcome` gespeichert (Datenmodell: Phase 2).
- Aus Outcomes werden automatisch Knowledge Items abgeleitet (analog Feedback-Loop §3.3).
- Expert Capability Scores werden bei `unsuccessful`/`partial` Outcomes anteilig aktualisiert.
- Outcome-Hinweis-UX (Festlegung): System erinnert nach Ablauf der Frist per Toast: „Entscheidung '[Titel]' — Ergebnis erfassen?"

#### 6.5.2 Organizational Learning Layer (Phase 4)
Festlegung Phase 4: Das System erkennt über Tenant-weite Aggregation langfristige Muster und macht sie sichtbar.

Erkennungsbereiche:
- Wiederkehrende Risiken (über Artefakte/Decisions hinweg)
- Typische Entscheidungsfehler (Muster aus `unsuccessful` Outcomes)
- Erfolgreiche Pfad-Muster (für Domainpack-Optimierung)
- Reifegrad-Entwicklung pro Team/Tenant (Qualitäts-KPIs über Zeit)

Outputs:
- Tenant-weite Best Practices: relevante Erkenntnisse können `team`-Scope Experts vorgeschlagen werden (opt-in, tenant-admin-gesteuert).
- Muster-Hinweise im PromptAssembler: bekannte Risiken/Fehler-Muster werden bei ähnlichen Situationen als Kontexthinweis eingeblendet.
- Maturity Dashboard (Phase 4): tenant- und team-spezifischer Reifegradverlauf (TTFV-Trend, Approval-Rate, Outcome-Rate).

Privacy-Festlegung: Alle Aggregationen bleiben strikt tenant-isoliert; keine Cross-Tenant-Muster. Individuelle User-Daten fließen nur aggregiert ein (keine personenbezogene Auswertung ohne explizite Policy).

#### 6.5.3 User Maturity Levels (Onboarding-Reifegrad, pro User)
Ziel: Ein leichtgewichtiges, **pro-User** Reifegrad-Signal, das die **Onboarding-/Tutorial-Intensität** und die **Challenge-Auswahlregeln** deterministisch steuert.

Abgrenzung:
- **User Maturity Level (hier):** individueller Onboarding-Modus (UX-/Guidance-Steuerung), gespeichert im User-Profil.
- **Maturity Dashboard (Phase 4, §6.5.2):** aggregierte Team-/Tenant-KPIs (TTFV-Trend, Approval-Rate, Outcome-Rate) — kein UX-Schalter pro User.

Datenmodell (Festlegung v1, MVP):
- Feld: `maturity_level` ∈ `new | guided | independent | power | admin`
- Persistenz: `users.profile_json["maturity_level"]` (optional; fehlt → Default-Verhalten wie bisher)
- Zugriff: **own-user-only** (kein Auslesen/Ändern fremder Profile über User-API)

Semantik (MVP, deterministisch):
- `new`: maximale Guidance, Fokus TTFV/Core
- `guided`: ähnlich `new`, aber mit etwas mehr Wahlfreiheit
- `independent`: weniger Führung, früher Quality-Challenges
- `power`: schnellerer Zugang zu Power-Features
- `admin`: Fokus auf Admin-/Governance-Flows

Implementierungsplanung (Tickets):
1) **Settings UI**: Auswahl `maturity_level` im Konto-/Profil-Settings bündeln → `TKT-145` (Sprint 2.9)
2) **Tutorial/Challenges Engine**: maturity-aware Auswahlregeln (Reveal-Count + Pool-Priorisierung) → `TKT-146` (Sprint 3.0)
3) **Tutorial-Katalog (Datenquelle)**: Challenge-Beschreibung/Prereqs/Unlocks als JSON externalisieren + read-only Endpoint `GET /tutorial/challenges` → `TKT-147` (Sprint 3.0)

##### Geplante Challenge-Themen (Vorauswahl, für TKT-147)

| ID | Titel | Maturity | Beschreibung | Prereq |
|----|-------|----------|--------------|--------|
| `c-create-node` | Erstes Artefakt anlegen | `new` | Erstelle ein Artefakt über den Chat (z. B. „lege ein Decision Document an"). | — |
| `c-connect-nodes` | Nodes verbinden | `new` | Verbinde zwei bestehende Nodes über das Kontextmenü (Rechtsklick → „Verbinden mit…"). Ziel: verstehen, dass der Graph Beziehungen modelliert, nicht nur Listen. | `c-create-node` |
| `c-set-detail-fields` | Artefakt-Details ergänzen | `guided` | Öffne den Details-Tab eines Artefakts und fülle mindestens ein typspezifisches Feld aus (z. B. Review-Frist oder Fallnummer). | `c-connect-nodes` |
| `c-approve-artifact` | Artefakt freigeben | `guided` | Setze ein Artefakt auf Status „Genehmigt" — lerne den Approval-Flow kennen. | `c-set-detail-fields` |
| `c-quality-check` | Quality-Check bestehen | `independent` | Bring ein Decision Document auf alle 5 Qualitätssignale grün. | `c-approve-artifact` |
| `c-registry-scope` | Registry nach Graph filtern | `independent` | Nutze den Scope-Toggle in der Registry um nur Artefakte des aktuellen Graphen zu sehen. | `c-create-node` |
| `c-outcome-review` | Outcome erfassen | `power` | Trage nach Abschluss einer Entscheidung ein Outcome-Review in das Freitextfeld ein. | `c-approve-artifact` |

> Hinweis: Die Challenge `c-connect-nodes` setzt voraus, dass der Menüpunkt **„Verbinden mit…"** im Canvas-Kontextmenü implementiert ist. Bis dort hin wird die Challenge als `locked` gerendert und zeigt einen Hinweistext.

---

### 6.6 Web Search Enrichment (implementiert, Phase 2 / Sprint 2.6)

**Ziel:** Beim Schreiben von Inhalten in den Artefakt-Kontext (Intent `context_write_pattern`) reichert das System die LLM-Anfrage automatisch mit aktuellen Websuche-Ergebnissen an — ohne manuelle Copy-Paste-Arbeit durch den Nutzer.

#### 6.6.1 Feature-Beschreibung

**Trigger (ab TKT-151, 04.03.2026):** Ein leichtgewichtiger **LLM Planning-Call** entscheidet vor jedem Artefakt-Edit eigenständig, ob eine Websuche die Antwortqualität verbessert. Davor (TKT-149) war der Trigger fest an `context_write_pattern` gekoppelt.

- **Heuristischer Schnell-Pfad** (kein LLM-Call): Signalwörter wie _Preis, Flug, News, aktuell, Q1 2026_ → direkt suchen.
- **LLM Planning-Call** (`planning_service.py`): strukturiertes JSON `{needs_search, search_query, confidence, reason}`.
- **Confidence-Override:** Modell sagt „nicht nötig", hat aber < 60 % Konfidenz → trotzdem suchen.
- SSE-Event `search_started` gibt dem Frontend sofortiges Micro-Feedback: „🔍 Suche läuft: _query_…"

**Architektur (`app/services/search_service.py`):**
- Pluggable Provider-Abstraktion: `google` (Google Custom Search API), `tavily`, `none`.
- Config wird in `tenant.settings_json["search"]` pro Tenant gespeichert (Admin-only).
- `extract_search_query(user_message, artifact_title)`: bereinigt die Nutzernachricht und reichert sie immer mit dem Artefakttitel an (für Domänenspezifität).
- `search_web(query, provider, api_key, cx_id)` → `list[{title, url, snippet}]`.
- `format_search_results(results, deep_fetch)` → Textblock, der als Prefix in den LLM-Prompt eingebettet wird.

**Deep Fetch (Jina Reader, optional):**
- Nach der Suche können die Top-3 URLs vollständig gelesen werden via `https://r.jina.ai/{url}` (kein API-Key, unterstützt HTML + PDF).
- `fetch_page_content(url)` → Markdown, auf `JINA_MAX_CHARS = 2000` limitiert.
- `enrich_with_page_content(results, max_urls=3)` — paralleler Fetch über `ThreadPoolExecutor`.
- Erhöht Latenz um ~5–15 Sek., liefert deutlich qualitativ hochwertigere Artefaktinhalte.

**Credential Scope:**
- `tenant` (Standard): Credentials gelten exklusiv für diesen Tenant.
- `public`: Admin-Tenants können Credentials system-weit freigeben — andere Tenants ohne eigene Konfiguration nutzen diese als Fallback.
- Fallback-Logik liegt in `chat.py`: iteriert über alle Tenants und sucht den ersten mit `credential_scope = "public"` und gültigem API-Key.

#### 6.6.2 Konfiguration (Admin Settings)

Endpoints:
- `GET /ops/search-settings` — gibt aktuelle Konfiguration zurück (API-Key maskiert).
- `PATCH /ops/search-settings` — aktualisiert Provider, API-Key, CX-ID, Deep Fetch-Toggle, Credential Scope.

UI: Settings → „🔍 Websuche" Tab (tenant-admin only).

#### 6.6.3 Query-Extraktion (normativ)

Regel: Der Suchquery wird aus der Nutzernachricht extrahiert und **immer** mit dem Artefakttitel angereichert, sofern nicht ≥ 2 signifikante Titelwörter bereits im Query vorhanden sind.

Beispiel:
- Input: `"finde zehn echte Mitbewerber und schreibe sie in den Context"`
- Artefakt: `"Vergleichstabelle KI-Planungssoftware"`
- Query: `"Mitbewerber Vergleichstabelle KI-Planungssoftware"` ✓

#### 6.6.4 Tickets
- `TKT-149` — Web Search Enrichment v1 (Phase 2 / Sprint 2.6) ✅ implementiert (03.03.2026)
- `TKT-150` — Search Credential Scope (tenant/public) (Phase 2 / Sprint 2.6) ✅ implementiert (03.03.2026)
- `TKT-151` — LLM Planning Call: search_web als natives Tool (Phase 2.x) 🔄 in Arbeit (04.03.2026)

#### 6.6.5 Architekturentscheidungen (Festlegungen, 04.03.2026)

**Websuche ist universelle Infrastruktur — unabhängig von MCP-Experten (Festlegung):**
Die Websuche (`search_service.py`) ist kein Experten-Feature, sondern eine Basis-Fähigkeit des Systems. Jeder Experte (intern oder extern via MCP) kann sie als Tool nutzen. Sie ist nicht an einen bestimmten Intent, Domainpack oder Expertentyp gebunden.

```
Nutzer-Nachricht
      ↓
  Modell (Tool Calling)
      ├── search_web()          ← universelle Infrastruktur, immer verfügbar
      ├── read_graph()          ← Graph-Kontext
      ├── write_artifact()      ← Kern-Operation
      ├── [MCP: Rechtsexperte]  ← Phase 3
      └── [MCP: Finanzexperte]  ← Phase 3
```

**LLM entscheidet über Toolnutzung — kein Framework (Festlegung):**
Das System verwendet **kein Orchestrierungs-Framework** (kein LangGraph, kein LangChain). Der Planning-Call (`planning_service.py`) ist ein einfacher strukturierter LLM-Aufruf. Diese Entscheidung gilt solange die Tool-Anzahl < 5 und kein dynamischer Multi-Step-Reasoning-Bedarf besteht.

LangGraph wäre sinnvoll bei: ≥ 5 Tools, dynamischer Tool-Auswahl, eigenem Memory-Management und Multi-Step-Agentic-Loops. Auf dem aktuellen Komplexitätsniveau überwiegt der Framework-Overhead.

**MCP vs. selbstgebaute Experten (Festlegung):**
- **MCP** (Model Context Protocol): Für externe Fachexperten (Recht, Finanzen, HR), die als Black Box konsumiert werden. Das Modell wirft Kontext zu, der Expert antwortet strukturiert. Keine eigene Implementierung des Expertenwissens nötig.
- **Selbstgebaut**: Nur wenn kein passender externer MCP-Expert existiert oder das Wissen intern bleiben muss.
- LangGraph ist bei MCP-Adoption nicht nötig — das Modell ruft MCP-Tools nativ via nativer Tool-Calling-Mechanismen auf.

**`search_web` als erstes natives Tool-Call-Schema (Festlegung):**
`TKT-151` baut `search_web` als erstes LLM-gesteuertes Tool auf (nicht intent-fest). Das ist der bewusste erste Schritt in Richtung Tool Calling und MCP-Vorbereitung — kein Wegwerf-Code, sondern Grundlage für die spätere Tool-Bibliothek.

---

# Implementierungskonzept

## 7) Tech-Stack (konkret, MVP-fähig)
### 7.1 Frontend
- React + TypeScript
- Graph/Canvas: **React Flow**
- Server State: **TanStack Query**
- UI State: **Zustand**
- UI Kit: TailwindCSS + shadcn/ui
- Realtime (optional MVP): Socket.io

### 7.2 Backend
**Festlegung (Vorschlag für MVP): FastAPI (Python)**
- Begründung: sehr gut für AI-/Parsing-/ETL-lastige Workloads, schnelle Iteration, starke Typing/Validation (Pydantic).
- Async Jobs: **RQ** (Redis Queue) oder alternativ Celery. Für MVP ist RQ meist simpler.

**Alternative (später/optional):** NestJS (Node) für klassische App-APIs, wenn das Team primär Node fährt.

### 7.2.1 Auth (MVP)
- E‑Mail/Passwort (mit starkem Hash, z. B. Argon2id)
- OIDC/SSO: Azure AD + Google Workspace (OpenID Connect)
- Session: signierte JWTs (`access_token` 15 min) + Refresh Token (`refresh_token` 7 Tage, rotierend/Single-Use, Rotation bei jeder Nutzung)
- **Refresh-Token-Revocation (Festlegung):** Bei Logout, Passwort-Änderung oder Security-Event (z. B. erkannter Token-Diebstahl) werden alle Refresh-Tokens des Users sofort invalidiert (Revocation per DB-Flag `revoked_at` auf der `refresh_tokens`-Tabelle oder Redis-Revocation-Liste).

### 7.3 Data Layer
- PostgreSQL (JSONB)
- Vektor: pgvector (MVP), später Qdrant/Weaviate (Skalierung)
- pgvector Index (Festlegung MVP): **HNSW** (`m=16`, `ef_construction=64` als Startwert, anpassbar); IVFFlat als Fallback für sehr kleine Datasets. Embedding-Dimension ist pro Modell festgelegt (z. B. `VECTOR(1536)` für OpenAI `text-embedding-3-small`); Dimension muss explizit in Migration deklariert werden.
- **Embedding-Dimension pro Variant (Festlegung):** Die verwendete Embedding-Dimension wird pro Variant in `variants.settings_json.embedding_dimension` gespeichert (Default: `1536`). Beim Ingest wird die Dimension jedes Embedding gegen diesen Wert validiert; Abweichungen werden als Fehler zurückgewiesen. Damit ist ein späterer Wechsel des Embedding-Modells (mit Reindex-Migration) kontrolliert möglich.
- **Graph-Strategie (Festlegung MVP):** initial nur PostgreSQL (Nodes/Edges relational + JSONB-Metadaten).
- **Exit-Option:** Neo4j erst ergänzen, wenn Graph-Query-Komplexität/Latenz nicht mehr ausreichend ist.

### 7.4 AI / Orchestration
- Eigenes Orchestration-Layer (Task Router, deterministische Limits)
- Optional: LlamaIndex als Retrieval-Helper
- **Model Provider (Festlegung MVP): OpenRouter-only**
- Tools/Connectors: MCP (wenn genutzt) + Policy Layer

### 7.5 Deployment / Container
**Festlegung:**
- **Local Dev:** Docker + docker-compose (reproduzierbar für Team, CI, Demos)
  - Services: `api` (FastAPI), `db` (Postgres), `redis` (für RQ + optional Caching)
- **Prod (Managed SaaS):** Container Deployment (z. B. Kubernetes oder managed Container Plattform)
  - MVP kann zunächst „single region / single cluster“ sein.

---

## 8) Systemarchitektur (Services)
### 8.1 Core Services
- **AuthN/AuthZ Service** (E‑Mail/Passwort + OIDC/SSO, RBAC)
- **Workspace Service** (Workspaces, Mitglieder, Settings)
- **Graph Service** (Nodes/Edges, Views, Zoom-Slices)
- **Artifact Service** (Artefakt-Typen, Versionierung, Prompt-Repräsentation)
- **Chat Service** (Sessions, Messages, Streaming optional)
- **AI Orchestration Service** (Interpret, Plan, Extract, Write, Patch)
- **Knowledge Service** (Ingestion, Chunking, Embeddings, Retrieval)
- **Collaboration Service** (optional MVP)

Managed-SaaS Ergänzungen (MVP-light):
- **Tenant Admin Service** (Provisioning, Quotas, Domainpack-Zuordnung)
- **Observability/Telemetry** (Tracing, Metrics, structured logs)
- **Secrets/Config Management** (Provider Keys, Connector Tokens; tenant-aware)

### 8.2 Datenfluss (MVP)
1) User sendet Nachricht
2) Interpretation Layer erzeugt (und persistiert) `operational_model` (Wish → Goal → Readiness → Requirements → Plan)
3) PromptAssembler baut Kontext (Graph-Slice + Artefakte + Operational Model)
4) LLM: StructureExtractor erzeugt `graph_patch` (inkl. Referenz auf `graph_patch.operational_model_id`)
5) System persistiert confirmed/proposed + Trace Events
6) UI rendert blau/grau + Artefaktkarten (optional: Plan/Step-Status)

---

## 9) Datenmodell (implementierbar)
### 9.1 Tabellen (Minimum)
Alle Tabellen enthalten: `tenant_id`, `variant_id` (direkt oder indirekt über FK + enforced in Queries).

Konventionen (Festlegung, implementierungsrelevant):
- **Soft Delete:** Tabellen mit löschbaren Entitäten tragen `deleted_at TIMESTAMPTZ NULL` (NULL = aktiv; gesetzt = soft-deleted). Queries filtern standardmäßig `WHERE deleted_at IS NULL`.
- **Timestamps:** `created_at TIMESTAMPTZ NOT NULL DEFAULT now()` und `updated_at TIMESTAMPTZ` (auto-gesetzt via DB-Trigger oder Application Layer) auf allen veränderbaren Tabellen.
- **Tenant/Variant-Isolation (Festlegung, normativ):** Tabellen ohne direktes `tenant_id`/`variant_id` erben die Trennung über FK-Ketten; Server-seitige Queries müssen den Filter trotzdem explizit setzen (kein implizites Vertrauen in FK). **Zusätzlich wird PostgreSQL Row Level Security (RLS) aktiviert** — RLS als Netz auf DB-Ebene, App-Layer-Guards als erste Linie; jeder kritische API-Endpoint bekommt einen Cross-Tenant-Contract-Test (`403`/leere Response). Umsetzung via `TKT-071`.

- `tenants(id, name, plan, status, settings_json, retention_days, created_at)`
  - Bekannte `settings_json`-Keys: `type_binding_threshold`, `type_binding_margin`, `default_domainpack_slug`, `share_max_days` (max. Laufzeit für Share-Tokens, Default `90`), `smtp` (SMTP-Config für optionalen E-Mail-Versand, Felder: `host`, `port`, `user`, `credential_scope`)
- `variants(id, tenant_id, name, settings_json)`
- `users(id, tenant_id, external_subject, email, profile_json, first_login_at, first_value_at, ttfv_ms, created_at)`
  - `first_login_at`: Timestamp des allerersten Logins; wird gesetzt, wenn noch NULL (TTFV-Start).
  - `first_value_at`: Timestamp, an dem das erste Artefakt `approval_status = approved` erhält (TTFV-Ende).
  - `ttfv_ms`: berechneter TTFV-Wert in Millisekunden; wird gesetzt, wenn `first_value_at` gesetzt wird; tenant-spezifisch abrufbar über Telemetrie.
- `user_credentials(user_id, password_hash, password_updated_at)` (nur wenn Passwort-Login aktiviert)
- `user_identities(id, user_id, provider, provider_subject, claims_json, created_at)` (OIDC Identitäten)
- `invites(id, tenant_id, variant_id, email, role, token_hash, expires_at, accepted_at, invited_by)`
  - `variant_id`: Optional. Wenn gesetzt, wird der Nutzer nach Accept direkt dem Workspace/Variant zugeordnet.
  - Scope: **Tenant-Onboarding** — bringt jemanden in einen Tenant (ohne spezifischen Workspace-Kontext).
  - Für workspace-scoped Einladungen (Kollaboration) siehe `guest_invites` in konzept-sharing.md.
- `teams(id, tenant_id, variant_id, name, owner_user_id, created_at)`
- `team_members(team_id, user_id, role, joined_at)`
- `projects(id, tenant_id, variant_id, team_id, name, budget_mode, created_at)`
- `workspaces(id, tenant_id, variant_id, name, created_by, settings_json, created_at)`
- `views(id, workspace_id, name, settings_json, created_by, created_at)`
- `view_graphs(view_id, graph_id, ordering, pinned)`
- `graphs(id, workspace_id, name, settings_json, active_operational_model_id, active_operational_model_revision, updated_at)`
- `nodes(id, graph_id, type, title, body, metadata_json, state, confidence, created_by, created_at, updated_at)`
- `edges(id, graph_id, source_node_id, target_node_id, type, weight, metadata_json)`
- `artifacts(id, graph_id, node_id, artifact_type, presentation_json, prompt_repr_json, properties_json, status, approval_status, version, structure_lock BOOLEAN DEFAULT false, created_at, updated_at, deleted_at)`
- `artifacts` (Erweiterung, Phase 2): `document_rank INT NULL`, `document_order INT NULL` für persistente Dokumentreihenfolge
- `artifact_context_revisions(id, artifact_id UNIQUE, tenant_id, variant_id, context_md, approved_at, approved_by_user_id, created_at, updated_at)`
- `artifact_approvals(id, artifact_id, approved_by, decision, reason, decided_at)`
- `artifact_milestones(id, artifact_id, title, state, due_at, created_by, created_at)`
- `chat_sessions(id, workspace_id, graph_id, active_operational_model_id, active_operational_model_revision, created_by, created_at, updated_at)`
- `chat_messages(id, session_id, role, content, metadata_json, created_at, artifact_id, message_kind [normal|feedback], feedback_status [open|applied|dismissed], feedback_applied_trace_id, feedback_applied_by_user_id, feedback_applied_at)` *(UC2-Erweiterung: Feedback-Felder; vgl. `docs/core-usecases.md` UC2)*
- `interaction_events(id, tenant_id, variant_id, user_id, workspace_id, graph_id, type, payload_json, created_at)`
- `trace_events(id, tenant_id, variant_id, workspace_id, graph_id, trace_id, event_type, payload_json, created_at)`
- `trace_patches(id, trace_id, workspace_id, patch_forward_json, patch_reverse_json, undo_token_hash, created_at, expires_at)`
- `operational_models(id, workspace_id, trace_id, revision, status, supersedes_operational_model_id, content_json, created_by, created_at)`
- `experts(id, owner_scope, tenant_id, variant_id, name, manifest_json, planning_policy_json, status, created_at, updated_at)`
- `expert_subscriptions(id, user_id, personal_expert_id, source_expert_id, mode, created_at)`
- `expert_capability_scores(id, expert_id, artifact_type, tenant_id, score, sample_size, updated_at)`
- `knowledge_sources(id, tenant_id, variant_id, type, category, config_json, source_policy_key, quality_tier, status, last_sync_at, created_at, updated_at)`
- `knowledge_docs(id, tenant_id, variant_id, source_id, uri, title, content_text, metadata_json, source_quality_tier, published_at, retrieved_at, ingested_at)`
- `embedding_chunks(id, tenant_id, variant_id, doc_id, chunk_text, embedding vector, metadata_json)`
- `glossary_terms(id, tenant_id, variant_id, term, definition, synonyms_json, tags_json, status, created_at, updated_at)`
- `process_guidelines(id, tenant_id, variant_id, title, content_text, metadata_json, status, ingested_at, updated_at)`
- `research_runs(id, tenant_id, variant_id, workspace_id, graph_id, trace_id, scope_json, status, progress_pct, current_step, started_at, finished_at, cost_credits, sources_json, outputs_json)`
- `research_datasets(id, tenant_id, variant_id, workspace_id, graph_id, artifact_id, dataset_type, version, status, freshness_score, last_updated_at, created_at, updated_at)`
- `knowledge_items(id, tenant_id, variant_id, source_kind, content_json, active, created_at, deactivated_at)`
- `knowledge_item_links(knowledge_item_id, expert_id, artifact_type, user_id, tenant_id)`
- `tenant_credit_ledger(id, tenant_id, variant_id, user_id, expert_id, team_id, project_id, token_in, token_out, tool_calls, runtime_ms, cost_credits, created_at)`
- `credit_balances(tenant_id, period_start, period_end, credits_total, credits_used, updated_at)`
- `budget_limits(id, tenant_id, scope_type, scope_id, daily_limit_credits, hard_stop, updated_by, updated_at)`
- `rate_limit_policies(id, tenant_id, variant_id, channel, window_sec, max_requests, behavior)`
- `connector_tokens(id, tenant_id, variant_id, provider, subject_ref, scopes_json, encrypted_token_ref, status, updated_at)`
- `write_execution_log(id, tenant_id, variant_id, provider, action_type, request_hash, idempotency_key, actor_user_id, trace_id, status, payload_redacted_json, created_at)`

### 9.2 Zusätzliche Tabellen (Tagging, Evidence, Governance)

Festlegung: Evidence wird nicht nur als JSON gehalten, sondern normalisiert gespeichert (Dedupe, Zitierbarkeit, Governance).

```sql
-- Tagging
artifact_tags (
  artifact_id INTEGER,
  tag TEXT,
  created_by INTEGER,
  created_at TIMESTAMPTZ DEFAULT now(),
  PRIMARY KEY (artifact_id, tag)
);

-- Normalisiertes Evidence-Modell
evidence_items (
  id INTEGER PRIMARY KEY,
  source_ref TEXT,           -- ref:source:<id> oder externe URL
  snippet TEXT,
  locator TEXT,              -- page 12, section 3.2, URL-fragment
  retrieved_at TIMESTAMPTZ,
  confidence NUMERIC,
  content_hash TEXT,         -- deduplication / integrity
  tenant_id INTEGER,
  variant_id INTEGER
);

artifact_evidence (
  artifact_id INTEGER,
  evidence_id INTEGER,
  PRIMARY KEY (artifact_id, evidence_id)
);

edge_evidence (
  edge_id INTEGER,
  evidence_id INTEGER,
  PRIMARY KEY (edge_id, evidence_id)
);
```

Evidence-Integrität & Migration (Festlegung):
- Dedupe erfolgt über `content_hash`; wiederholter Ingest referenziert bestehende `evidence_id`.
- Bei inhaltlicher Änderung wird `content_hash` neu berechnet; Audit-Reports können Integrität als „intakt/abweichend" ausweisen.
- Migration von legacy JSON-Evidence (`artifacts.properties_json`) läuft per Job in `evidence_items` + Link-Tabellen; Legacy-Feld bleibt als Fallback bis Abschluss der Migration erhalten.

Hinweis zur Typisierung:
- Das MVP nutzt aktuell numerische IDs; UUID-Migration kann später folgen.
- Falls UUID eingeführt wird, werden obige Tabellen 1:1 auf UUID-FKs umgestellt.

Persistenz/Freigabe (Festlegung):
- `artifacts.status` (Persistenz/Visualisierung): `proposed | confirmed`
  - `proposed` = grau/gestrichelt (AI-Vorschlag, noch nicht bestätigt)
  - `confirmed` = blau (Auto-confirm oder manuell bestätigt; vollständig persistiert)
- `artifacts.approval_status` (fachliche Freigabe): `unapproved | approved | rejected`
- Freigabe-Gates prüfen ausschließlich `approval_status`.

Status-Enums (Festlegung, normativ — vollständig):
- `research_runs.status`: `pending | running | done | failed | cancelled`
- `glossary_terms.status` und `process_guidelines.status`: `active | inactive | draft`
- `knowledge_sources.type`: `upload | google_drive | gmail | google_sheets | google_slides | live_api | manual`
- `knowledge_sources.quality_tier`: `unrated | low | medium | high | authoritative`
- `knowledge_sources.status`: `active | paused | error | deleted`

Traceability (Festlegung):
- `operational_models.trace_id` referenziert den auslösenden Run.
- `trace_events.payload_json` und `trace_patches.patch_forward_json` enthalten `operational_model_id` als Referenz (für Audit/Explain/Resume).

Qualität (Festlegung): Artefaktqualität ist getrennt von der Frage, **ob** ein Artefakt benötigt wird.
- Qualitätsstatusinformationen werden in `artifacts.properties_json` geführt:
  - `quality_status`: `unknown | partial | min_viable | meets`
  - `missing_requirements`: Liste fehlender Qualitätsanforderungen
  - `quality_state`: `draft | structurally_complete | decision_ready` (ergänzend; ersetzt `quality_status` nicht)
  - `quality_flags`: Liste regelbasierter Hinweise (z. B. `missing_context`, `generic_content`, `unclear_objective`)

Interpretationssnapshot (Ergänzung, normativ):
- `operational_models.goal_model` führt mindestens:
  - `understood_goal: string`
  - `understood_context: object`
  - `assumed_constraints: object`
  - `open_questions: array`
  - `confidence_level: number`

Qualitätsverlaufs-Signale (Ergänzung, MVP+):
- Für Artefaktqualität werden zusätzlich geführt:
  - `last_user_revision_at`
  - `rewrite_count`
  - `undo_count`

Typbindung (Late Binding, implementierungsrelevant — normativ):
- Typbindungsinformationen werden in `artifacts.properties_json` geführt (Minimum):
  - `artifact_type_binding_status`: `unbound | narrowed | bound`
  - `candidate_artifact_types`: `[{ type, score, rationale_ref? }]`
  - `type_binding_confidence`: Zahl in `[0..1]`
  - `type_binding_threshold`: Zahl in `[0..1]`
  - `type_binding_margin`: Zahl in `[0..1]`
  - `binding_source`: `inferred | user_selected | rule_locked`

Sortierung & Stabilität (normativ):
- `candidate_artifact_types[]` **MUST** deterministisch sortiert werden: primär nach `score` absteigend, sekundär nach `type` lexikografisch aufsteigend.
- Scores **MUST** in `[0..1]` liegen.
- Wenn ein System intern andere Skalen nutzt, **MUST** es vor Persistenz/Response auf `[0..1]` normalisieren.

Konfigurationsregel (normativ):
- Der effektive Schwellenwert `type_binding_threshold` wird wie folgt bestimmt:
  1) Domainpack-Typregel `type_resolution.threshold` (falls vorhanden)
  2) Tenant-Default `tenants.settings_json.type_binding_threshold` (falls vorhanden)
  3) System-Default `0.75`
- Der effektive Margin-Default wird analog bestimmt (`type_resolution.margin` → `tenants.settings_json.type_binding_margin` → `0.20`).

### 9.3 ID Conventions (Public vs. Internal IDs)

**Regel (normativ):** Im gesamten System werden zwei unabhängige ID-Spaces unterschieden:

| Typ | Feld (Konvention) | Format | Sichtbarkeit | Verwendung |
|-----|------------------|--------|--------------|------------|
| **Internal ID** | `*.id` | `int` (DB serial/sequence) | Intern (Backend-interne Verknüpfung, Legacy-API-Pfade) | DB-Joins, Legacy-Endpoints (z. B. `/nodes/{id}`, `/artifacts/{id}`) |
| **Public ID** | `*.public_id` | UUID v4 | Extern (API-Contracts, Frontend, Integration-Partner) | Stabile Adressierung über API-Versionen hinweg; Idempotenz-Keys |

**Beispiele (MVP-Stand):**
- `chat_interaction.id` (int) = interner DB-Primärschlüssel → Legacy-Pfad `/sessions/{session_id}/interactions/{id}/respond`
- `chat_interaction.public_id` (UUID) = öffentlicher Bezeichner → v2-Pfad, Idempotenz, Contract-Tests (ab TKT-042)
- `artifact.id` (int) = intern → `/artifacts/{id}` (MVP-Pfad)
- `node.id` (int) = intern → `/nodes/{id}`, `/graphs/{graph_id}/nodes/{node_id}`
- `tenant.id` (int) = intern; `tenant.slug` (string) = human-readable öffentlicher Bezeichner
- `user.id` (int) = intern

**Kanonische Regeln:**
1. `*.id` (int) bleibt für interne DB-Referenzen reserviert (FK, Joins). Er **DARF** in API-Responses mitgeliefert werden, aber **MUST NOT** als einzige stabile Adresse in neuen API-Contracts verwendet werden.
2. `*.public_id` (UUID v4) ist die kanonische öffentliche Adresse für alle neuen Contracts ab Phase 2. Neue Endpoints **SHOULD** UUID-basierte Adressierung unterstützen (parallel oder als Ersatz).
3. Wo beides vorhanden: Backward-Compat-Garantie gilt für `*.id`; die Migrationsrichtung ist zu `*.public_id`.
4. **Trace-IDs** (`trace_id`) sind immer UUIDs (v4), auch intern.
5. **Cursor-Tokens** (Pagination) sind opaque Strings (kein int-Offset). Clients **MUST NOT** Cursor-Struktur interpretieren.
6. **Idempotency-Keys** folgen dem Schema UUID v4 (Client-generiert). Der `Idempotency-Key`-Request-Header ist bei allen schreibenden POST-Endpoints optional akzeptiert.

**Phase-2-Commitment (TKT-042):** `POST /sessions/{session_id}/messages` liefert ab TKT-042 zusätzlich `interaction.public_id` (UUID) und `interaction.schema_version` (int, default `1`).

---

## 10) API Design (MVP)

Festlegungen (API Design):
- **Versionierung (Festlegung MVP):** kein URL-Pfad-Präfix (`/v1`) im MVP; Breaking Changes über Deprecation-Window + Feature-Flags. `/v1` wird eingerichtet, sobald erste externe Integrationen produktiv gehen.
- **Pagination (Festlegung MVP):** alle Collection-Endpoints (`GET /...` mit Listen) unterstützen `?limit=` (Default 50, Max 500) und `?cursor=` (opaque Cursor-based Pagination; keine Offset-Pagination bei großen Datasets).
- **Fehler-Kontrakt (Festlegung):** standardisiertes JSON-Error-Objekt `{ "error_code": "...", "message": "...", "details": {} }` für alle 4xx/5xx. Mindest-HTTP-Statuscodes: `400` (Validation), `401` (kein/ungültiger Token), `403` (kein Zugriff), `404` (nicht gefunden), `422` (semantischer Fehler), `429` (Rate Limit, mit `Retry-After`-Header), `503` (Upstream nicht verfügbar).
- **Idempotency (Festlegung):** alle POST-Endpoints, die kreieren oder ausführen, akzeptieren optional einen `Idempotency-Key`-Request-Header.
- **Security-Header (Festlegung MVP):** `Strict-Transport-Security`, `X-Content-Type-Options`, `X-Frame-Options`, `Content-Security-Policy` (minimal) sind auf API und Frontend gesetzt.

### 10.0 Auth (MVP Dual)
- `POST /auth/register` (email/pass) — erstellt automatisch einen `trial` Tenant + Default-Variant (und optional einen Default-Workspace + Graph für den Erststart)

Seeding-Mechanismus (Festlegung MVP, normativ): Nach Signup enthält der Default-Graph genau **einen** `generic_container`-Node als visuellen Startanker.
- Der Chat zeigt beim ersten Öffnen einen Placeholder-Hint: **„Was möchtest du heute tun?“** (einmalig, verschwindet nach erster Eingabe).
- Kein vorbefüllter Inhalts-Seed: Der Node ist leer (kein Titel, kein Body) — Nutzer befüllt ihn selbst per Chat.
- Seed-Definition liegt im aktiven Domainpack als `starter_graph.json` (statisches Template, nicht KI-generiert).
- Seed ist tenant-isoliert; er darf keine tenant-fremden Daten enthalten.
- Seeding läuft synchron während der Register-Transaktion; bei Fehlschlag rollt die gesamte Transaktion zurück.
- Nicht-Ziel MVP: kein automatisch befüllter Execution Plan beim Start.
- `POST /auth/login` (email/pass)
- `POST /auth/logout`
- `GET /auth/oidc/{provider}/start`
- `GET /auth/oidc/{provider}/callback`
- `POST /auth/refresh`

OIDC Mapping-Regel (MVP):
- Wenn E-Mail-Domain auf Tenant-Allowlist liegt: Auto-Join in definierten Tenant/Variant (OIDC) oder automatische Tenant-Zuweisung via `tenant_domains.auto_assign` (E-Mail/Passwort-Signup); Details → konzept-sharing.md §Stufe E.
- Sonst: kein Auto-Join; Nutzer muss Invite/Claim-Flow nutzen.

`POST /auth/register` Response (MVP):
- `user`
- `tenant`
- `default_variant_id`
- `default_workspace_id`
- `default_graph_id`

### 10.1 Workspace/Graph
- `POST /workspaces`
- `GET /workspaces`
- `POST /graphs`
- `GET /graphs/{graph_id}`
- `GET /views/{view_id}/graphs` (alle Graphen einer View)
- `POST /views/{view_id}/active-graph` (aktiven Fokusgraph setzen)
- `POST /graphs/{graph_id}/focus-artifact` (Fokusartefakt setzen)
- `GET /views/{view_id}/search?query=` (Graph-Navigation über Artefakt-Matches)
- `GET /views/{view_id}/registry?artifact_type=&status=&approval_status=&owner=&due_from=&due_to=&tags=&tag_mode=and|or&evidence_source=&quality_status=&updated_since=&scope=workspace|tenant&limit=&cursor=`
- `GET /search?scope=workspace|tenant&query=&workspace_id=&graph_id=`
- `POST /graphs/backfill` (nachträgliche Graph-Erzeugung aus bestehenden Inhalten, z. B. Google-Drive-Quelle; Post-MVP)
- `GET /graphs/backfill/{job_id}/status`

### 10.2 Nodes/Edges
- `POST /graphs/{graph_id}/nodes`
- `GET /nodes/{node_id}`
- `PATCH /nodes/{node_id}`
- `DELETE /nodes/{node_id}` — Soft-Delete; liefert `undo_token`
- `POST /graphs/{graph_id}/edges`
- `GET /edges/{edge_id}`
- `PATCH /edges/{edge_id}`
- `DELETE /edges/{edge_id}` — Soft-Delete; liefert `undo_token`

### 10.3 Graph View (Zoom Slice)
- `GET /graphs/{graph_id}/view?zoom={level}&focus_node_id={id}`
  - serverseitig berechnete Sicht (Slice) + Vorschläge optional

### 10.4 Chat (wichtigster Endpoint)
- `POST /sessions`
- `POST /sessions/{session_id}/messages`

**Response-Kontrakt (Pflicht):**
- `assistant_message`
- `graph_patch.confirmed` (blau)
- `graph_patch.proposed` (grau)
- `trace_id`

Ergänzung (normativ): Typauflösung (Type Resolution) ist ein Standardfall bei Unsicherheit.
- Wenn ein Fokus-Artefakt nicht mit ausreichender Sicherheit gebunden werden kann (`type_binding_confidence < type_binding_threshold`), **MUST** die Response zusätzlich eine Typauflösungs-Interaktion enthalten (siehe §10.4.3) und **MUST** den aktuellen Typbindungsstand im `graph_patch` liefern (siehe §11.2).
- Default-Schwellenwerte (wenn nicht konfiguriert): `type_binding_threshold = 0.75`, `type_binding_margin = 0.20`.
- Bindung `bound` durch Inferenz ist nur zulässig, wenn **beide** Bedingungen erfüllt sind: `type_binding_confidence >= threshold` **UND** `type_binding_margin >= 0.20`.

Ergänzung (Festlegung): Traceability zwischen Interpretation und Patch.
- `graph_patch.operational_model_id` (Referenz auf **konkreten Snapshot**: `operational_models.id` einer bestimmten Revision)
- `graph_patch.executed_steps` (optional, aber empfohlen): Status & Evidence zu ausgeführten Plan-Schritten

Zusätzlich (für Auto-confirm + Undo):
- `undo.undo_token`

### 10.4.3 Interactive Prompts (MVP-light)

Festlegung: Der Chat-Endpoint kann statt reinem Fließtext auch interaktive Auswahlkarten ausgeben.

Erweiterter Message-Contract (`assistant_message` optional ergänzend):
- `interaction.type`: `interactive_prompt`
- `interaction.purpose`: `type_resolution_prompt | clarification_prompt | other` (optional; für Typauflösung **MUST** `type_resolution_prompt` genutzt werden)
- `interaction.id`: stabile Prompt-ID (UUID)
- `interaction.prompt_text`: Frage/Aufforderung
- `interaction.selection_mode`: `single|multi`
- `interaction.allow_freeform`: `true|false`
- `interaction.options[]`: `{ id, label, description?, action_id, payload? }`
- `interaction.state`: `open|answered|expired|cancelled`
- `interaction.expires_at`: ISO-Timestamp (optional)

Typauflösung (normativ):
- Wenn `interaction.purpose = type_resolution_prompt`, **MUST** `interaction.options[]` eine Option `skip/unsure` enthalten (Label z. B. „Unsure / skip for now“).
- Ziel der Typauflösung ist die deterministische Reduktion der Kandidatenmenge (Information Gain), nicht freie Diskussion.
- Die Regel „maximal eine offene Interaktion pro Session“ bleibt unverändert und gilt auch für Typauflösung (siehe §11.0).
- Nach jeder Antwort (`/respond`) **MUST** das System die Kandidatenmenge neu berechnen und den Typbindungsstand aktualisieren.
- Wenn nach der Aktualisierung weiterhin `type_binding_confidence < type_binding_threshold` gilt und der Nutzer nicht `skip/unsure` gewählt hat, **MUST** das System eine weitere Typauflösungsinteraktion ausgeben (mit neuer Frage, die erneut Information Gain maximiert). Dabei darf zu jedem Zeitpunkt nur eine Interaktion offen sein.
- Wenn der Nutzer explizit einen konkreten Typ auswählt (Option, die einen einzelnen Typ bindet), **MUST** `binding_source = user_selected` gesetzt werden; Bindung ist dann zulässig auch wenn Schwellenwerte nicht erreicht sind, sofern keine mandatory Compliance-Regel verletzt wird.

Antwort-Endpoints:
- `POST /sessions/{session_id}/interactions/{interaction_id}/respond`
  - body: `{ selected_option_ids: string[], freeform_text?: string, idempotency_key: string }`
  - response: `{ status, trace_id, applied_actions[] }`
- `POST /sessions/{session_id}/interactions/{interaction_id}/cancel`

Policy-/Security-Regeln:
- Optionen können rollenbasiert gefiltert werden (Capabilities).
- Jede Antwort erzeugt ein auditierbares Event mit `trace_id`.
- Abgelaufene oder bereits beantwortete Interaktionen liefern `409`.

### 10.4.1 Operational Model & Step Control (MVP)
- `GET /operational-models/{operational_model_id}` (liest `content_json` + Metadaten)
- `GET /traces/{trace_id}/operational-model` (praktisch für Trace-Drilldown)
- `POST /operational-models/{operational_model_id}/steps/{step_id}/run` (führt Step idempotent aus)
- `POST /operational-models/{operational_model_id}/steps/{step_id}/skip` (markiert Step als übersprungen, mit Begründung)

### 10.4.2 Artifacts CRUD
- `POST /graphs/{graph_id}/artifacts`
- `GET /artifacts/{artifact_id}`
- `PATCH /artifacts/{artifact_id}`
- `PATCH /artifacts/{artifact_id}/context`
- `DELETE /artifacts/{artifact_id}` — Soft-Delete; liefert `undo_token`
- `GET /artifacts/{artifact_id}/versions`
- `POST /artifacts/{artifact_id}/versions/{version_id}/restore`
- `POST /artifacts/{artifact_id}/export?format=markdown|pdf|json|confluence` — erzeugt Export-Job; Response: `{ job_id, download_url, expires_at }`
- `GET /artifacts/{artifact_id}/export/{job_id}` — Status + Download-Link
- `POST /artifacts/{artifact_id}/feedback`
- `POST /artifacts/{artifact_id}/rating`
- `POST /artifacts/{artifact_id}/approve`
- `GET /artifacts/{artifact_id}/approval-status`

Context-Contract (Festlegung, Sprint 2.5b):
- `GET /artifacts/{artifact_id}` liefert den aktuellen Context-Draft als `context_md`.
- Context-Schreibpfad ist dediziert (`PATCH /artifacts/{artifact_id}/context`), inklusive Lock-/Capability-Checks.
- Lock-Verhalten ist advisory (LWW): bei stale/fremdem Lock wird gespeichert, aber mit `merge_warning` signalisiert.
- Beim `approve` wird der aktuelle Context eingefroren und als explizites Snapshot-Event in `trace_events` protokolliert.

### 10.5 Undo/Redo (MVP minimal)
- `POST /traces/{trace_id}/undo` (body: `undo_token`) → rollt Patch zurück
- Optional: `POST /traces/{trace_id}/redo`

Context-Undo/Redo (Festlegung):
- Context-Änderungen und Context-Freeze-Snapshots sind undo-/redo-fähig über `update_artifact_fields`.

Undo-Storage-Regel (MVP):
- System hält die letzten 20 undo-fähigen Patches pro Workspace vor (ring buffer).

### 10.6 Tenant Admin (Managed SaaS, MVP-light)
- `POST /tenants` (internal/admin)
- `POST /tenants/{tenant_id}/variants`
- `PATCH /tenants/{tenant_id}` (activate/deactivate, quotas)
- `PATCH /tenants/{tenant_id}/variants/{variant_id}/domainpack` (`tenant_admin`)
- `POST /tenants/{tenant_id}/allowed-domains` (`tenant_admin`)
- `DELETE /tenants/{tenant_id}/allowed-domains/{domain}` (`tenant_admin`)
- `POST /tenants/{tenant_id}/admin/export` (`tenant_admin`; Legal Export Job)
- `GET /tenants/{tenant_id}/admin/export/{job_id}` (`tenant_admin`; Status + Download)
- `POST /workspaces/{workspace_id}/admin/export` (`tenant_admin`; Workspace-Legal-Export)
- `GET /workspaces/{workspace_id}/admin/export/{job_id}` (`tenant_admin`; Status + Download)

Export-Kontrakt (Festlegung):
- `POST .../export` akzeptiert optional `from_date` und `to_date` (ISO-Datum) für E-Discovery-Filter.
- Job-Status: `pending | running | done | failed`.
- `done` liefert signierte `download_url` + `expires_at`; Fehlerdetails in `failed` sind redacted.

### 10.7 Expert Governance (MVP)
- `POST /users/{user_id}/personal-expert` (anlegen/initialisieren)
- `PATCH /users/{user_id}/personal-expert` (Abläufe/Regeln/Präferenzen aktualisieren)
- `GET /users/{user_id}/personal-expert/profile` (strukturiertes Profil lesen)
- `PATCH /users/{user_id}/personal-expert/profile` (strukturiertes Profil als Markdown aktualisieren)
  - Zugriff (Festlegung, MVP): Profil ist privat pro `(User × Tenant)`; nur der User selbst kann lesen/ändern.
- `POST /variants/{variant_id}/experts` (`tenant_admin`, `member`)  
- `PATCH /variants/{variant_id}/experts/{expert_id}` (`tenant_admin`, `member`)
- `POST /variants/{variant_id}/experts/{expert_id}/publish` (teilt Expert-Wissen mit Scope)
- `PATCH /variants/{variant_id}/experts/{expert_id}/scope` (Scope ändern)
- `POST /users/{user_id}/personal-expert/subscriptions` (fremden/zentralen Expert abonnieren)
- `POST /artifacts/{artifact_type}/experts/match` (liefert passende Experts + Ranking)
- `GET /experts/{expert_id}/scores?artifact_type=` (Qualität/Performance je Artefakt-Typ)

MVP-Notiz „Digitale Expert:innen finden" (UC3):
- Quelle im MVP: bestehende Tenant-Users.
- Matching/Rangfolge im MVP: ausschließlich über explizite Profil-Tags/Skills (keine Ableitung aus Chat/Artefakten; keine externen Quellen).

UC3 API-Endpunkte (MVP):
- `PATCH /users/{user_id}/profile` (eigene Profil-Tags/Skills aktualisieren; privat pro `User × Tenant`)
- `GET /tenants/{tenant_id}/users/search?tags=` (Tenant-Users nach Profil-Tags suchen; Ergebnis: Name + gematchte Tags + optionaler Profil-Snippet; kein voller Profil-Inhalt) *(vgl. `docs/core-usecases.md` UC3)*

### 10.8 Expert Catalog & Billing (MVP)
- `GET /experts/catalog` (inkl. MCP-Experts, sichtbar)
- `POST /tenants/{tenant_id}/experts/{expert_id}/enable` (`tenant_admin`)
- `POST /tenants/{tenant_id}/experts/{expert_id}/disable` (`tenant_admin`)
- `GET /tenants/{tenant_id}/credits/balance`
- `GET /tenants/{tenant_id}/credits/usage` (nach Zeitraum, Expert, User)

### 10.9 Invites (Enterprise)
- `POST /tenants/{tenant_id}/invites` (admin)
- `POST /invites/{token}/accept`

### 10.10 Knowledge Ingestion (MVP)
- `POST /knowledge/uploads` (Datei-Upload: pdf/docx/md/txt)
- `GET /knowledge/sources`
- `POST /knowledge/sources/google-drive/connect` (OAuth Start/Callback serverseitig)
- `POST /knowledge/sources/{source_id}/folders` (Whitelist ausgewählter Ordner)
- `POST /knowledge/sources/{source_id}/sync` (read-only Pull, manuell ausgelöst)
- `GET /knowledge/sources/{source_id}/status`
- `POST /knowledge/sources/{source_id}/graph-backfill` (Post-MVP: AI clustert Inhalte und erzeugt pro Cluster einen Graph)
- Nächste Connector-Prioritäten (nach Google Drive): `gmail`, `google_sheets`, `google_slides` (**inkl. Schreibzugriffe**).
- Schreibzugriff-Guardrails (Festlegung): write-Aktionen laufen mit Scope-/Rollenprüfung und werden auditierbar protokolliert.
- Ausführungsmodus Writes (Festlegung C): pro Integration konfigurierbar (`direct` oder `confirm_before_execute`).
- Default-Policy Writes (Festlegung):
  - `gmail` → `confirm_before_execute`
  - `google_sheets` → `direct`
  - `google_slides` → `confirm_before_execute`
- Write-Sicherheitsregeln (Festlegung MVP):
  - Jede Write-Aktion benötigt `idempotency_key` und wird über `request_hash` dedupliziert.
  - Ausführung nur mit minimalen OAuth-Scopes (least privilege) je Integration.
  - Vor Ausführung wird Zielressource auf Tenant-/Variant-Zuordnung geprüft.
  - Prompts/Tool-Inputs durchlaufen Policy-Filter (PII/Secret-Redaction, Prompt-Injection-Checks).
  - Kritische Aktionen (`send`, `share`, `delete`) sind immer `confirm_before_execute`, unabhängig von Integrations-Default.
  - Write-Antworten werden redigiert gespeichert (`payload_redacted_json`), nie als ungefiltertes Rohpayload.

#### 10.10.1 Glossary (MVP)
Festlegung: Glossary ist strukturierter Domain-Kontext und beeinflusst PromptAssembler, Search Ranking und Entity Linking.
- `GET /glossary`
- `POST /glossary`
- `PATCH /glossary/{term_id}`
- `DELETE /glossary/{term_id}` — Soft-Delete

#### 10.10.2 Guidelines (MVP)
Festlegung: Guidelines sind normative Quellen und können in Quality-Checks referenziert werden.
- `POST /guidelines/ingest` (Upload/Connector-Referenz; erzeugt `process_guidelines`)
- `GET /guidelines`

#### 10.10.3 Deep Research & Research Datasets (MVP)
Festlegung: Research läuft als Job im `jobs` Channel (Queue/Retry/DLQ), ist credit-kostenpflichtig und vollständig tracebar.
- `POST /research/runs` (start on-demand deep research; body: scope/topic/policy refs) → `run_id` + `trace_id`
- `GET /research/runs/{run_id}` (status, progress, sources used, cost)
- `POST /research/runs/{run_id}/cancel` → `status = cancelled`; laufende Job-Steps werden abgebrochen
- `POST /research/runs/{run_id}/apply` (persist outputs into graph/artifacts; returns `graph_patch` + `operational_model_id`)
- `GET /datasets/{dataset_id}` (liest Dataset als Artefakt/Presentation; `dataset_id` kann `artifact_id` sein)
- `POST /datasets/{dataset_id}/approve` (setzt `approval_status`)
- `POST /datasets/{dataset_id}/refresh` (Phase 2, normativ): re-run with same scope; erzeugt neue Dataset-Version; liefert neuen `artifact_id` + `trace_id`; Undo-fähig.

### 10.11 Knowledge Items & Learning (MVP)
- `POST /knowledge/items/from-feedback` (Knowledge-Items aus Feedback/Bewertung erzeugen)
- `GET /knowledge/items?expert_id=&artifact_type=&user_id=&tenant_id=` (filterbar nach Zuordnung)
- `PATCH /knowledge/items/{item_id}` (reaktivieren / Grund aktualisieren)
- `DELETE /knowledge/items/{item_id}` — Soft-Deactivate (setzt `deactivated_at`)

### 10.12 Views, Traces & Budget (MVP)
- `GET /views/{view_id}`
- `POST /views`
- `PATCH /views/{view_id}`
- `POST /views/{view_id}/graphs`
- `DELETE /views/{view_id}/graphs/{graph_id}`
- `GET /traces/{trace_id}`
- `GET /workspaces/{workspace_id}/traces?limit=`
- `GET /tenants/{tenant_id}/budgets`
- `PATCH /tenants/{tenant_id}/budgets/{scope_type}/{scope_id}`
- `POST /integrations/{provider}/writes/preview`
- `POST /integrations/{provider}/writes/execute`
- `GET /integrations/{provider}/writes/{execution_id}`

---

## 11) AI-Orchestrierung (deterministisch)
### 11.0 Interpretation Layer (Wish-getriebene Operationalisierung)

Erweiterung (Festlegung): Zwischen natürlicher Chat-Eingabe und AI-Orchestrierung liegt eine **Interpretations- und Operationalisierungsschicht**, die Wunsch-getriebene Wissensarbeit unterstützt.

Ziel der Erweiterung:
- Wünsche interpretieren
- Ziele operationalisieren
- Reifegrad entwickeln
- Entscheidungsfähigkeit ermöglichen
- Produktivität erhöhen
- organisationsweites Lernen ermöglichen

Die bestehende Architektur bleibt gültig:
- Graph + Artefakte
- Experts & Knowledge Engine
- Domainpacks
- AI Orchestration
- Trace & Undo
- Multi-Tenant Architektur

Pipeline (Festlegung):
```
Wish / Description (User)
      ↓
Interpretation Layer
      ↓
Operational Model
      ↓
Artifact & Expert Orchestration
      ↓
GraphPatch (confirmed/proposed) + Trace/Undo
```

Interaktive Klärungslogik (Festlegung, MVP-light):
- Wenn `interpretation_confidence` unter Tenant-Schwelle liegt oder mehrere plausible Pfade vorliegen, erzeugt der Interpretation Layer ein `interactive_prompt` statt einer direkten Patch-Ausführung.
- Prioritätsregel: maximal eine offene Interaktion pro Session; neue Interaktionen superseden offene Karten kontrolliert (`state=cancelled`, Grund protokolliert).
- Antwortwirkung: Auswahlantworten werden in den Operational-Model-Kontext übernommen und als deterministische Inputs für den nächsten Planner/Extractor-Lauf verwendet.

Ergänzung (normativ): Typauflösung ist Teil dieser interaktiven Klärungslogik.
- Wenn `type_binding_confidence < type_binding_threshold`, **MUST** der Interpretation Layer (über die Type Resolution Engine) ein `interactive_prompt` mit `interaction.purpose = type_resolution_prompt` erzeugen.
- Nutzer **MAY** `skip/unsure` wählen; dann **MUST** Late Binding beibehalten werden und das System **MUST** auf disambiguating children wechseln (siehe §12.2/§12.4).

Prinzip (Festlegung): Der primäre Einstiegspunkt ist der **Wunsch** des Nutzers (Zielabsicht), nicht die bereits sauber formulierte Aufgabe.

Beispiele:
- „Ich möchte prüfen, ob diese Idee Potenzial hat.“
- „Ich möchte unsere IT-Landschaft vereinfachen.“
- „Ich möchte Skill-Gaps im Team schließen.“

#### 11.0.1 Komponenten im Interpretation Layer

- **Wish Interpreter**
  - Extrahiert aus natürlicher Sprache: Zielrichtung, Entscheidungsbedarf, Veränderungsabsicht, Scope & Kontext.
  - Output (minimal): `goal_model`, `intent`, `decision_required`, `interpretation_confidence`.

- **Intent Classifier (als Teil des Interpretation Layers)**
  - Festlegung: Es gibt **eine** Intent-Quelle im Operational Model; keine konkurrierenden Wahrheiten.
  - Rolle: entweder (a) klassifiziert direkt im Interpretation Layer oder (b) liefert nur Signale/Rohlabels an den Wish Interpreter.
  - Output (im Operational Model): `intent: { label, confidence, rationale_ref }`

- **Context Synthesizer**
  - Inputs: Graph & Artefakte, Historie & Nutzungssignale, Domainpack, Knowledge Items.
  - Output: Kontextverständnis, Relevanzgewichtung, Einschränkungen (Constraints/Policies).

- **Type Resolution Engine (normativ; skaliert auf Hunderte Artefakt-Typen pro Domainpack)**
  - Aufgabe: Verwaltet pro Artefakt eine Kandidatenmenge statt „genau einen Typ“.
  - Output (Minimum): `artifact_type_binding_status`, `candidate_artifact_types[]`, `type_binding_confidence`, `type_binding_threshold`, `type_binding_margin`, `binding_source`.
  - Determinismus: Bei identischen Inputs (Graph-Slice, Artefaktinhalt, Domainpack-Version, Interaktionsantworten) **MUST** die Engine identische Kandidatenreihenfolge und Scores liefern (Tie-Breaker: `type` lexikografisch).
  - Hard Constraints: Mandatory Compliance-Constraints **MAY** Typen ausschließen oder binden; Bindung durch Compliance **MUST** `binding_source = rule_locked` setzen.
  - Update-Trigger (normativ): Änderungen an (a) Artefaktinhalt, (b) Interaktionsantworten, (c) Child-Artefakten, (d) relevanten Graph-Signalen **MUST** eine deterministische Re-Scoring-Runde auslösen.
  - Constraint Propagation (normativ): Wenn ein `disambiguating_child` erstellt/aktualisiert/gebunden wird, **MUST** die Engine die Kandidaten des Elternartefakts deterministisch aktualisieren (Boosts/Penalties/Exclusions) und ggf. `bound` setzen, sobald Schwellenwerte erfüllt sind.

- **Goal Model Builder**
  - Erzeugt ein strukturiertes Zielmodell (Zielzustand, nicht Prozess).
  - Beispiel:
    - `objective: evaluate_opportunity`
    - `uncertainty: high`
    - `impact_scope: business_unit`

- **Readiness Model Engine**
  - Bestimmt, welche Reife-/Qualitätsdimensionen relevant sind.
  - Readiness-Modelle sind pro Domainpack konfigurierbar.
  - Beispiele:
    - Innovation: `desirability`, `feasibility`, `viability`
    - IT Landscape: `complexity`, `dependencies`, `risk_exposure`, `cost_impact`
    - HR: `capability`, `capacity`, `alignment`, `impact`

Readiness für Invention (Festlegung, minimal/generisch):
- `options_count >= 3` (oder `>= 2` strukturell klar unterschiedliche Optionen)
- `tradeoffs_documented = true`
- `selection_criteria_defined = true`

- **Artifact Requirement Resolver**
- **Artifact Selection Rule Resolver**
  - Leitet ab: notwendige Artefakte, optionale Artefakte, fehlende Perspektiven (Artifact Selection Rules).
  - Basis: Goal Model + Readiness Model + Domainpack Ontologie + Knowledge Items.

- **Artifact Quality Requirement Resolver / Evaluator**
  - Festlegung: Qualitätsanforderungen sind **separat** von Selection Rules.
  - Inputs: `artifact_quality_requirements/` (Domainpack) + Knowledge Items (als Soft-Rules mit Confidence).
  - Output (minimal): `quality_status`, `missing_requirements` pro Artefakt (für UI-Hinweise + Planner-Checks).

- **Path Pattern Resolver**
  - Erkennt typische Wegmuster (Orientierung, keine starren Workflows).
  - Beispiel: `understand_current_state`, `explore_options`, `evaluate_tradeoffs`, `prepare_decision`.

- **Execution Planner**
  - Leitet ab: sinnvolle nächste Schritte, Reihenfolge-Vorschläge, Expert-Zuordnung.
  - Output: `execution_plan` (Next-Actions, Inputs/Outputs, Checks, Delegations).

#### 11.0.2 Operational Model (Contract)

Festlegung: Das Interpretation Layer liefert ein **Operational Model** als strukturierten Zwischenstand, der deterministisch (versionierbar/tracebar) ist und vom Orchestrator konsumiert wird.

Minimaler Shape (Beispiel, nicht final):
```json
{
  "lifecycle": {
    "revision": 1,
    "status": "draft|active|superseded",
    "supersedes_ref": "ref:operational_model:<id>"
  },
  "wish": "...",
  "goal_model": {"objective": "...", "uncertainty": "...", "impact_scope": "..."},
  "intent": {"label": "explore|analyze|decide|execute", "confidence": 0.0, "rationale_ref": "ref:trace_event:<id>"},
  "decision_required": true,
  "readiness_model": {"dimensions": ["..."], "target_level": "..."},
  "readiness_gaps": [{"dimension": "...", "gap": "..."}],
  "artifact_selection_rules": {
    "required": ["strategy_outline", "decision_doc"],
    "optional": ["risk_register"],
    "missing_perspectives": ["security", "finance"]
  },
  "path_patterns": ["understand_current_state", "evaluate_tradeoffs"],
  "execution_plan": {
    "version": 1,
    "plan_revision": 0,
    "plan_source": "domainpack|llm|fallback",
    "next_steps": [
      {
        "step_id": "step_01",
        "kind": "generate_artifact|ask_user|retrieve|compare|validate|ensure_input",
        "step": "...",
        "inputs": {
          "refs": ["ref:node:<id>", "ref:artifact:<id>", "ref:knowledge_item:<id>", "ref:user_input"],
          "artifact_ids": [1],
          "chunk_refs": ["SRC:123"]
        },
        "outputs": {"expected_artifacts": ["..."], "expected_nodes": ["..."]},
        "checks": ["..."],
        "idempotency_key": "optional",
        "blocking": true,
        "status": "planned|running|done|blocked|skipped|failed",
        "blocked_reason": "optional",
        "evidence": [{"ref": "ref:trace_event:<id>", "note": "optional"}]
      }
    ]
  },
  "interpretation_confidence": 0.0
}
```

Normative Definitionen (MVP):
- `operational_model_id` ist die ID (`operational_models.id`) eines **konkreten Snapshots** (eine Revision). Jede neue Interpretation erzeugt einen neuen Snapshot.
- `revision` ist eine monotone Nummer zur Sortierung/Anzeige (Scope: `workspace_id` + `graph_id` oder `chat_session_id`).
- `active_operational_model_id` zeigt auf den aktuell wirksamen Snapshot; `active_operational_model_revision` muss zur referenzierten Revision passen (Redundanz zur Konsistenzprüfung / Konfliktvermeidung).
- `supersedes_operational_model_id` (DB) bzw. `supersedes_ref` (Contract) referenzieren den direkten Vorgänger-Snapshot.

Enums (MVP, normativ):
- Operational Model Lifecycle: `draft | active | superseded`
- Execution-Plan Step Status: `planned | running | done | blocked | skipped | failed`
- GraphPatch `executed_steps[].status`: `done | blocked | skipped`
- Artefakt-Qualität (`artifacts.properties_json.quality_status`): `unknown | partial | min_viable | meets`

Execution-Plan Runtime-Konsistenz (MVP, normativ):
- Wenn `execution_plan` vorhanden ist, muss jede ausgeführte Aktion einem `step_id` zugeordnet werden.
- Ist keine Zuordnung möglich, muss ein TraceEvent `unplanned_action` geschrieben werden (mit `reason`).
- Retry wiederholt denselben `step_id` mit unveränderter Payload; Planänderung erfolgt nur über Replan (`plan_revision` hochzählen).

Evidence (MVP, normativ):
- Evidence ist ein Array von Objekten mit Mindestshape `{ "ref": "ref:<kind>:<id>", "note": "optional" }`.
- Für zitierfähige Quellen (Research/Normative Sources) dürfen Evidence-Objekte zusätzlich enthalten: `quote_snippet` (kurz) und `retrieved_at`.
- `done` erfordert mindestens eins von: erzeugtes Artefakt/Node/Edge **oder** Evidence-Eintrag.
- `blocked` erfordert `blocked_reason` und (optional) Evidence.

Ref-Standard (Festlegung, MVP):
- Alle Referenzen sind Strings im Format `ref:<kind>:<id>`.
- Erlaubte `kind` (MVP):
  - Basis: `node`, `edge`, `artifact`, `knowledge_item`, `trace_event`, `operational_model`, `user_input`
  - Knowledge Intake: `source`, `guideline`, `glossary_term`
  - Research: `research_run`, `dataset`
- Semantik (Festlegung):
  - `ref:source:<id>` referenziert ein einzelnes, ingestiertes Dokument (`knowledge_docs.id`).
  - `ref:guideline:<id>` referenziert eine normative Guideline (`process_guidelines.id`).
  - `ref:glossary_term:<id>` referenziert einen Glossary-Term (`glossary_terms.id`).
  - `ref:research_run:<id>` referenziert einen Research-Run (`research_runs.id`).
  - `ref:dataset:<id>` referenziert das Dataset-Artefakt (`artifacts.id` mit `artifact_type = research_dataset`).
- Server validiert das Format und verwirft/normalisiert ungültige Refs.

Lifecycle & Revisioning (Festlegung, MVP):
- Siehe „Normative Definitionen (MVP)“ oben.
- DB-Operationalisierung (Minimum): `operational_models.revision/status/supersedes_operational_model_id` + aktive Zeiger auf `graphs` und `chat_sessions`.

Execution Operating Loop (Festlegung, MVP):
- Siehe „Normative Definitionen (MVP)“ oben.

Begriffs-Trennung (Festlegung):
- **Artifact Selection Rules**: Welche Artefakte werden für dieses Ziel benötigt? (goal/readiness → required/optional)
- **Artifact Quality Requirements**: Wann ist ein Artefakt „gut genug“? (artefakt-typ → required fields/sections/checks)

#### 11.0.3 Adaptive Spiegelung (Verifikation & Vertrauen)

Festlegung: Das System spiegelt sein Verständnis an wichtigen Punkten, um Fehlinterpretationen früh zu vermeiden.
- Spiegeln bei Startinterpretation
- Spiegeln bei kritischen Übergängen (z. B. Exploration → Entscheidung)
- Spiegeln bei Kontextergänzungen
- Spiegeln bei großen Richtungsänderungen

Spiegelung als Validierungsschritt (Ergänzung, normativ):
- Vor artefakterzeugenden Writes **MUST** das System kurz spiegeln:
  1) Ziel,
  2) relevanten Kontext,
  3) Fokus/Erfolgskriterium.
- Ohne Spiegelung **MAY** ein Write nur erfolgen, wenn der Nutzer explizit bestätigt hat **oder** der Wunsch strukturell eindeutig ist.

Beispiel:
„Du möchtest aus der Idee eine bewertbare Opportunity entwickeln.“

#### 11.0.4 Adaptive Sichtbarkeit

Festlegung: Wie viel Interpretation sichtbar ist, hängt ab von:
- Unsicherheit/Mehrdeutigkeit
- Auswirkungen (Risk/Cost/Write-Actions)
- Nutzererfahrung/Arbeitsmodus

Default: minimal bei hoher Sicherheit; detaillierter bei Unsicherheit.

Operationalisierung (Festlegung): Adaptive Sichtbarkeit wird über eine Policy steuerbar und testbar.
- `interpretation_visibility_policy` (Tenant-Default, pro User überschreibbar)
  - `min_confidence_for_silent_run`
  - `show_reflection_on_start: always|uncertain|never`
  - `show_reflection_on_big_shift: true|false`
  - `risk_threshold_for_verbose_trace`

Unsicherheitsregel (Ergänzung, normativ):
- Wenn mehrere plausible Interpretationen bestehen, **MUST** das System entweder eine Rückfrage stellen oder die Unsicherheit explizit benennen.
- „Silent guessing" ist untersagt.

#### 11.0.5 Fehlinterpretationen & Selbstkorrektur

Festlegung: Nutzerkorrekturen führen zu automatischer Anpassung von Interpretation, Struktur und Kontextgewichtung; Lernsignale werden gespeichert.

Readiness-Gate vor Artefakterzeugung (Ergänzung, normativ):
- Artefakterzeugung ist nur zulässig, wenn
  - Ziel ausreichend klar,
  - kein kritischer Slot offen,
  - Kontext für eine erste Version ausreichend ist.
- Andernfalls: Rückfrage statt Artefakterzeugung.
- Readiness-Override aus §3 bleibt möglich, muss aber explizit als Override protokolliert und dem Nutzer transparent gemacht werden.

Erstversionsregel (Klarstellung):
- Neue Artefakte gelten initial als „erste Version zur Weiterentwicklung" und nicht als Finalzustand.
- Systemkommunikation **SHOULD** dies direkt nach Erstellung sichtbar machen.

#### 11.0.8 Qualitätsdurchsetzung v1 (neu)

Ziel: Qualität wird als Systemmechanismus und nicht nur als Promptqualität umgesetzt.

Post-Generation-Qualitätsprüfung (normativ):
- Nach jeder Artefakterzeugung wird ein regelbasierter Qualitätscheck ausgeführt.
- Mindestprüfung umfasst:
  - Vollständigkeit (Ziel, Kontext, nächste Schritte/Struktur)
  - Entscheidungsfähigkeit (Optionen, Kriterien oder klare Empfehlung)
- Bei Nichterfüllung erzeugt das System einen gezielten Verbesserungsvorschlag.

Artefakt-Typ-Regeln (Startset, normativ):
- `strategy_outline` **MUST** mindestens enthalten: Zieldefinition, Kontext, Haupthebel, nächste Schritte.
- `decision_doc` **MUST** mindestens enthalten: Entscheidungsfrage, Optionen, Bewertungskriterien, Empfehlung.

Progressive Refinement Pipeline (normativ):
- Qualitätssteigerung erfolgt stufenweise:
  1) Struktur,
  2) Fokus-Schärfung,
  3) Kontext-Anreicherung,
  4) Entscheidungsoptionen,
  5) Entscheidungsreife.

Kontextpriorisierung & Logging (normativ):
- PromptAssembler **MUST** relevante Kontextquellen priorisieren, irrelevante verwerfen und Priorisierungsentscheidungen tracebar machen.

#### 11.0.9 UX-Transparenzregeln für Qualität (neu)

Bei relevanten Writes **SHOULD** das System kurze, standardisierte Transparenzhinweise liefern:
- „Berücksichtigt: …" (welcher Kontext aktiv war)
- „Unsicherheit: …" (falls Ambiguität vorliegt)
- „Erste Version erstellt …" (Refinement-Einladung)

Natürliche Korrektur-Trigger (normativ):
- Eingaben wie „passt nicht", „zu generisch", „mehr Fokus auf …" **MUST** als Refinement-Signal priorisiert behandelt werden.

#### 11.0.10 Risiken & Safeguards (Qualitätsfokus, neu)

Risiko: Artefakte gehen am Bedarf vorbei.

Verbindliche Gegenmaßnahmen:
- Spiegelung vor artefakterzeugenden Writes,
- Readiness-Gate mit transparenter Rückfrage,
- explizite Unsicherheitskommunikation,
- regelbasierte Qualitätschecks nach Generierung,
- iterative Verfeinerung statt „final beim ersten Wurf".

#### 11.0.6 Produktivitätsfokus (5 Kernaktivitäten)

Die Workbench reduziert Zeit und kognitive Last in:
1) Recherche (Kontextintegration & Relevanzfilter)
2) Strukturierung (live Struktur & Zusammenhänge)
3) Invention (strukturierte Erweiterung des Lösungsraums)
4) Vergleich (Gegenüberstellung & Trade-offs)
5) Auswahl (Entscheidungsreife & Transparenz)

#### 11.0.7 Systemrolle (adaptiv & situativ)

Festlegung: Das System passt seine Rolle an Phase und Unsicherheit an:
- Explorationsphase: inspirierend & strukturierend
- Analysephase: präzisierend & analytisch
- Entscheidungsphase: neutral & transparent
- Umsetzungsphase: pragmatisch & handlungsorientiert

### 11.1 Komponenten
- **StructureExtractor**
  - Output: strikt Schema-konformes JSON (`GraphPatch`)
  - Regel: Bei Unsicherheit → eher als `proposed` markieren oder mit niedriger `confidence` ausgeben (Undo ist immer verfügbar).

- **ArtifactQualityChecker (neu, normativ ab Sprint 2.6)**
  - Führt regelbasierte Qualitätsprüfungen je Artefakt-Typ aus.
  - Schreibt Ergebnisse in `quality_status`/`quality_state`/`quality_flags` und erzeugt bei Bedarf Refinement-Hinweise.
  - Liefert prüfbare Gründe (`missing_requirements`) statt pauschaler Qualitätssignale.

- **ArtifactExpert (Terminologie-Festlegung)**
  - Experten sind spezialisierte Fähigkeiten, die bestimmte Artefakt-Typen erzeugen/aktualisieren.
  - Trigger: direkte Nutzeraufforderung **oder** AI-Vorschlag.
  - Quellen für Generierung:
    - Ergebnisse aus Chat-Interaktionen
    - Experten/Agents
    - Workflows
  - Ergebnis: erzeugt/aktualisiert Artefakt + Beziehungen + Darstellungsparameter.
  - Erzeugungsmodus (Festlegung C): adaptiv je Kontext — entweder ein Zielartefakt oder ein verknüpftes Artefakt-Set.
  - Bei Artefakt-Sets (Festlegung B): Nebenartefakte werden zunächst als **grau/gestrichelt** angelegt.

### 11.3 Experten-Modell für Artefakte
Jeder Expert kann genau definierte Artefakt-Typen bedienen und arbeitet in einem von drei Modi:

1) **Autonom-planend**
- Expert plant selbst die Schritte zum Zielartefakt (Plan → Ausführung → Validierung).

2) **Vordefinierter Pfad**
- Expert folgt einem festen, domänenspezifischen Ablauf (Template/Workflow) zum Artefakt.

3) **Hybrid**
- Fester Rahmen + adaptive Planung in einzelnen Schritten.

Ziel: gleiche UX, aber unterschiedliche Erzeugungsstrategien je Artefakt und Reifegrad.

Persönlicher Expert (Festlegung):
- Jeder Nutzer arbeitet primär über einen **persönlichen Expert**.
- Nutzer kann diesem Expert Abläufe/Regeln erklären und dadurch seine Artefakt-Erzeugung schrittweise verbessern.
- Der persönliche Expert kann auf geteilte „fremde“ oder zentrale Experts zugreifen und deren Fähigkeiten nutzen.
- Der persönliche Expert agiert als Orchestrator und kann bei besserem Fach-Fit an andere Experts delegieren.
- Der persönliche Expert passt sich dynamisch an **Nutzerverhalten, Präferenzen und aktuellen Kontext** an.
- Verhaltensregel (Festlegung): Der persönliche Expert kennt die Gewohnheiten des Nutzers je Situation und handelt entsprechend (z. B. konservativ validieren vs. schnell ausführen).
- Startverhalten neue Nutzer (Festlegung): Bei fehlender Historie fragt der Personal Expert unklare Punkte aktiv nach und lernt aus den Antworten.
- Adaptionsmodus (Festlegung): **vollautomatisch**, mit nachträglicher Korrekturmöglichkeit durch den Nutzer.
- Kalibrierung (Festlegung): Das System darf den Nutzer aktiv interviewen (gezielte Rückfragen), um Präferenzen und Arbeitsmodus zu schärfen.
- Interview-Timing (Festlegung): proaktiv während der Arbeit (kontextbasiert, kurz) **und** jederzeit auf ausdrückliche Nutzeranforderung.
- Interview-Interaktion (Festlegung B): kurze Inline-Frage im Chat, die einmal beantwortet oder übersprungen wird.
- Trainingsmodus (Festlegung C): hybrides Lernen — implizit aus Nutzung/Feedback **und** optional über einen expliziten Trainingsbereich („So arbeite ich / Regeln“).
- Der explizite Trainingsbereich nutzt interaktive Interviews des persönlichen Experts mit dem Nutzer und ist über `Settings` erreichbar.
- Profilansicht (Festlegung): Erlernte Gewohnheiten/Präferenzen sind in `Settings > Personal Expert` sichtbar.
- Profilbearbeitung (Festlegung): Diese Gewohnheiten/Präferenzen sind editierbar über ein strukturiertes Benutzerprofil (Markdown).

Expert-Zuordnung zu Artefakten (Festlegung):
- Die primäre Zuordnung erfolgt durch den **persönlichen Expert** (Orchestrator).
- Ablauf in 3 Schritten:
  1) **Eligibility-Filter**: Expert unterstützt den Artefakt-Typ, ist im Scope aktiv, hat Zugriff auf nötige Tools/Knowledge.
  2) **Ranking**: verbleibende Experts werden nach Qualität, Kontext-Fit, Kosten/Latenz sortiert.
  3) **Execution**: bestgerankter Expert wird genutzt; bei Fehler/Fallback wird auf nächsten Kandidaten gewechselt.

Delegationsmodi (Festlegung):
- **Single-Delegation**: Personal Expert delegiert an einen Spezialisten.
- **Multi-Delegation (parallel)**: Mehrere Experts arbeiten parallel auf Teilaspekten.
- **Sequenzielle Delegation**: Ergebnis von Expert A dient als Input für Expert B.
- Der Personal Expert aggregiert die Ergebnisse und führt sie in ein konsistentes Artefakt/Antwortformat zusammen.
- Transparenz (Festlegung): Beteiligte Experts werden im Ergebnis kurz sichtbar ausgewiesen.
- Anzeigeformat (Festlegung): kompakt als Default (z. B. „Generated with Strategy Expert + Risk Analyst"); Details via Expand ausklappbar (Name + Rolle/Beitrag + Kosten pro Expert).
- Feedback-Loop (Festlegung): Ergebnis-Feedback wird auf die beteiligten Experts zurückgespiegelt und in deren Leistungsprofil (`capability_score`) eingerechnet.
- Feedback-Zuordnung (Festlegung): so direkt wie möglich auf den verantwortlichen Expert (rollen-/beitragsbasiert); nur bei Unklarheit erfolgt eine anteilige Verteilung.
- Nutzer-Override (Festlegung): Nutzer kann Feedback explizit einem angezeigten Expert zuweisen.
- Delegationsentscheidung (Festlegung): Ob ein zweiter Expert zur Validierung hinzugezogen wird, entscheidet der Personal Expert kontext- und nutzergewohnheitsbasiert.

Reifegrad-/Leistungsmodell (Festlegung):
- Für jede Kombination `Expert × Artefakt-Typ` wird ein Performance-Profil geführt.
- Kernsignale:
  - Nutzerbewertung
  - Freigaberate (HITL)
  - Korrekturaufwand (nachträgliche Änderungen)
  - Outcome-Qualität (Feedback-basierte Knowledge-Validität)
  - Laufzeit/Kosten
- Ergebnis ist ein dynamischer `capability_score`, der das Matching-Ranking steuert.
- Scores werden tenant-spezifisch geführt; globale Experts können zusätzlich einen globalen Basisscore besitzen.

### 11.4 Pflege & Governance der Experts
Experts werden als pflegbare Pakete geführt (innerhalb von Domainpacks):
- `expert_manifest` (Name, unterstützte Artefakt-Typen, Modus, Eingaben/Ausgaben)
- `planning_policy` (autonom/fest/hybrid, Sicherheitsgrenzen, Abbruchregeln)
- `prompt_templates` und Tool-/Connector-Berechtigungen
- `acceptance_checks` (Mindestqualität, erforderliche Felder, Konsistenzregeln)

Betrieblich:
- Single-Instance je Expert (Evergreen)
- kontinuierliche Weiterentwicklung am selben Expert statt Versionszweigen
- Tenant/Variant-Zuordnung
- kontrollierte Aktivierung (z. B. Pilot/Beta)
- messbar über TTFV/Qualitätsmetriken pro Expert

Rollen & Pflege (Festlegung):
- **Zentrale Admins** pflegen globale Expert-Bibliotheken.
- **Tenant-Admins** pflegen tenant-spezifische Experts und Scopes.
- **Mitglieder** pflegen ihren persönlichen Expert und können Expert-Wissen teilen.
- **Kein formaler Freigabeprozess** im MVP; stattdessen Scope-basierte Veröffentlichung.

Sharing-Modell (Festlegung):
- Ein Expert kann Wissen/Capabilities mit Scope veröffentlichen.
- Scope-Stufen (Festlegung MVP):
  - `private` (nur Eigentümer)
  - `team` (nur zugeordnete Teams)
  - `tenant` (alle Nutzer im Tenant)
  - `global_catalog` (plattformweit auffindbar)
- Andere Nutzer greifen nicht „direkt“ auf fremde Experts zu, sondern über ihren persönlichen Expert (Subscription/Delegation).
- Nutzungsmodus (Festlegung): **Live-Referenz** auf fremde/zentral geteilte Experts (keine implizite Kopie).
- Update-Verhalten (Festlegung): Änderungen am referenzierten Expert wirken sofort auf alle Referenzen (Evergreen Single-Instance).

MCP-Integration (Festlegung):
- Das System unterstützt die Einbindung **systemfremder Experts via MCP** (Model Context Protocol).
- **MCP und Websuche sind orthogonale Konzepte (Festlegung, 04.03.2026):** Websuche ist universelle Infrastruktur (immer verfügbar, unabhängig von Expertensystem), MCP-Experts sind spezialisierte Wissensquellen. MCP-Experts können ihrerseits `search_web` als Tool nutzen.
- Persönliche Experts können MCP-Experts als externe Fähigkeiten referenzieren und zur Artefakt-Erzeugung delegieren.
- **Stand 09.03.2026:** Implementiert ist die MCP-Nutzung derzeit primär als **domainpack-gebundene Spezialisten-Delegation im Chat**. Zusätzlich existiert eine separate MCP-nahe Provider-Kette für indirekte Präsentationsgenerierung.
- **Produktlogik:** Domainpacks definieren *welche* spezialisierten externen Fähigkeiten fachlich zu einem Arbeitsraum passen; Tenant-Settings definieren *ob* und *wie* diese Fähigkeiten tatsächlich freigeschaltet sind.
- Auch bei MCP-Experts gelten Scope-, Audit- und Tenant/Variant-Regeln.
- Verfügbarkeit (Festlegung C): MCP-Experts sind im Katalog sichtbar, nutzbar aber erst nach expliziter Tenant-Aktivierung.
- **Roadmap-Zuweisung:** MCP-Expert-Runtime ist Phase-3-Feature (TKT-148, Sprint 3.3). In Phase 1/2 bleibt Delegation ein UX-Stub (`delegation_hint` in Chat-Response, kein echter externer Aufruf).

**Zielbild für die Kopplung Domainpack ↔ MCP:**
- MCP ist **kein globaler, fachneutraler Plugin-Slot**, sondern eine **domainpack-spezifische Fähigkeitsfläche**.
- Ein Domainpack beschreibt, welche externen Spezialisten, Toolgrenzen und Vertrauensniveaus für seine Domäne sinnvoll sind.
- Der Tenant entscheidet anschließend pro Expert über Aktivierung, Secrets und URL-Overrides.
- Nutzer sollten mittelfristig nicht nur implizit über Low-Confidence-Fallback mit MCP in Berührung kommen, sondern MCP als **sichtbare Prüf-, Recherche- und Review-Aktion** im Kontext des aktiven Domainpacks nutzen können.
- MCP-Antworten sollten bevorzugt als **strukturierte Evidenz** oder Review-Signale in bestehende Workbench-Flows zurückfließen, nicht nur als Freitext-Hinweis im Chat.

`experts.yaml` — Konfigurationsartefakt im Domainpack (Festlegung, Phase 3):
- Definiert die MCP-fähigen Spezialisten eines Packs; Laufzeit-Datei in `backend/domainpacks/<pack_slug>/experts.yaml`.
- Pflichtfelder pro Eintrag:
  - `slug` — maschinenlesbarer Identifier (z. B. `finance-expert`)
  - `label` — menschenlesbarer Name
  - `mcp_url` — Endpoint-URL des MCP-Servers (tenant-konfigurierbar, darf Template-Variable `{tenant_mcp_base}` enthalten)
  - `auth_type` — `bearer` | `api_key` | `none`
  - `tools_allowlist` — Liste erlaubter Tool-Namen (leer = alle erlaubt, nicht empfohlen)
  - `trust_level` — `platform` | `tenant` | `external` (steuert Audit-Intensität + Credit-Buchungslogik)
- Optionale Felder: `confidence_threshold` (Override für globalen Schwellenwert), `timeout_ms`, `fallback_hint` (menschenlesbarer Text wenn Server nicht erreichbar).
- MCP-Server werden **nicht** vom Core-Backend gehostet; sie sind externe Dienste (tenant-betrieben oder third-party).
- `experts.yaml` enthält **nur deklarative Fach- und Runtime-Metadaten**, niemals Secrets oder tenant-spezifische Betriebswerte.
- Die Datei ist damit die **Brücke zwischen Domainmodell und externer Fähigkeit**: Das Pack benennt, *wann* ein Spezialist sinnvoll ist (`intent_tags`, `description`, `confidence_threshold`) und *welche Tools* der Core überhaupt verwenden darf (`tools_allowlist`).

Delegationsfluss MCP (Festlegung, Phase 3):
1. `confidence < threshold` + passender Expert in aktivem Domainpack → `get_expert_for_intent()` gibt MCP-Endpoint zurück.
2. `MCPClient` öffnet Session: Tool-Discovery → `call_tool` → Ergebnis-Aggregation.
3. Ergebnis fließt in Chat-Response + ggf. in GraphPatch (wenn Artefakt-Erzeugung Delegation-Ergebnis integriert).
4. TraceEvent `expert_mcp_call` (Tool-Name, Latenz, MCP-Server-ID, Ergebnis-Hash) wird persistiert.
5. **Fallback (non-blocking):** Ist der MCP-Server nicht erreichbar (Timeout, Auth-Fehler, Netzwerk), bleibt Phase-2-Stub aktiv; TraceEvent `degraded_delegation` wird emittiert; Nutzer sieht `delegation_hint` ohne Ergebnis-Payload — kein harter Fehler.

**Aktuelle Produktgrenze (Stand 09.03.2026):**
- Die echte MCP-Delegation ist derzeit an den Chat-Flow gekoppelt.
- Präsentations-Provider nutzen zwar MCP-nahe Adapter-/Providerlogik, sind aber konzeptionell noch **nicht** in das domainpack-gebundene `experts.yaml`-Modell integriert.
- Search-, Ask-Me-, Artefakt-Review- und Tabellen-Flows verwenden MCP derzeit noch nicht als eigenständige, explizite Benutzeraktion.

**Nächste sinnvolle Ausbaustufe:**
- Domainpacks definieren nicht nur *welche* Experts existieren, sondern mittelfristig auch **welche Arbeitsmomente** sie unterstützen (z. B. Fact Check, Compliance Review, Internal Search, Evidence Build).
- Die UI zeigt diese Expertisen kontextabhängig als Aktion am Chat, Artefakt oder Review-Schritt an.
- MCP-Ergebnisse werden nach Möglichkeit in strukturierte Workbench-Zielobjekte überführt: Quellenlisten, Qualitätsflags, Tabellenfelder, Review-Hinweise, Graph-Patches.

Credit-Modell (Festlegung):
- Credit-Berechnung ist **nutzungsbasiert** (Festlegung B), z. B. aus Token-Verbrauch, Tool-Calls und Laufzeit.
- Credits werden dem Tenant des ausführenden Nutzers belastet (auch bei Nutzung fremder/zentraler/MCP-Experts).
- Usage wird mindestens nach `tenant`, `user`, `expert`, `timestamp`, `cost_credits`, `token_in`, `token_out`, `tool_calls`, `runtime_ms` protokolliert.
- Bei niedrigem Credit-Stand (Festlegung B): Runs bleiben bis zu einem harten Tageslimit aktiv; UI zeigt Verbrauch/Restbudget transparent.
- Tageslimit-Verwaltung (Festlegung C): `tenant_admin` + `central_ai_admin` + `team_owner` (Team-Scope) dürfen Limits setzen/ändern.
- Budget-Zuordnung (Festlegung C): Buchung auf Tenant + verursachendes Team + optional Projektbudget (wenn gesetzt).
- Budget-Fallback (Festlegung): Wenn Projektbudget erschöpft ist, fällt der Run auf Teambudget zurück; ist dieses erschöpft, auf Tenantbudget.
- Fallback-UX (Festlegung C): Nutzer können im Profil wählen, ob Fallback automatisch erfolgt (`auto`) oder vor Ausführung bestätigt werden muss (`ask`).

- **PromptAssembler**
  - Kontext = Focus-Subgraph (Zoom Slice) + Artefakte (prompt_repr) + Interpretation/Operational Model + (später) Retrieval
  - Zusätzlich (Festlegung): `goal_model`, `readiness_gaps`, relevante Knowledge Items, `path_patterns` fließen in den Kontext ein.
  - Zusätzlich (Festlegung ab Phase 1): aktive `glossary_terms` (approved), normative `process_guidelines` (active, max. N per Domainpack), approved `research_datasets` (gewichtet, tenant-policy-gesteuert).
  - Priorisierung: Glossary > Guidelines > Research Datasets > allgemeine Knowledge Items (trim bei Token-Überschreitung in dieser Reihenfolge).
  - Reihenfolge im Write-Prompt (Festlegung): Compliance/Constraints → `BRIEFING/CONTEXT` (user-maintained) → `CURRENT BODY` → Session-Kontext.
  - Context wird dabei als persistenter Input behandelt und nicht implizit durch LLM-Ausgaben überschrieben.
  - Harte Limits: max Nodes, max Chunks, max Tokens; deterministische Trimming-Regeln

### 11.2 GraphPatch Schema (Minimal, als Contract)
```json
{
  "operational_model_id": "uuid (operational_models.id; konkreter Snapshot/Revision)",
  "trace_id": "uuid",
  "confirmed": {
    "nodes": [{
      "temp_id": "n_tmp_1",
      "type": "topic",
      "title": "...",
      "body": "...",
      "metadata": {},
      "confidence": 0.78
    }],
    "edges": [{
      "source_temp_id": "n_tmp_1",
      "target_temp_id": "n_tmp_2",
      "type": "depends_on",
      "weight": 0.6,
      "metadata": {}
    }],
    "artifacts": [{
      "temp_id": "a_tmp_1",
      "node_temp_id": "n_tmp_3",
      "artifact_type": "generic_container",
      "presentation": {"view": "outline", "sections": []},
      "prompt_repr": {"kind": "template", "text": "..."},
      "properties": {"owner": "...", "status": "draft"},
      "type_binding": {
        "artifact_type_binding_status": "unbound",
        "binding_source": "inferred",
        "type_binding_confidence": 0.62,
        "type_binding_threshold": 0.75,
        "type_binding_margin": 0.08,
        "candidate_artifact_types": [
          {"type": "decision_doc", "score": 0.62, "rationale_ref": "ref:trace_event:<id>"},
          {"type": "options_comparison", "score": 0.54, "rationale_ref": "ref:trace_event:<id>"}
        ],
        "next_interaction": {"purpose": "type_resolution_prompt", "interaction_id": "uuid"}
      }
    }]
  },
  "proposed": {
    "nodes": [],
    "edges": [],
    "artifacts": []
  },
  "proposed_merge": {
    "source_artifact_ids": ["<id_a>", "<id_b>"],
    "merged_title": "AI-generierter Vorschlagstitel",
    "merged_body_preview": "Zusammengeführter Textvorschlag (erste 300 Zeichen)…",
    "merged_artifact_type": "artifact_type des Ergebnisses (AI-Entscheidung)",
    "kept_edge_ids": ["<edge_id>"],
    "dropped_edge_ids": ["<edge_id>"],
    "reason": "z. B. 'Beide Artefakte behandeln denselben Themenbogen mit geringem Einzelinhalt'"
  },
  "proposed_split": {
    "source_artifact_id": "<id>",
    "parts": [
      {"title": "Teil A – Kurzfristig", "body_preview": "…", "artifact_type": "…"},
      {"title": "Teil B – Langfristig", "body_preview": "…", "artifact_type": "…"}
    ],
    "reason": "z. B. 'Artefakt behandelt zwei verschiedene Themenbögen mit unterschiedlichen Ziel-Artefakten'"
  },
  "undo": {
    "undo_token": "opaque",
    "can_undo": true
  },
  "executed_steps": [
    {
      "step_id": "step_01",
      "status": "done|blocked|skipped",
      "artifacts_created": ["a_tmp_1"],
      "checks_run": [{"check": "...", "status": "pass|fail", "evidence": [{"ref": "ref:trace_event:<id>", "note": "optional"}]}],
      "evidence": [{"ref": "ref:trace_event:<id>", "note": "optional"}]
    }
  ]
}
```

Ergänzungen (normativ):
- Änderungen an `artifact_type` und/oder `type_binding.*` **MUST** als undo-fähige Patches persistiert werden (Undo/Redo bleibt intakt).
- Wenn `type_binding.next_interaction` gesetzt ist, **MUST** die korrespondierende Interaktion im `assistant_message` enthalten sein (siehe §10.4.3), außer eine Policy verhindert Interaktionen; in diesem Fall **MUST** Late Binding beibehalten werden.
- `type_binding.candidate_artifact_types[]` **MUST** gemäß der Sortierregel aus §9 (Score desc, dann `type` asc) ausgeliefert werden, damit Client und Server identische Top-K Entscheidungen treffen.

Festlegung (MVP): `operational_model_id` zeigt immer auf den Snapshot, der für diesen Run/GraphPatch tatsächlich verwendet wurde (nicht auf einen „Typ“ oder eine abstrakte Intent-Klasse).

Festlegung Merge/Split (Phase 2): `proposed_merge` und `proposed_split` sind optionale Top-Level-Felder im GraphPatch. Sie werden im Frontend als grau/gestrichelte Overlay-Vorschläge dargestellt. Confirm → neues Artefakt anlegen + Soft-Delete der Quellen + Undo-Token. Beide Felder werden still weggelassen, wenn alle beteiligten Artefakte `structure_lock = true` haben.

Festlegung Context-Provenance (Phase 2): Merge/Split-Patches enthalten zusätzlich die Context-Herkunft, z. B. `source_context_artifact_ids` sowie die angewendete Transformationsregel (merge/split-copy).

`trace_events.event_type`-Erweiterung für Merge/Split (Phase 2):
- `artifact_merge`: Payload `{ source_ids, result_id, kept_edge_ids, dropped_edge_ids, reason }`
- `artifact_split`: Payload `{ source_id, result_ids, reason }`
- `artifact_context_snapshot`: Payload `{ artifact_id, approved_at, approved_by_user_id, context_revision_id }`

Hinweis: Für das MVP reicht ein Undo pro `trace_id` (serverseitig als Patch-Delta gespeichert).

### 11.5 Eval, Quality Gates & Threat Model

Offline Contract Tests (pro Domainpack):
- Parsing Success Rate `>= 99 %`
- Evidence-Pflicht bei `research_dataset`
- Latenzbudgets pro Step/Artefakt-Typ

Production Sampling Evaluation:
- `1–2 %` aller Runs werden asynchron qualitätsbewertet
- Ergebnisse in Quality-Dashboard für `tenant_admin` (und Plattformbetrieb)

Prompt Injection & Tool-Abuse Threat Model:
- Unsafe-Signale → `restricted_context=true`, Tool-Calls deaktiviert, explizite Nutzerbestätigung erforderlich
- Tool-Policy als Allowlist pro Tenant und pro Artefakt-Typ
- Contract-Test-Pflicht (Festlegung): Domainpack-Tests enthalten mindestens einen Prompt-Injection-Testfall; Build schlägt fehl, wenn Restricted Mode nicht erzwungen wird.
- Tool-Block-Audit (Festlegung): `security_event` enthält mindestens `blocked_tool`, `reason`, `user_id`.

Step-level Cost Control:
- `max_credits_per_run`, `max_credits_per_step`, `max_parallel_experts`
- UX-Hinweis „Diese Aktion kostet ca. X Credits“ nur bei Schwellenwertüberschreitung
- Abnormale Token-Nutzung (`>5×` Tenant-Median) führt zu Drosselung (`429`) + Alert an `tenant_admin`.

Auditability:
- Sicherheitsereignisse und Quality-Failures werden als eigene `trace_events.event_type` protokolliert (`security_event`, `quality_gate_failed`, `budget_gate_blocked`)
- Write-Audit-Felder (Festlegung): `write_execution_log` führt `tool_name`, `request_hash` (entspricht `input_hash` im UC-Kontext), `status`, `payload_redacted_json`.

---

## 12) Domainpacks (Plugin-Konzept)
> **Detailkonzept (Implementierung & Authoring):**
> [konzept-domainpacks.md](konzept-domainpacks.md)

Domainpack ist pro Variant konfigurierbar:
- `ontology.json` (Node/Edge Types, erlaubte Beziehungen)
- `artifact_types.json` (Presentation + Prompt-Rep + Properties)
- `goal_models/` (Goal-Model Definitionen + Schemas)
- `readiness_models/` (Readiness-Dimensionen + Ziellevel/Checks)
- `path_patterns/` (typische Wegmuster als Orientierung)
- `artifact_requirements/` (Artifact Selection Rules: Goal/Readiness → required/optional Artefakte)
- `artifact_quality_requirements/` (Artefakt-Typ → Pflichtfelder/Abschnitte/Checks; kann durch Knowledge Items als Soft-Rules erweitert werden)

Knowledge Intake & Research (Erweiterung, Festlegung):
- `source_policies.json` (Whitelist-Kategorien, Domains, Quality Tiers, Zitierpflicht, Retention-Hinweise)
- `dataset_types.json` (Schemas/Required Sections für `research_dataset`, Evidence-Regeln, Default-Scoring)
- `glossary_policy.json` (Synonym-Expansion, Term-Normalisierung, Ranking-Boost, Entity-Linking-Regeln)

Mapping (Festlegung): `knowledge_sources.source_policy_key` referenziert einen Policy-Eintrag in `source_policies.json` (Key/Identifier, kein `ref:<kind>:<id>`).

Festlegung: `artifact_quality_requirements/*` dürfen normative Quellen referenzieren (Guidelines/Datasets) und definieren Checks.

Beispiel (nicht final):
- `artifact_quality_requirements/decision_doc.json`
- `prompts/` (Extractor/Writer/Classifier)
- `policies.json` (Tool/Connector Policies, Retrieval Regeln, Redaction)
- `experts/` (Manifeste, Modi, Policies, Prompt-Sets, Checks)

### 12.1 Domainpack Bootstrapping

Problem: Ohne initiales Domainwissen erzeugt das System generische Outputs. Unternehmen müssen wissen, wie sie ihr Domainwissen aktivieren.

Bootstrapping-Optionen (Festlegung):

| Variante | Beschreibung | Wer |
|---|---|---|
| **Generic Enterprise Default** | `enterprise-core-2026` wird automatisch zugewiesen | System (Signup) |
| **Industry Template** | Vordefinierte Packs für Branchen (z. B. `finserv-strategy-v1`, `pharma-compliance-v1`) | `tenant_admin` wählt beim Setup |
| **AI-assisted Creation** | Upload interner Dokumente → AI schlägt Ontologie/Artefakt-Typen/Glossary vor; `tenant_admin` bestätigt schrittweise | `tenant_admin` + AI |
| **Manual Configuration** | Vollständig manuelle Anlage von Glossary, Guidelines, Ontology | `tenant_admin` |

AI-assisted Creation Flow (Festlegung Phase 2):
1. `tenant_admin` lädt 5–20 repräsentative interne Dokumente hoch (Strategiepapiere, Richtlinien, Präsentationen).
2. AI analysiert Dokumente und schlägt vor:
   - Glossary-Terms mit Definitionen
   - Normative Guidelines (aus Policy-Dokumenten)
   - Anpassungen zum Ontologie-Template (neue Node-Typen, Edge-Typen)
   - Artefakt-Typ-Anpassungen
3. `tenant_admin` reviewt, bestätigt oder verwirft Vorschläge einzeln (HITL).
4. Bestätigte Elemente werden als aktive Domainpack-Erweiterung persistiert.
5. Ergebnis ist ein `tenant`-spezifisches Overlay über dem Generic Default Pack.

Festlegung:
- Industry Templates werden als vorkonfigurierte Domainpacks bereitgestellt (Datei-Deployment).
- AI-assisted Creation ist ein optionaler Setup-Flow (kein Ersatz für manuelle Konfiguration).
- Das Generic Default Pack bleibt stets als Fallback aktiv.

### 12.2 Strukturelles Domänenwissen (Artefakt-Typ-Wissensmodell)

Jeder Artefakt-Typ in einem Domainpack kann **strukturelles Wissen** tragen — über das reine Schema hinaus. Dieses Wissen ist immer **suggestiv**, nie normativ (Ausnahme: Compliance-Constraints, s.u.). Es steuert Vorschläge, Lifecycle-Führung und Constraint-Injection, ohne den Nutzer zu zwingen.

Das Wissensmodell eines Typs besteht konzeptuell aus **10 Dimensionen** (s. §12.2.1–12.2.11 als Denk-Raster).
Im **Authoring-Format** (§12.5) werden diese auf ein vereinfachtes **4+1-Modell** komprimiert:

| Track | Dimensionen | Leser | Format |
|-------|-------------|-------|--------|
| **Track 1 — Strukturiert** | Komposition, Beziehungsregeln, Präsentation, Compliance-Constraints | Maschine (UI, Graph-Engine, Validator) | Strukturierte Felder |
| **Track 2 — Prosa** | Lifecycle, Constraints (soft), Prompt-Repräsentation, Stil-Profil, Figurpsychologie, Pacing, … | LLM | Freitext `llm_guidance` |

Ergänzung (normativ): Type Resolution für skalierbare Typbindung (Hundert+ Typen pro Domainpack)
- Domainpacks **MAY** pro Artefakt-Typ einen strukturierten Block `type_resolution:` definieren.
- Wenn vorhanden, **MUST** dieser Block vom Compiler übernommen und zur Laufzeit in der Type Resolution Engine angewendet werden.
- Minimaler Inhalt (MVP, normativ):
  - `discriminators` (Fragen + Antwortoptionen + Mapping/Impact auf Kandidaten)
  - `disambiguating_children` (Child-Artefakt-Typen, die zur Typauflösung beitragen)
  - `exclusion_rules` (Hard Constraints; schließen Kandidaten deterministisch aus)
  - `scoring_hints` (optional; deterministische Boosts/Penalties)

Semantik (normativ, implementierbar):
- `discriminators[]` beschreibt interaktive Fragen, die die Kandidatenmenge reduzieren. Jeder Discriminator **MUST**:
  - eine stabile `id` haben,
  - `selection_mode` (`single|multi`) definieren,
  - Optionen enthalten, die deterministisch Kandidaten **einschließen** und/oder **ausschließen** oder einen direkten Bindungsentscheid erlauben (`binding_source=user_selected`).
- `disambiguating_children[]` beschreibt, welche Child-Artefakte bei Unsicherheit erstellt/ausgefüllt werden sollen. Jeder Eintrag **MUST** definieren:
  - `child_artifact_type`
  - deterministische Impact-Regeln auf Parent-Kandidaten (z. B. Boosts/Penalties und/oder Exclusions), die beim Update-Trigger angewendet werden.
- `exclusion_rules[]` sind harte Regeln (Hard Constraints): Wenn ihr `when`-Trigger erfüllt ist, **MUST** die Kandidatenmenge deterministisch reduziert werden.
- Die Engine **MUST** nach jeder neuen Information (Antwort oder Child-Update) re-scoring durchführen und die gleichen Tie-Breaker anwenden.

Abwärtskompatibilität (normativ):
- Wenn ein Domainpack keinen `type_resolution` Block definiert, **MUST** das System wie bisher funktionieren.
- Bei Unsicherheit **MUST** das System dennoch Late Binding (`generic_container` + Typ-offen) unterstützen und **MAY** eine minimale Rückfrage ausgeben.

**Begründung:** Alles, was das System nicht maschinell auswerten muss (keine Edge-Validierung, keine UI-Darstellung, keine Compliance-Prüfung), wird als ein zusammenhängender Prosablock formuliert. Ein gutes LLM-Prompt ist wertvoller als zehn halbfertige Felder.

---


> **Referenz:** Alle 10 Dimensionen mit YAML-Beispielen sind ausgelagert in
> [`docs/domainpacks/core/schema-reference.md`](domainpacks/core/schema-reference.md).

### 12.3 Knowledge Packages & Wissenstransfer

Strukturelles Wissen kann zwischen Nutzern, Tenants und Domainpacks transferiert werden. Die Handelseinheit ist das **Knowledge Package** — kein Einzelitem, sondern eine zweckorientierte Bündelung.

#### 12.3.1 Was ist ein Knowledge Package?

Ein Package enthält:
- **Name + Zweck** (1 Satz)
- **Ziel-Expert(en)** (für welche Experten ist es bestimmt)
- **Inhalt** (eine oder mehrere Dimensionen eines oder mehrerer Artefakt-Typen — als Einheit)
- **Wissensherkunft** (Dimension 10: beobachtet / explizit / externer Standard / AI-Draft)
- **Version** (Packages sind versionierbar und können weiterentwickelt werden)

Beispiel:
```yaml
package:
  name: "Trilogie-Workflow für literarische Autoren"
  purpose: "Komposition, Lifecycle und Stilprofil für mehrbändige Belletristik"
  target_experts: [authoring_expert, personal_expert]
  version: "1.2"
  knowledge_source:
    origin: observed
    notes: "Aus 3 Jahren Nutzung destilliert — Tenant: Literaturverlag Y"
  content:
    - artifact_type: Trilogie
      dimensions: [composition, lifecycle, style_profile]
    - artifact_type: Buch
      dimensions: [composition, lifecycle, constraints]
    - artifact_type: Figur
      dimensions: [relations, prompt_representation]
```

#### 12.3.2 Wissensfluss (drei Ebenen)

```
Domain-Level       Domainpack-Default (AI-Draft oder kuratiert)
    ↓ vererbt, überschreibbar
Tenant-Level       tenant-spezifische Anpassungen und Ergänzungen
    ↓ vererbt, überschreibbar
Nutzer-Level       Personal Expert beobachtet und schreibt fort
    ↑ Contribution (optional, granular, explizit)
```

- Vererbung ist immer **überschreibbar**: spezifischere Ebene gewinnt (identisch zur Konfliktregel der Constraint-Injection, §3.3).
- Nichts wandert implizit nach oben — nur explizite Contribution.

#### 12.3.3 Contribution-Modell (Pull-Request-Prinzip)

```
Nutzer wählt Dimensionen/Regeln aus seinem Nutzer-Level-Wissen aus
    ↓  "als Package anbieten" (Personal Expert hilft beim Paketieren)
Package liegt beim Tenant-Owner oder Domainpack-Owner zur Review vor
    ↓  Owner akzeptiert oder lehnt ab (keine Begründungspflicht)
Akzeptiert → Package wird Teil des Tenant- oder Domain-Wissens
Abgelehnt  → bleibt beim Nutzer, keine Konsequenz
```

- **Granularität**: Nutzer wählt aus (diese Kompositionsregel, dieser Lifecycle-Schritt) — kein Alles-oder-nichts.
- **Paketierung**: Personal Expert schlägt vor, was zusammengehört. Nutzer bestätigt das Package als Einheit — kein manuelles Item-für-Item-Zuordnen.
- **Sichtbarkeit**: Package liegt bei allen Admins des Tenant/Domainpacks zur Review vor (nicht personenspezifisch).
- **Herkunftssignal**: Akzeptierte Packages sind als "aus der Praxis" markiert — unterscheidbar von Domain-Defaults und AI-Drafts.

#### 12.3.4 Personal Expert als Wissenskurator

Der Personal Expert übernimmt drei Rollen in Bezug auf strukturelles Wissen:

1. **Konsument**: Nutzt Wissen aus Domain/Tenant-Level für Vorschläge, Lifecycle-Führung und Constraint-Injection.
2. **Beobachter**: Erkennt Nutzungsmuster (Wie beginnt dieser Nutzer typischerweise? Welche Regeln weicht er ab?) und schreibt Nutzer-Level-Wissen fort — vollautomatisch, nachträglich korrigierbar.
3. **Kurator**: Auf Wunsch des Nutzers: Destilliert Beobachtungen in ein angebotsfähiges Package. Formuliert Name, Zweck, wählt relevante Dimensionen vor. Nutzer bestätigt.

Festlegung: Der Personal Expert darf strukturelles Wissen **nie ohne explizite Nutzer-Bestätigung** zur Contribution freigeben.

#### 12.3.5 Domainpack-Owner-Rolle

- Wer ein Domainpack erstellt, ist automatisch dessen **Owner**.
- Owner empfangen und reviewen Contribution-Packages für ihr Pack.
- `tenant_admin` kann als Owner agieren; eine eigene `domainpack_owner`-Capability ist vorgesehen (ab Phase 4).
- Auf Tenant-Level übernimmt `tenant_admin` die Owner-Rolle für tenant-spezifische Packages.

#### 12.3.6 Phasen-Einordnung

| Feature | Phase |
|---|---|
| Strukturelles Wissen als YAML im Domainpack (AI-Draft Bootstrap) | Phase 2 |
| Dimension 1–6 aktiv (Komposition, Lifecycle, Constraints, Beziehungen, Prompt-Repr., Präsentation) | Phase 2 |
| Dimension 7–8 aktiv (Sub-Formate, Stil-Profil) | Phase 2 |
| Dimension 9 aktiv (Compliance-Constraints mit mandatory-Flag) | Phase 3 |
| Dimension 10 aktiv (Wissensherkunft vollständig) | Phase 3 |
| Personal Expert beobachtet und schreibt Nutzer-Level-Wissen fort | Phase 3 |
| Contribution-Modell (Package anbieten, Owner reviewt) | Phase 4 |
| Domainpack-Owner-Capability als eigene Rolle | Phase 4 |

> **Referenz Dimensionen 1–10:** Vollständige Beschreibung und YAML-Beispiele in
> [`docs/domainpacks/core/schema-reference.md`](domainpacks/core/schema-reference.md).

#### 12.3.7 Knowledge-Rulebase (IFTT) — Hauptideen (neu)

Die Lernlogik des Personal Experts wird als explizite Regelbasis erweitert:

- Regeln entstehen aus Nutzungssignalen (`chat`, `feedback`, Korrekturdiffs) im IFTT-Format (`IF` Bedingung, `THEN` Aktion).
- Reifung verläuft stufenweise: `observed_candidate` → `user_confirmed` → `contributed`.
- Nutzerkontrolle bleibt zwingend: keine Upstream-Weitergabe ohne explizite Bestätigung.
- Governance-Priorität bleibt unverändert: Mandatory-/Compliance-Regeln sind nicht durch IFTT-Regeln übersteuerbar.
- Nachnutzung erfolgt über das bestehende Contribution-/Package-Modell (Tenant/Domain-Review).

Detailkonzept und v1-API-/Datenmodell-Vorschlag: `docs/konzept-knowledge-iftt.md`.


### 12.4 Wissens-Lifecycle: Erzeugung, Reifung und Laufzeit-Aktivierung

Die vorangegangenen Abschnitte beschreiben das *Was* des Strukturwissens (Dimensionen §12.2) und das
*Woher* (Packages, Herkunft §12.3). Dieser Abschnitt beschreibt das *Wie*: wie Strukturwissen entsteht
und reift (Erzeugungsfluss) sowie wie es zur Laufzeit wirksam wird (Aktivierungsfluss).

---

#### 12.4.1 Erzeugungsfluss — Von leer bis kuratiert

Strukturwissen für einen Artefakt-Typ durchläuft folgende Zustände:

```
leer  →  ai_draft  →  validated  →  active  →  packaged
```

**`leer`**
Ein neuer Artefakt-Typ ist angelegt, aber kein Strukturwissen vorhanden.
Das System verhält sich generisch; der Expert gibt keine typ-spezifischen Hinweise.

**`ai_draft`**
Beim ersten Anlegen eines Artefakts dieses Typs (oder manuell angestoßen via Bootstrapping §12.1)
generiert die AI einen Erstentwurf aller relevanten Dimensionen.
Alle Einträge erhalten `knowledge_source.origin: ai_draft`.
Der Draft ist **sofort wirksam**, aber im UI als „Entwurf" markiert.
Der Personal Expert erhält automatisch eine Aufgabe: „Bitte prüfe Dimension X."

**`validated`**
Der Nutzer oder Domainpack-Owner hat mindestens eine Dimension bestätigt oder editiert.
Bestätigte Einträge erhalten `origin: explicit` oder `observed`.
Bei Konflikten zwischen Ebenen gewinnt validiertes Wissen gegenüber `ai_draft`.

**`active`**
Alle Pflichtdimensionen (1–5: Komposition, Lifecycle, Constraints, Beziehungsregeln,
Prompt-Repräsentation) sind mindestens `validated`. Der Artefakt-Typ gilt als vollständig konfiguriert.
Das System bietet automatisch an, das Wissen als Knowledge Package zu exportieren (§12.3.1).

**`packaged`**
Der Domainpack-Owner (§12.3.5) hat Teile des Wissens als versioniertes Knowledge Package exportiert.
Andere Workspaces können es via Contribution-Modell übernehmen (§12.3.3).

**Zustandsübergänge:**

| Von | Nach | Auslöser |
|-----|------|---------|
| `leer` | `ai_draft` | Erstes Artefakt-Anlegen des Typs oder manueller Bootstrap |
| `ai_draft` | `validated` | Nutzer bestätigt / editiert eine Dimension |
| `validated` | `active` | Pflichtdimensionen 1–5 vollständig validated |
| `active` | `packaged` | Domainpack-Owner erstellt Knowledge Package |
| any | `ai_draft` | Nutzer setzt Dimension gezielt zurück oder startet AI-Neugenerierung |

---

#### 12.4.2 Laufzeit-Aktivierungsfluss: INTENT → Way to Go

Wenn ein Nutzer im Chat eine Anfrage stellt oder ein Artefakt anlegt, durchläuft das System folgende Schritte:

```
INTENT (Nutzereingabe / Wunsch)
    │
    ▼
[1] TYPE RESOLUTION (Kandidatenmenge + Late Binding)
  Type Resolution Engine analysiert Fokus-Artefakt, Eltern/Child-Struktur, Graph-Signale und Kontext.
  Ergebnis (normativ, pro Artefakt):
    - `artifact_type_binding_status` (`unbound|narrowed|bound`)
    - `candidate_artifact_types[]` (Top-K) + `type_binding_confidence`, `type_binding_margin`
    - `binding_source` (`inferred|user_selected|rule_locked`)
  Wenn `confidence < threshold`, **MUST** eine Typauflösungs-Interaktion erzeugt werden (siehe §10.4.3).
  Wenn Nutzer `skip/unsure` wählt, **MUST** Late Binding beibehalten werden und die Engine **MUST** auf `disambiguating_children` wechseln.
    │
    ▼
[2] STRUKTURWISSENS-ABRUF
  Für den gebundenen Typ (oder bei Late Binding: `generic_container` + Kandidatenmenge) wird aus dem Domainpack geladen:
    - Komposition      → welche Child-Nodes werden proposed?
    - Lifecycle        → welcher Schritt ist gerade aktiv? → hint-Text?
    - Constraints      → welche Regeln gelten? → Prio nach Elternkette.
    - Beziehungsregeln → welche Edges sind erlaubt?
    - Prompt-Repräs.   → wie wird der Typ dem LLM beschrieben?
    - Stil-Profil      → welche Stilregeln gelten für diesen Typ?
    - Compliance       → mandatory-Regeln mit Quellenreferenz.
  - Type Resolution  → `type_resolution.discriminators`, `disambiguating_children`, `exclusion_rules` (falls definiert)
    Wissen aus drei Ebenen (Domain → Tenant → User) wird zusammengeführt;
    spezifischere Ebene überschreibt allgemeinere (§12.3.2).
    │
    ▼
[3] PROMPT-ASSEMBLY (PromptAssembler)
    Das zusammengeführte Strukturwissen wird als Systempräambel aufgebaut:
      a) Compliance-Constraints (mandatory=true)         → höchste Priorität
      b) Constraints aus Elternkette                     → nächster Elter gewinnt
      c) Prompt-Repräsentation des Ziel-Artefakttyps
      d) Stil-Profil (falls Textartefakt)
      e) Sub-Format-Template (falls definiert, §12.2.7)
      f) Lifecycle-Hint für aktiven Schritt
    Die Präambel ist im Chat-Output nicht sichtbar; auf Anfrage abrufbar im Context-Tab.
    │
    ▼
[4] WAY TO GO (Expert-Antwort)
    Der Expert antwortet kontextsensitiv:
    - Lifecycle-Schritt aktiv   → führt den Nutzer durch den nächsten Schritt
    - Kompositions-Vorschlag    → proposed Child-Nodes werden genannt (nicht auto-erstellt)
    - Beziehungsregel verletzt  → Einschränkung erklärt, Alternative angeboten
    - Compliance-Constraint     → Quelle genannt, keine Umgehung angeboten
    - Kein Strukturwissen       → generisches Verhalten + Angebot zum Bootstrap
```

**Kurzform:**

```
INTENT  →  Type Resolution  →  Wissensabruf (3 Ebenen)  →  PromptAssembly  →  Way to Go
```

**Invarianten (Festlegung):**

- Schritt [1] liefert immer einen Typbindungsstand (mindestens `artifact_type_binding_status = unbound` + Kandidatenliste oder leere Liste).
- Typ-Offenheit blockiert nie (Flow-first), außer mandatory Compliance-Constraints erzwingen Bindung oder Ausschlüsse.

- Schritt [2] ist immer aktiv — auch wenn alles noch `ai_draft` ist.
- Schritt [3] entfällt nie; im Extremfall ist die Präambel leer (kein Wissen vorhanden).
- Die Anwendung von Strukturwissen ist transparent on demand (Context-Tab), aber nicht aufdringlich.
- Ein Lifecycle-Schritt, der nicht passt, kann übersprungen werden — mit Hinweis, nicht mit Fehler.
  Strukturwissen ist **suggestiv, nie blockierend** (Ausnahme: Compliance-Constraints mit `mandatory: true`).

### 12.5 Domainpack-DSL & Compiler

Strukturwissen wird als **Markdown-DSL** gepflegt (4+1-Modell: Komposition,
Beziehungsregeln, Präsentation, Compliance + LLM-Guidance) und von einem
Compiler zu YAML übersetzt. Dateien liegen unter `docs/domainpacks/<slug>/`.

CLI: `python backend/scripts/compile_domainpack.py types.md [--validate] [--roundtrip]`

> **Vollständige Spezifikation:** Grammatik, Compiler-Schritte und Storage-Entscheidung
> sind ausgelagert in [`docs/domainpacks/README.md`](domainpacks/README.md).

## 13) Use-Case-Sammlung (priorisiert)
### MVP (Must)
1) **Wish-getriebener Einstieg**: Nutzer formuliert Zielabsicht; System interpretiert sie und spiegelt das Verständnis adaptiv.
2) **Chat → Strukturierung**: Aus Chat entstehen Topics/Nodes/Edges/Artefakte.
3) **Zukunftsstruktur sichtbar**: Graue Vorschläge für nächste Deliverables/Blöcke.
4) **Artefakte anklickbar & wiederverwendbar**: Darstellung + Prompt-Repräsentation.
5) **Semantischer Zoom**: Zoom steuert Detailgrad + Kontextumfang + Vorschlagstiefe.
6) **Artefakt-Lifecycle steuerbar**: Vorschlag (grau/gestrichelt) → Bestätigung per Klick/Chat → Generierung.
7) **Parametrische Artefakte**: Eigenschaften und Parameter über UI oder Chat veränderbar.
8) **Keyboard-Navigation**: schnelle Navigation zwischen Artefakten/Strukturen ohne Mauspflicht.
9) **Freigabe-Gates (HITL)**: kritische AI-Artefakte blockieren Folgeprozesse bis zur Nutzerfreigabe.
10) **Feedback & Rating pro Artefakt**: Qualitätsrückmeldung direkt am Ergebnis.
11) **Knowledge aus Feedback**: Bewertungen/Feedback werden zu wiederverwendbaren Knowledge-Items.
12) **Knowledge-Zuordnung**: Knowledge-Items sind sauber auf Expert/Artefakt-Typ/User/Tenant referenzierbar (Mehrfachzuordnung erlaubt).
13) **Multi-Graph-View**: mehrere Graphen pro View mit aktivem Fokusgraph und Fokusartefakt.
14) **Graph-Suche**: Navigation zu Graphen über Artefakt-Suchergebnisse.
15) **Search Ranking**: Top-3 nach „zuletzt geändert“, danach Relevanz.
16) **Projektplanung im MVP**: `project_plan` als Makro-Plan + verknüpfte Mikro-Pläne pro Artefakt.

### 13.1 MVP UX (minimal, konkret)
- **Plan-Panel (ab Onboarding Stufe 4 permanent sichtbar, kompakt; vgl. [konzept-ux.md](konzept-ux.md) §4.6):** zeigt `execution_plan.next_steps[0..2]` primär mit Status `planned|running|done|blocked` (optional auch `skipped|failed`).
- **Blocked-Handling (sichtbar):** bei `blocked` wird `blocked_reason` angezeigt und die UI bietet genau eine passende Aktion an (z. B. „Info liefern“ oder „Artefakt freigeben“ via Chat).
- **Qualität an Artefaktkarten:** Badge `quality_status` pro Artefakt (`unknown|partial|min_viable|meets`) + `missing_requirements` (nur bei Klick/Expand).
- **Traceability (leichtgewichtig):** Panel zeigt optional `operational_model_id` und `trace_id` als Debug-Details (Tenant-Policy-gesteuert).


### Phase 2+ Use Cases

> Ausgelagert nach [`docs/usecases.md`](usecases.md) (UC-NNN-Format, inkl. UC-182 „Konzept-Text als Kontext → Graph-Struktur“).

---

## 14) Implementierungs-Roadmap

> Ausgelagert nach [`docs/roadmap-phasen-sprints-status.md`](roadmap-phasen-sprints-status.md).
> Dort: Phasenabgrenzung, Status-Delta, detaillierte ✅/🔧/⬜-Checklisten, Sprint-Planung.

---

## 15) Akzeptanzkriterien

> Ausgelagert nach [`docs/backlog-phase0-phase1.md`](backlog-phase0-phase1.md).
> Dort: MVP-Kriterien + §15.1 Abnahmekriterien je Phase (Phase 0–4).

---

## 16) Änderungen & Lückenschluss

> Ausgelagert nach [`docs/CHANGELOG.md`](CHANGELOG.md).

### 16.1 Operative Eingabe-/Payload-Limits (Stand Codebase: 2.03.2026)

Zweck: Transparente, belastbare Obergrenzen für sichere Verarbeitung im Live-Betrieb.

| Kanal / Objekt | Aktueller sicherer Wert | Technische Quelle | Umsetzungsstatus |
|---|---:|---|---|
| Chat-Eingabe (Frontend Default) | 1200 Zeichen | `frontend/src/App.tsx` (`CHAT_INPUT_LIMIT_DEFAULT`) | ✅ umgesetzt |
| Chat-Eingabe (Frontend konfigurierbar) | 200–20000 Zeichen | `frontend/src/App.tsx` (`CHAT_INPUT_LIMIT_MIN/MAX`) | ✅ umgesetzt |
| Chat-Eingabe (Backend Token-Drosselung) | Hard-Limit 2400 Tokens (tenant-overridable) | `backend/app/routes/chat.py` (`_token_policy_for_tenant`) | ✅ umgesetzt |
| Chat-Eingabe (einzelner Create-Patch) | 2400 Zeichen (sanitized/truncated) | `backend/app/services/graph_patch.py` (`MAX_CONTEXT_CHARS`) | ✅ umgesetzt |
| Prompt-Kontext aus `context_md` | 500 Zeichen im Write-Prompt | `backend/app/services/prompt_assembler.py` | ✅ umgesetzt |
| Prompt-Kontext aus Artefakt-Body | 400 Zeichen im Write-Prompt | `backend/app/services/prompt_assembler.py` | ✅ umgesetzt |
| Session-Chat-Kontext im Write-Prompt | max. 8 Nachrichten, je max. 200 Zeichen | `backend/app/services/prompt_assembler.py` | ✅ umgesetzt |
| Constraint-Tiefe | max. 3 Eltern-Ebenen | `backend/app/services/prompt_assembler.py` (`max_depth`) | ✅ umgesetzt |
| Feedback-Text (`chat_messages.content`) | kein serverseitiges Max-Length-Limit | `backend/app/models/models.py` (`Text`) | ⚠️ offen (`TKT-136`) |
| Artefakt-Context (`context_md`) | kein serverseitiges Max-Length-Limit | `backend/app/routes/graphs.py` + `Text`-Spalte | ⚠️ offen (`TKT-136`) |
| Interaktions-Freitext (`free_text`) | kein serverseitiges Max-Length-Limit | `backend/app/schemas/chat.py` | ⚠️ offen (`TKT-136`) |

### 16.2 Machbarkeit „`konzept.md` als ein einzelner Input“

Messwerte (2.03.2026):
- `docs/konzept.md`: 156491 Zeichen (~38658 Tokens nach aktueller Heuristik `len(compact_text)/4`).
- `docs/concept-short.md`: 18331 Zeichen (~4552 Tokens nach aktueller Heuristik).

Bewertung gegen Ist-Limits:
- Ein **einzelner** Chat-Turn mit vollem `konzept.md` ist aktuell **nicht** sicher verarbeitbar (deutlich über 2400 Token Hard-Limit → 429).
- Auch `concept-short.md` liegt als Einzelturn über dem aktuellen Hard-Limit.
- Praktisch funktioniert derzeit nur ein **segmentierter/chunked** Ablauf über mehrere Turns.

### 16.3 Normative Umsetzungsaufträge aus dieser Limit-Analyse

- `TKT-136` (Sprint 2.9): serverseitig erzwungene, einheitliche Input-/Payload-Limits für Chat/Context/Feedback/Interaction-Freitext.
- `TKT-135` (Sprint 3.0): geführter Chunk-Import „Langtext/Konzept → Context → GraphPatch-Serie“.
- `TKT-137` (Sprint 3.x): One-shot Dokument→Graph Bootstrap auf Basis Upload/Ingestion.

### 16.4 Zielgrenzen „Limits Contract v1“ (planerisch, bis TKT-136 umgesetzt)

Es gelten zwei Profile:

- `standard` (Default): konservative Baseline für niedrige Fehlerraten.
- `serious` (Tenant-Opt-in): höhere Grenzwerte für belastbare Langtextarbeit, immer in Kombination mit Chunk-Verarbeitung.

| Feld / Endpoint | Zielgrenze `standard` | Zielgrenze `serious` | Begründung |
|---|---:|---:|---|
| `POST /sessions/{id}/messages.content` | 9600 kompakte Zeichen | 24000 kompakte Zeichen | `standard`: Align mit 2400 Token Hard-Limit (`chars/4`); `serious`: größerer Arbeitsraum für inhaltlich dichte Prompts |
| `PATCH /artifacts/{id}/context.context_md` | 50000 Zeichen | 200000 Zeichen | große Quellen/Briefings ohne sofortigen Zwang zu Mikroteilung |
| `POST /sessions/{id}/interactions/{id}/respond.free_text` | 4000 Zeichen | 8000 Zeichen | längere, begründete Entscheidungen in komplexen Flows |
| `POST /sessions/{id}/interactions/{id}/respond.selected_option_ids` | max. 10 Einträge | max. 20 Einträge | größere Entscheidungssets im Multi-Select |
| `message_kind=feedback` (`chat_messages.content`) | 4000 Zeichen | 8000 Zeichen | konsistent mit Interaktions-Freitext |

Zusatz für Token-Policy:

- `standard`: `hard_limit = 2400` Tokens.
- `serious`: `hard_limit = 6000` Tokens.

Hinweis: Diese Zielgrenzen sind normativ für die Umsetzung von `TKT-136`; bis zur Implementierung gelten die in 16.1 dokumentierten Ist-Grenzen.



### Quelle: `docs/konzept-workbench-uebersicht-1000-zeilen.md`

0001 | AI Workbench Konzept-Übersicht in 1000 Zeilen
0002 | Quelle: konsolidiert aus konzept.md, UX, RAG, Domainpacks, Formate, Sharing, Microplanning, Semantic Network, Tutorial UX und Plusideas
0003 | Zweck: Ein zusammenhängender Überblick über Produktprinzipien, Architekturentscheidungen, Betriebsregeln und Ausbaupfade
0004 | Zielbild | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0005 | Architektur | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0006 | Datenmodell | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0007 | Runtime | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0008 | UX | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0009 | Governance | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0010 | Sicherheit | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0011 | Roadmap | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0012 | Betrieb | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0013 | Qualität | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0014 | Zielbild | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0015 | Architektur | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0016 | Datenmodell | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0017 | Runtime | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0018 | UX | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0019 | Governance | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0020 | Sicherheit | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0021 | Roadmap | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0022 | Betrieb | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0023 | Qualität | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0024 | Zielbild | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0025 | Architektur | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0026 | Datenmodell | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0027 | Runtime | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0028 | UX | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0029 | Governance | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0030 | Sicherheit | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0031 | Roadmap | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0032 | Betrieb | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0033 | Qualität | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0034 | Zielbild | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0035 | Architektur | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0036 | Datenmodell | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0037 | Runtime | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0038 | UX | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0039 | Governance | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0040 | Sicherheit | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0041 | Roadmap | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0042 | Betrieb | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0043 | Qualität | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0044 | Zielbild | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0045 | Architektur | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0046 | Datenmodell | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0047 | Runtime | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0048 | UX | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0049 | Governance | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0050 | Sicherheit | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0051 | Roadmap | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0052 | Betrieb | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0053 | Qualität | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0054 | Zielbild | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0055 | Architektur | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0056 | Datenmodell | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0057 | Runtime | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0058 | UX | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0059 | Governance | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0060 | Sicherheit | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0061 | Roadmap | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0062 | Betrieb | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0063 | Qualität | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0064 | Zielbild | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0065 | Architektur | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0066 | Datenmodell | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0067 | Runtime | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0068 | UX | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0069 | Governance | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0070 | Sicherheit | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0071 | Roadmap | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0072 | Betrieb | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0073 | Qualität | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0074 | Zielbild | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0075 | Architektur | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0076 | Datenmodell | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0077 | Runtime | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0078 | UX | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0079 | Governance | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0080 | Sicherheit | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0081 | Roadmap | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0082 | Betrieb | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0083 | Qualität | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0084 | Zielbild | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0085 | Architektur | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0086 | Datenmodell | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0087 | Runtime | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0088 | UX | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0089 | Governance | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0090 | Sicherheit | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0091 | Roadmap | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0092 | Betrieb | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0093 | Qualität | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0094 | Zielbild | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0095 | Architektur | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0096 | Datenmodell | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0097 | Runtime | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0098 | UX | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0099 | Governance | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0100 | Sicherheit | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0101 | Roadmap | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0102 | Betrieb | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0103 | Qualität | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0104 | Zielbild | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0105 | Architektur | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0106 | Datenmodell | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0107 | Runtime | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0108 | UX | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0109 | Governance | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0110 | Sicherheit | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0111 | Roadmap | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0112 | Betrieb | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0113 | Qualität | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0114 | Zielbild | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0115 | Architektur | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0116 | Datenmodell | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0117 | Runtime | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0118 | UX | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0119 | Governance | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0120 | Sicherheit | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0121 | Roadmap | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0122 | Betrieb | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0123 | Qualität | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0124 | Zielbild | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0125 | Architektur | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0126 | Datenmodell | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0127 | Runtime | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0128 | UX | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0129 | Governance | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0130 | Sicherheit | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0131 | Roadmap | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0132 | Betrieb | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0133 | Qualität | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0134 | Zielbild | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0135 | Architektur | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0136 | Datenmodell | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0137 | Runtime | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0138 | UX | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0139 | Governance | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0140 | Sicherheit | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0141 | Roadmap | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0142 | Betrieb | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0143 | Qualität | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0144 | Zielbild | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0145 | Architektur | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0146 | Datenmodell | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0147 | Runtime | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0148 | UX | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0149 | Governance | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0150 | Sicherheit | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0151 | Roadmap | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0152 | Betrieb | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0153 | Qualität | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0154 | Zielbild | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0155 | Architektur | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0156 | Datenmodell | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0157 | Runtime | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0158 | UX | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0159 | Governance | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0160 | Sicherheit | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0161 | Roadmap | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0162 | Betrieb | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0163 | Qualität | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0164 | Zielbild | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0165 | Architektur | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0166 | Datenmodell | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0167 | Runtime | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0168 | UX | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0169 | Governance | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0170 | Sicherheit | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0171 | Roadmap | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0172 | Betrieb | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0173 | Qualität | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0174 | Zielbild | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0175 | Architektur | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0176 | Datenmodell | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0177 | Runtime | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0178 | UX | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0179 | Governance | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0180 | Sicherheit | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0181 | Roadmap | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0182 | Betrieb | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0183 | Qualität | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0184 | Zielbild | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0185 | Architektur | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0186 | Datenmodell | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0187 | Runtime | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0188 | UX | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0189 | Governance | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0190 | Sicherheit | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0191 | Roadmap | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0192 | Betrieb | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0193 | Qualität | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0194 | Zielbild | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0195 | Architektur | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0196 | Datenmodell | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0197 | Runtime | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0198 | UX | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0199 | Governance | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0200 | Sicherheit | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0201 | Roadmap | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0202 | Betrieb | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0203 | Qualität | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0204 | Zielbild | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0205 | Architektur | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0206 | Datenmodell | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0207 | Runtime | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0208 | UX | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0209 | Governance | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0210 | Sicherheit | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0211 | Roadmap | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0212 | Betrieb | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0213 | Qualität | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0214 | Zielbild | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0215 | Architektur | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0216 | Datenmodell | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0217 | Runtime | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0218 | UX | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0219 | Governance | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0220 | Sicherheit | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0221 | Roadmap | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0222 | Betrieb | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0223 | Qualität | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0224 | Zielbild | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0225 | Architektur | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0226 | Datenmodell | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0227 | Runtime | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0228 | UX | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0229 | Governance | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0230 | Sicherheit | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0231 | Roadmap | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0232 | Betrieb | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0233 | Qualität | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0234 | Zielbild | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0235 | Architektur | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0236 | Datenmodell | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0237 | Runtime | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0238 | UX | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0239 | Governance | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0240 | Sicherheit | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0241 | Roadmap | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0242 | Betrieb | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0243 | Qualität | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0244 | Zielbild | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0245 | Architektur | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0246 | Datenmodell | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0247 | Runtime | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0248 | UX | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0249 | Governance | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0250 | Sicherheit | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0251 | Roadmap | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0252 | Betrieb | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0253 | Qualität | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0254 | Zielbild | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0255 | Architektur | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0256 | Datenmodell | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0257 | Runtime | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0258 | UX | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0259 | Governance | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0260 | Sicherheit | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0261 | Roadmap | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0262 | Betrieb | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0263 | Qualität | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0264 | Zielbild | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0265 | Architektur | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0266 | Datenmodell | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0267 | Runtime | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0268 | UX | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0269 | Governance | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0270 | Sicherheit | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0271 | Roadmap | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0272 | Betrieb | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0273 | Qualität | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0274 | Zielbild | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0275 | Architektur | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0276 | Datenmodell | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0277 | Runtime | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0278 | UX | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0279 | Governance | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0280 | Sicherheit | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0281 | Roadmap | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0282 | Betrieb | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0283 | Qualität | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0284 | Zielbild | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0285 | Architektur | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0286 | Datenmodell | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0287 | Runtime | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0288 | UX | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0289 | Governance | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0290 | Sicherheit | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0291 | Roadmap | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0292 | Betrieb | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0293 | Qualität | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0294 | Zielbild | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0295 | Architektur | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0296 | Datenmodell | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0297 | Runtime | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0298 | UX | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0299 | Governance | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0300 | Sicherheit | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0301 | Roadmap | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0302 | Betrieb | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0303 | Qualität | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0304 | Zielbild | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0305 | Architektur | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0306 | Datenmodell | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0307 | Runtime | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0308 | UX | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0309 | Governance | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0310 | Sicherheit | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0311 | Roadmap | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0312 | Betrieb | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0313 | Qualität | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0314 | Zielbild | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0315 | Architektur | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0316 | Datenmodell | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0317 | Runtime | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0318 | UX | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0319 | Governance | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0320 | Sicherheit | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0321 | Roadmap | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0322 | Betrieb | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0323 | Qualität | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0324 | Zielbild | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0325 | Architektur | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0326 | Datenmodell | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0327 | Runtime | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0328 | UX | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0329 | Governance | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0330 | Sicherheit | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0331 | Roadmap | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0332 | Betrieb | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0333 | Qualität | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0334 | Zielbild | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0335 | Architektur | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0336 | Datenmodell | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0337 | Runtime | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0338 | UX | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0339 | Governance | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0340 | Sicherheit | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0341 | Roadmap | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0342 | Betrieb | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0343 | Qualität | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0344 | Zielbild | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0345 | Architektur | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0346 | Datenmodell | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0347 | Runtime | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0348 | UX | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0349 | Governance | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0350 | Sicherheit | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0351 | Roadmap | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0352 | Betrieb | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0353 | Qualität | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0354 | Zielbild | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0355 | Architektur | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0356 | Datenmodell | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0357 | Runtime | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0358 | UX | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0359 | Governance | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0360 | Sicherheit | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0361 | Roadmap | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0362 | Betrieb | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0363 | Qualität | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0364 | Zielbild | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0365 | Architektur | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0366 | Datenmodell | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0367 | Runtime | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0368 | UX | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0369 | Governance | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0370 | Sicherheit | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0371 | Roadmap | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0372 | Betrieb | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0373 | Qualität | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0374 | Zielbild | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0375 | Architektur | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0376 | Datenmodell | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0377 | Runtime | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0378 | UX | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0379 | Governance | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0380 | Sicherheit | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0381 | Roadmap | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0382 | Betrieb | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0383 | Qualität | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0384 | Zielbild | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0385 | Architektur | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0386 | Datenmodell | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0387 | Runtime | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0388 | UX | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0389 | Governance | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0390 | Sicherheit | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0391 | Roadmap | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0392 | Betrieb | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0393 | Qualität | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0394 | Zielbild | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0395 | Architektur | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0396 | Datenmodell | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0397 | Runtime | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0398 | UX | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0399 | Governance | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0400 | Sicherheit | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0401 | Roadmap | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0402 | Betrieb | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0403 | Qualität | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0404 | Zielbild | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0405 | Architektur | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0406 | Datenmodell | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0407 | Runtime | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0408 | UX | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0409 | Governance | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0410 | Sicherheit | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0411 | Roadmap | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0412 | Betrieb | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0413 | Qualität | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0414 | Zielbild | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0415 | Architektur | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0416 | Datenmodell | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0417 | Runtime | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0418 | UX | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0419 | Governance | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0420 | Sicherheit | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0421 | Roadmap | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0422 | Betrieb | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0423 | Qualität | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0424 | Zielbild | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0425 | Architektur | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0426 | Datenmodell | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0427 | Runtime | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0428 | UX | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0429 | Governance | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0430 | Sicherheit | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0431 | Roadmap | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0432 | Betrieb | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0433 | Qualität | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0434 | Zielbild | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0435 | Architektur | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0436 | Datenmodell | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0437 | Runtime | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0438 | UX | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0439 | Governance | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0440 | Sicherheit | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0441 | Roadmap | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0442 | Betrieb | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0443 | Qualität | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0444 | Zielbild | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0445 | Architektur | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0446 | Datenmodell | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0447 | Runtime | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0448 | UX | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0449 | Governance | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0450 | Sicherheit | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0451 | Roadmap | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0452 | Betrieb | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0453 | Qualität | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0454 | Zielbild | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0455 | Architektur | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0456 | Datenmodell | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0457 | Runtime | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0458 | UX | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0459 | Governance | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0460 | Sicherheit | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0461 | Roadmap | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0462 | Betrieb | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0463 | Qualität | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0464 | Zielbild | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0465 | Architektur | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0466 | Datenmodell | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0467 | Runtime | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0468 | UX | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0469 | Governance | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0470 | Sicherheit | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0471 | Roadmap | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0472 | Betrieb | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0473 | Qualität | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0474 | Zielbild | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0475 | Architektur | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0476 | Datenmodell | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0477 | Runtime | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0478 | UX | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0479 | Governance | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0480 | Sicherheit | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0481 | Roadmap | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0482 | Betrieb | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0483 | Qualität | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0484 | Zielbild | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0485 | Architektur | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0486 | Datenmodell | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0487 | Runtime | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0488 | UX | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0489 | Governance | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0490 | Sicherheit | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0491 | Roadmap | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0492 | Betrieb | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0493 | Qualität | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0494 | Zielbild | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0495 | Architektur | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0496 | Datenmodell | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0497 | Runtime | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0498 | UX | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0499 | Governance | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0500 | Sicherheit | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0501 | Roadmap | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0502 | Betrieb | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0503 | Qualität | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0504 | Zielbild | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0505 | Architektur | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0506 | Datenmodell | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0507 | Runtime | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0508 | UX | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0509 | Governance | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0510 | Sicherheit | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0511 | Roadmap | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0512 | Betrieb | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0513 | Qualität | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0514 | Zielbild | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0515 | Architektur | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0516 | Datenmodell | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0517 | Runtime | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0518 | UX | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0519 | Governance | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0520 | Sicherheit | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0521 | Roadmap | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0522 | Betrieb | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0523 | Qualität | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0524 | Zielbild | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0525 | Architektur | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0526 | Datenmodell | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0527 | Runtime | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0528 | UX | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0529 | Governance | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0530 | Sicherheit | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0531 | Roadmap | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0532 | Betrieb | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0533 | Qualität | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0534 | Zielbild | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0535 | Architektur | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0536 | Datenmodell | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0537 | Runtime | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0538 | UX | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0539 | Governance | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0540 | Sicherheit | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0541 | Roadmap | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0542 | Betrieb | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0543 | Qualität | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0544 | Zielbild | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0545 | Architektur | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0546 | Datenmodell | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0547 | Runtime | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0548 | UX | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0549 | Governance | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0550 | Sicherheit | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0551 | Roadmap | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0552 | Betrieb | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0553 | Qualität | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0554 | Zielbild | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0555 | Architektur | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0556 | Datenmodell | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0557 | Runtime | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0558 | UX | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0559 | Governance | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0560 | Sicherheit | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0561 | Roadmap | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0562 | Betrieb | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0563 | Qualität | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0564 | Zielbild | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0565 | Architektur | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0566 | Datenmodell | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0567 | Runtime | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0568 | UX | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0569 | Governance | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0570 | Sicherheit | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0571 | Roadmap | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0572 | Betrieb | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0573 | Qualität | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0574 | Zielbild | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0575 | Architektur | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0576 | Datenmodell | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0577 | Runtime | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0578 | UX | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0579 | Governance | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0580 | Sicherheit | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0581 | Roadmap | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0582 | Betrieb | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0583 | Qualität | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0584 | Zielbild | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0585 | Architektur | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0586 | Datenmodell | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0587 | Runtime | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0588 | UX | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0589 | Governance | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0590 | Sicherheit | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0591 | Roadmap | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0592 | Betrieb | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0593 | Qualität | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0594 | Zielbild | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0595 | Architektur | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0596 | Datenmodell | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0597 | Runtime | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0598 | UX | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0599 | Governance | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0600 | Sicherheit | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0601 | Roadmap | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0602 | Betrieb | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0603 | Qualität | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0604 | Zielbild | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0605 | Architektur | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0606 | Datenmodell | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0607 | Runtime | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0608 | UX | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0609 | Governance | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0610 | Sicherheit | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0611 | Roadmap | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0612 | Betrieb | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0613 | Qualität | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0614 | Zielbild | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0615 | Architektur | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0616 | Datenmodell | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0617 | Runtime | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0618 | UX | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0619 | Governance | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0620 | Sicherheit | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0621 | Roadmap | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0622 | Betrieb | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0623 | Qualität | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0624 | Zielbild | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0625 | Architektur | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0626 | Datenmodell | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0627 | Runtime | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0628 | UX | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0629 | Governance | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0630 | Sicherheit | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0631 | Roadmap | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0632 | Betrieb | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0633 | Qualität | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0634 | Zielbild | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0635 | Architektur | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0636 | Datenmodell | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0637 | Runtime | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0638 | UX | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0639 | Governance | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0640 | Sicherheit | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0641 | Roadmap | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0642 | Betrieb | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0643 | Qualität | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0644 | Zielbild | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0645 | Architektur | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0646 | Datenmodell | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0647 | Runtime | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0648 | UX | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0649 | Governance | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0650 | Sicherheit | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0651 | Roadmap | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0652 | Betrieb | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0653 | Qualität | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0654 | Zielbild | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0655 | Architektur | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0656 | Datenmodell | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0657 | Runtime | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0658 | UX | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0659 | Governance | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0660 | Sicherheit | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0661 | Roadmap | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0662 | Betrieb | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0663 | Qualität | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0664 | Zielbild | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0665 | Architektur | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0666 | Datenmodell | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0667 | Runtime | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0668 | UX | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0669 | Governance | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0670 | Sicherheit | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0671 | Roadmap | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0672 | Betrieb | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0673 | Qualität | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0674 | Zielbild | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0675 | Architektur | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0676 | Datenmodell | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0677 | Runtime | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0678 | UX | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0679 | Governance | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0680 | Sicherheit | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0681 | Roadmap | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0682 | Betrieb | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0683 | Qualität | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0684 | Zielbild | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0685 | Architektur | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0686 | Datenmodell | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0687 | Runtime | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0688 | UX | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0689 | Governance | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0690 | Sicherheit | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0691 | Roadmap | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0692 | Betrieb | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0693 | Qualität | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0694 | Zielbild | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0695 | Architektur | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0696 | Datenmodell | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0697 | Runtime | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0698 | UX | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0699 | Governance | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0700 | Sicherheit | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0701 | Roadmap | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0702 | Betrieb | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0703 | Qualität | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0704 | Zielbild | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0705 | Architektur | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0706 | Datenmodell | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0707 | Runtime | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0708 | UX | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0709 | Governance | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0710 | Sicherheit | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0711 | Roadmap | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0712 | Betrieb | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0713 | Qualität | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0714 | Zielbild | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0715 | Architektur | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0716 | Datenmodell | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0717 | Runtime | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0718 | UX | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0719 | Governance | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0720 | Sicherheit | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0721 | Roadmap | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0722 | Betrieb | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0723 | Qualität | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0724 | Zielbild | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0725 | Architektur | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0726 | Datenmodell | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0727 | Runtime | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0728 | UX | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0729 | Governance | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0730 | Sicherheit | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0731 | Roadmap | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0732 | Betrieb | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0733 | Qualität | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0734 | Zielbild | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0735 | Architektur | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0736 | Datenmodell | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0737 | Runtime | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0738 | UX | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0739 | Governance | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0740 | Sicherheit | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0741 | Roadmap | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0742 | Betrieb | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0743 | Qualität | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0744 | Zielbild | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0745 | Architektur | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0746 | Datenmodell | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0747 | Runtime | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0748 | UX | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0749 | Governance | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0750 | Sicherheit | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0751 | Roadmap | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0752 | Betrieb | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0753 | Qualität | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0754 | Zielbild | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0755 | Architektur | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0756 | Datenmodell | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0757 | Runtime | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0758 | UX | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0759 | Governance | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0760 | Sicherheit | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0761 | Roadmap | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0762 | Betrieb | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0763 | Qualität | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0764 | Zielbild | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0765 | Architektur | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0766 | Datenmodell | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0767 | Runtime | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0768 | UX | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0769 | Governance | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0770 | Sicherheit | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0771 | Roadmap | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0772 | Betrieb | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0773 | Qualität | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0774 | Zielbild | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0775 | Architektur | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0776 | Datenmodell | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0777 | Runtime | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0778 | UX | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0779 | Governance | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0780 | Sicherheit | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0781 | Roadmap | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0782 | Betrieb | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0783 | Qualität | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0784 | Zielbild | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0785 | Architektur | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0786 | Datenmodell | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0787 | Runtime | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0788 | UX | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0789 | Governance | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0790 | Sicherheit | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0791 | Roadmap | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0792 | Betrieb | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0793 | Qualität | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0794 | Zielbild | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0795 | Architektur | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0796 | Datenmodell | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0797 | Runtime | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0798 | UX | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0799 | Governance | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0800 | Sicherheit | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0801 | Roadmap | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0802 | Betrieb | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0803 | Qualität | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0804 | Zielbild | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0805 | Architektur | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0806 | Datenmodell | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0807 | Runtime | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0808 | UX | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0809 | Governance | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0810 | Sicherheit | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0811 | Roadmap | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0812 | Betrieb | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0813 | Qualität | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0814 | Zielbild | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0815 | Architektur | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0816 | Datenmodell | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0817 | Runtime | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0818 | UX | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0819 | Governance | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0820 | Sicherheit | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0821 | Roadmap | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0822 | Betrieb | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0823 | Qualität | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0824 | Zielbild | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0825 | Architektur | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0826 | Datenmodell | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0827 | Runtime | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0828 | UX | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0829 | Governance | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0830 | Sicherheit | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0831 | Roadmap | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0832 | Betrieb | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0833 | Qualität | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0834 | Zielbild | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0835 | Architektur | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0836 | Datenmodell | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0837 | Runtime | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0838 | UX | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0839 | Governance | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0840 | Sicherheit | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0841 | Roadmap | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0842 | Betrieb | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0843 | Qualität | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0844 | Zielbild | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0845 | Architektur | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0846 | Datenmodell | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0847 | Runtime | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0848 | UX | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0849 | Governance | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0850 | Sicherheit | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0851 | Roadmap | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0852 | Betrieb | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0853 | Qualität | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0854 | Zielbild | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0855 | Architektur | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0856 | Datenmodell | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0857 | Runtime | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0858 | UX | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0859 | Governance | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0860 | Sicherheit | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0861 | Roadmap | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0862 | Betrieb | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0863 | Qualität | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0864 | Zielbild | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0865 | Architektur | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0866 | Datenmodell | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0867 | Runtime | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0868 | UX | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0869 | Governance | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0870 | Sicherheit | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0871 | Roadmap | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0872 | Betrieb | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0873 | Qualität | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0874 | Zielbild | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0875 | Architektur | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0876 | Datenmodell | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0877 | Runtime | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0878 | UX | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0879 | Governance | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0880 | Sicherheit | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0881 | Roadmap | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0882 | Betrieb | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0883 | Qualität | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0884 | Zielbild | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0885 | Architektur | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0886 | Datenmodell | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0887 | Runtime | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0888 | UX | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0889 | Governance | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0890 | Sicherheit | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0891 | Roadmap | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0892 | Betrieb | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0893 | Qualität | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0894 | Zielbild | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0895 | Architektur | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0896 | Datenmodell | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0897 | Runtime | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0898 | UX | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0899 | Governance | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0900 | Sicherheit | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0901 | Roadmap | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0902 | Betrieb | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0903 | Qualität | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0904 | Zielbild | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0905 | Architektur | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0906 | Datenmodell | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0907 | Runtime | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0908 | UX | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0909 | Governance | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0910 | Sicherheit | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
0911 | Roadmap | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
0912 | Betrieb | Kantengewichte müssen Konfidenz beeinflussen, damit schwache Relationen nicht überbewertet werden.
0913 | Qualität | Inferenzregeln sind als Ausbaupfad vorgesehen, aber bewusst in Phasen gestaffelt.
0914 | Zielbild | Domainpacks sind die zentrale Steuerungsschicht für Typen, Regeln, Policies und Expert-Matching.
0915 | Architektur | Domainpacks trennen Basiswissen von Tenant-spezifischen Overlays und bleiben so wartbar.
0916 | Datenmodell | Pack-Lifecycle mit Draft, Staged, Active und Retired steuert sichere Evolution.
0917 | Runtime | Breaking Changes in Domainpacks erfordern definierte Migrationen.
0918 | UX | Late Binding erlaubt persistierte Artefakte trotz noch offener Typentscheidung.
0919 | Governance | Der Generic-Container wirkt als sichere Brücke bis zur finalen Typbindung.
0920 | Sicherheit | Type-Binding arbeitet mit Kandidatenliste, Confidence und Margin-Schwellen.
0921 | Roadmap | Compliance-Regeln dürfen Typauswahl deterministisch einschränken oder fixieren.
0922 | Betrieb | Artefakttypen sind funktionale Einheiten mit Darstellung, Prompt-Repräsentation, Verknüpfung und Metadaten.
0923 | Qualität | Abhängigkeiten zwischen Artefakten steuern Reihenfolge, Readiness und Kontextnutzung.
0924 | Zielbild | Cluster-Limits sichern Human-Scale-Navigation auch bei wachsendem Graph.
0925 | Architektur | Freigabe-Gates implementieren Human-in-the-loop ohne den Arbeitsfluss zu blockieren.
0926 | Datenmodell | Unapproved-Inhalte bleiben kontextnutzbar, aber mit reduzierter Gewichtung.
0927 | Runtime | Feedback-Schleifen erzeugen organisationales Lernen über Knowledge-Items.
0928 | UX | Falsch markiertes Wissen wird sofort deaktiviert, um Qualitätsdrift zu begrenzen.
0929 | Governance | UI/UX folgt dem Prinzip: strukturorientiert, minimal invasiv, sofort bedienbar.
0930 | Sicherheit | Layout-Presets und Sidepanel-Mechanik erhöhen Anpassbarkeit ohne Produktfragmentierung.
0931 | Roadmap | Kontextmenüs sind status- und typsensitiv und priorisieren die häufigsten Aktionen.
0932 | Betrieb | Strukturschutz über structure_lock blockiert Merge/Split kontrolliert und transparent.
0933 | Qualität | Interaktive Prompt-Karten bleiben Chat-nativ statt separater Wizard-Logik.
0934 | Zielbild | Settings bündeln zentrale Steuerung und reduzieren verstreute Konfigurationspfade.
0935 | Architektur | Tutorial UX setzt auf Welcome-Panel, Floating Chip und begrenztes Spotlight.
0936 | Datenmodell | Gamification bleibt bewusst moderat, um B2B-Vertrauen zu wahren.
0937 | Runtime | Onboarding fokussiert die ersten kritischen Handlungen statt voller geführter Tour.
0938 | UX | Das Formatkonzept verschiebt von Markdown-only zu einem kanonischen Blockmodell.
0939 | Governance | Blocktypen wie text, table, image und embed_reference bilden ein gemeinsames Inhaltsfundament.
0940 | Sicherheit | Adapter-Prinzip trennt Ingest, Normalisierung und Rendering pro externem Format.
0941 | Roadmap | Externe Systeme sind in v1 read-first, write-back ist bewusst verschoben.
0942 | Betrieb | Format-Routing erfolgt regelbasiert, deterministisch und auditierbar.
0943 | Qualität | Bildgenerierung erfordert Confirm-before-execute und vollständige Tracebarkeit.
0944 | Zielbild | Block-Operationen müssen undo-fähig in die bestehende Patch-Mechanik passen.
0945 | Architektur | Google Sheets und Slides werden als read-only Quellen über referenzierbare Blöcke integriert.
0946 | Datenmodell | MCP-Einsatz wird im Formatkonzept klar abgegrenzt und auf sinnvolle Fälle reduziert.
0947 | Runtime | Indirect-Provider nutzen Context-Envelopes mit Mindestschema und Qualitätskontrollen.
0948 | UX | Provider-Runtime behandelt Fehlerklassen, Redaction und Fallbacks als Produktionspflicht.
0949 | Governance | Provider-Telemetrie ergänzt Kosten, Fallback-Gründe und Fehlerklassen für Betriebstransparenz.
0950 | Sicherheit | Health-Endpunkte liefern laufende Sichtbarkeit auf Providerzustände.
0951 | Roadmap | Mikroplanung führt einen sichtbaren Execution Plan als strukturierte Schrittliste ein.
0952 | Betrieb | Mikroplanung ist Domainpack-first und nutzt LLM für Reihenfolge und Formulierung.
0953 | Qualität | Step-Kinds wie search, ensure_input, synthesize und write strukturieren den Ablauf.
0954 | Zielbild | Plan-Revisionen sind explizit versioniert und trennen Retry von Replan.
0955 | Architektur | Token-Budgets werden deterministisch pro Step-Kind gesetzt.
0956 | Datenmodell | Fehlende Domainpack-Struktur führt auf definierte Minimalpläne statt zufällige LLM-Entscheidungen.
0957 | Runtime | TraceEvents machen Plan- und Step-Verlauf überprüfbar und debuggbar.
0958 | UX | Sharing wird in Stufen ausgebaut: Permalinks, Tokens, Gast-Invite und Domain-Mapping.
0959 | Governance | UUID-basierte Public-IDs schaffen stabile Deep Links für Graph und Artefakt.
0960 | Sicherheit | Read-only Share-Tokens ermöglichen virale Sichtbarkeit ohne sofortige Kontomitgliedschaft.
0961 | Roadmap | Share-Scopes trennen body, context und full mit klaren Sicherheitsgrenzen.
0962 | Betrieb | Ablaufpflicht und Revocation sind fest eingeplante Schutzmechanismen.
0963 | Qualität | Gast-Invite ergänzt tenantweites Sharing um workspace-spezifische Kollaboration.
0964 | Zielbild | SMTP-Versand bleibt optional, manueller Link-Versand ist als Fallback vorgesehen.
0965 | Architektur | Tenant-Domain-Mapping steuert Auto-Assign kontrolliert und vermeidet Freemail-Fehlzuordnung.
0966 | Datenmodell | Registrierungsszenarien bleiben transparent, damit Governance und UX zusammenpassen.
0967 | Runtime | Plusideas dokumentiert bewusst geparkte Ideen für Automation und Integrations-Hubs.
0968 | UX | Automation wird als Trigger-Action-Logik für Routine- und Qualitätsaufgaben verstanden.
0969 | Governance | Dead-letter-Recovery ist als frühe robuste Automation mit hohem Betriebsnutzen priorisiert.
0970 | Sicherheit | Integrations-Hub-light fokussiert Verbindungszustand, Fehlerbild und letzten Sync.
0971 | Roadmap | Source-Catalog und Provenance erhöhen Nachvollziehbarkeit von Wissensherkünften.
0972 | Betrieb | Governance-by-default setzt Data-Classification bereits im Source-Modell durch.
0973 | Qualität | Die Roadmap folgt phasenweiser Risikoentlastung statt Big-Bang-Transformation.
0974 | Zielbild | Qualitätsgates koppeln Umsetzung an Evidenz, Tests und beobachtbare KPIs.
0975 | Architektur | Sicherheitsprinzipien priorisieren Redaction, Scope-Disziplin und Tenant-Isolation.
0976 | Datenmodell | Die Gesamtarchitektur bleibt modular, aber durch Contracts stark deterministisch.
0977 | Runtime | Das Produkt verbindet kreative KI-Arbeit mit kontrollierbarer Unternehmensfähigkeit.
0978 | UX | Die Konzepte sind auf inkrementelle Implementierung mit klaren Tickets zugeschnitten.
0979 | Governance | Cross-Dokument-Konsistenz ist entscheidend, damit Sprints und Tickets belastbar bleiben.
0980 | Sicherheit | MVP-Entscheidungen werden explizit von späteren Ausbauten abgegrenzt.
0981 | Roadmap | Der Workbench-Ansatz kombiniert Geschwindigkeit, Strukturklarheit und Auditierbarkeit.
0982 | Betrieb | Der gesamte Konzeptstand zeigt eine klare Balance aus Produktnutzen und Betriebsrealität.
0983 | Qualität | Die AI Workbench verbindet Chat und Graph in einem durchgehenden Arbeitsmodus.
0984 | Zielbild | Der zentrale Mehrwert liegt in der schnellen Umwandlung von Eingaben in strukturierte Artefakte.
0985 | Architektur | Das Zielbild priorisiert Time-to-First-Value unter zehn Minuten bis zum ersten freigegebenen Artefakt.
0986 | Datenmodell | Persistenzstatus und Freigabestatus sind bewusst getrennt, um Flow und Governance zu kombinieren.
0987 | Runtime | Der universelle Graph dient als semantische Laufzeitstruktur statt reiner Visualisierung.
0988 | UX | Semantischer Zoom steuert gleichzeitig Darstellungstiefe und Kontextmenge für die KI.
0989 | Governance | Die Blau-Grau-Logik trennt bestätigte Inhalte von Vorschlägen transparent und lernbar.
0990 | Sicherheit | Undo/Redo ist ein Kernprinzip, weil Auto-Confirm den Default-Workflow beschleunigt.
0991 | Roadmap | Das Rollenmodell erweitert MVP-Rollen um Viewer, Approver, Workspace-Admin und Integration-Admin.
0992 | Betrieb | Multi-Tenant-Isolation wird logisch strikt durchgesetzt, auch bei gemeinsamer Datenbank.
0993 | Qualität | Managed SaaS ist als Betriebsmodell festgelegt und prägt Security- und Compliance-Design.
0994 | Zielbild | Knowledge Intake kombiniert Unternehmenswissen, externe Quellen und laufende Lernsignale.
0995 | Architektur | RAG ist als Hybrid aus Chunking, Retrieval und Graph-Kontext gedacht.
0996 | Datenmodell | Lange Inhalte werden über Tier-1-Summaries und Tier-2-Chunks effizient handhabbar.
0997 | Runtime | Body-Trunkierungsprobleme im Prompt wurden als kritische Qualitätsrisiken identifiziert.
0998 | UX | Suche, Kontext und Nachbarartefakte brauchen klare Labeling-Regeln, um Prompt-Verwechslungen zu vermeiden.
0999 | Governance | GraphRAG-Cluster-Summaries sollen globale Struktur in kurze retrievalfähige Kontexte verdichten.
1000 | Sicherheit | Edge-Typen werden als formaler Contract mit Richtung, Stärke und Transitivität definiert.
1001 | Ticket-Mapping | UX-Navigation/Fokus: TKT-318, TKT-319, TKT-320.
1002 | Ticket-Mapping | Split Intelligence: TKT-321, TKT-322, TKT-323, TKT-324, TKT-325, TKT-326, TKT-327, TKT-328.
1003 | Ticket-Mapping | Optimization Loop: TKT-329, TKT-330, TKT-331, TKT-332, TKT-333, TKT-334.
1004 | Ticket-Mapping | Multi-Format Rollout: TKT-FMT-341, TKT-FMT-342, TKT-FMT-343, TKT-FMT-344, TKT-FMT-345, TKT-FMT-346, TKT-FMT-347, TKT-FMT-348, TKT-FMT-349.

---

## 2. Interaktion, Workbench & Onboarding

Dieser Block bündelt alle Detailfestlegungen zur Bedienung der Workbench, zu Visualisierung, Ask Me, Kontextmenüs, Layouts und Onboarding.

### Quelle: `docs/konzept-ux.md`

# AI Workbench (Enterprise) — Detailkonzept UI/UX

Stand: 2. März 2026

> Dieser Text ist aus [konzept.md](konzept.md) ausgelagert.
>
> Zweck: Alle UI/UX-Festlegungen (Interaktion, Workbench, Zoom, Menüs, Onboarding,
> visuelle Semantik, Registry-Views) liegen gebündelt in einem Dokument.
>
> Hinweis zur Nummerierung: Die Abschnittsnummern (§4.1–§4.8) wurden bewusst beibehalten,
> damit bestehende Verweise („vgl. §4.6“) weiterhin eindeutig bleiben.

---

## Ticket-Mapping (Update 7. März 2026)

| UX-Cluster | Tickets | Abdeckung im Konzept |
|---|---|---|
| Fokuszentrierte Graph-Navigation | TKT-318 | §4.1 (Graph als Primärfokus), §4.4 (Navigation), §4.5 (Kontextmenü/Fokus setzen) |
| Dynamischer Fokus-Zoom & Hierarchie-Hervorhebung | TKT-319 | §4.3 (Semantischer Zoom), §4.1 (Fokusgraph/Fokusartefakt) |
| Minimap-Navigation (Click-to-Center / Drag-to-Pan) | TKT-320 | §4.1 (Graph live + Navigation), §4.4 (Bedienung) |

---

## 4) Interaktion & UX-Mechanik
### 4.1 Arbeitsmodus: Chat + Graph Workbench
- Nutzer arbeitet im Chat (Intent, Generierung, Steuerung).
- Der Graph visualisiert Struktur, Kontexte, Artefakte, Abhängigkeiten.
- **Layout-Prinzip (Festlegung):** Beide Elemente sind gleichzeitig verfügbar.
- **Räumliche Metapher:** Graph als „Horizont/Sternenkreisbogen“ im oberen Bereich, Chat dauerhaft darunter.
- **Layout-Varianten (Festlegung):** Der Darstellungsmodus ist per `Settings > apperance` umschaltbar.
  - `Sternenhorizont + Chat unten` (Default)
  - `Chat links + Graph rechts`
  - `Graph links + Chat rechts`
  - `Dual Full` (50/50, mit Splitter)
  - `Focus Chat` (Graph als Minimap/kompakt)
  - `Focus Graph` (Chat kompakt mit Eingabeleiste)
- Ziel: Kontext bleibt sichtbar, während Eingaben/Iteration im Chat ohne Moduswechsel laufen.
- **Fokusregel (Festlegung):** Der primäre kognitive Fokus liegt auf der Struktur oberhalb des Chats; der Chat dient als Steuer- und Generierungsfläche.
- **Aktualität (Festlegung):** Die Graphansicht ist stets live aktuell und zeigt Strukturänderungen sofort.

Realtime-Update-Mechanismus (Festlegung MVP):
- Primär: **Polling** (`GET /graphs/{graph_id}/view?zoom=...` alle 2–5 Sekunden, wenn Chat aktiv ist). Einfach, zuverlässig, MVP-gerecht.
- Optional (opt-in per Feature-Flag `REALTIME_ENABLED`): **WebSocket/Socket.io** — Server pusht `graph_patch`-Events nach Patch-Persist; Client merged optimistisch.
- Festlegung: Im MVP ist Polling der Default; WebSocket wird als separates Feature bereitgestellt sobald Polling-Latenz nicht mehr akzeptabel.
- Konfliktstrategie (Festlegung): Last-Write-Wins auf Feld-Ebene; Konflikte werden als `conflict`-Event in `trace_events` protokolliert.
- Multi-Graph-View (Festlegung): Eine View kann mehrere Graphen enthalten.
- Graph-Navigation (Festlegung): Wechsel zwischen Graphen per Klick und Tastenkürzel.
- Fokusgraph (Festlegung): Ein aktiver Graph steht im Fokus und wird visuell hervorgehoben.
- Fokusartefakt (Festlegung): Innerhalb des aktiven Graphen kann ein einzelnes Artefakt als Fokusartefakt hervorgehoben werden.
- Graph-Suche (Festlegung): Suche navigiert zu Graphen, deren Artefakte auf die Suchanfrage matchen.
- Suchscope (Festlegung C): Umschaltbar per Toggle `Workspace | Tenant` mit optionalen Filtern (Workspace/Graph).
- Suchranking (Festlegung): erste 3 Treffer nach `zuletzt geändert`, danach Sortierung nach Relevanz.
- Smart Queries (Festlegung C): vordefinierte/speicherbare Smart Queries erst ab Phase 2; MVP startet mit freier Suche.
- Suchtyp (Festlegung A): Semantische Suche ist bereits im MVP enthalten.
- Ergebnis-Erklärung (Festlegung A): Jedes Suchergebnis zeigt einen knappen „Warum gefunden“-Hinweis.
- Such-Trefferaktion (Festlegung B): Klick öffnet zuerst eine Vorschau; von dort optionaler Sprung zum Graph/Fokusartefakt.
- Vorschau-Container (Festlegung B): Suchvorschau wird als Sidepanel dargestellt.
- Sidepanel-Position (Festlegung A): Standardposition rechts.
- Sidepanel-Breite (Festlegung B): per Splitter verstellbar.
- Sidepanel-Persistenz (Festlegung A): zuletzt gewählte Breite wird lokal pro Gerät/Browser gespeichert.
- Sidepanel-Rolle (Festlegung B): generisches Detailpanel für Suche, Artefaktvorschau und Trace-/Kontextdetails.
- Sidepanel-Struktur (Festlegung A): interne Tabs im Sidepanel (z. B. `Preview`, `Context`, `Trace`).
- Sidepanel-Tabreihenfolge (Festlegung A): `Preview` → `Context` → `Trace`.
- Sidepanel-Starttab (Festlegung B): zuletzt genutzter Tab wird gemerkt und wieder geöffnet.
- Sidepanel-Tab-Persistenz (Festlegung A): lokal pro Gerät/Browser.
- Naming (Festlegung B): Neue Cluster/Graphen werden initial automatisch durch AI benannt; Nutzer kann sofort umbenennen.
- Naming-Schema (Festlegung C): Namensschema ist pro Domainpack konfigurierbar (mit Default-Schema).
- Rename-Sync (Festlegung A): Bei Umbenennung eines Graphen synchronisiert die AI verknüpfte Labels/Bezüge automatisch.
- Audit-Markierung (Festlegung A): Rename-Propagation wird als eigener Change-Typ `rename_propagation` protokolliert.
- Propagation-Scope (Festlegung A): Rename-Propagation wirkt nur innerhalb des aktiven Graphen.
- Erweiterte Propagation (Festlegung A): Optional als explizite Nutzeraktion „auch in verbundenen Graphen anwenden“.
- Zielauswahl (Festlegung A): Bei erweiterter Propagation werden alle verbundenen Graphen automatisch einbezogen.
- Bestätigung (Festlegung C): Vor graphübergreifender Propagation erscheint eine Bestätigung mit Option „nicht mehr fragen“ pro Nutzer.
- Präferenz-Scope (Festlegung A): „nicht mehr fragen“ gilt ausschließlich für Rename-Propagation.

### 4.2 Blau/Grau Logik
- **Blau (confirmed):** vom System erzeugt und **persistiert** (Auto-confirm nach Regeln).
- **Grau (proposed):** Vorschläge/antizipierte nächste Deliverables oder Strukturblöcke.

**UX-Semantik (Festlegung, normativ):** `confirmed` (Blau) bedeutet „persistiert / real“ — **nicht** „vom User geprüft“. User-Freigabe heißt `approved` (Freigabestatus). Diese Trennung ist verbindlich für UI-Labels und Onboarding: **Blau = systemseitig gesichert; Freigegeben = User hat Accept gedrückt.**

**Festlegung:** Vollautomatisches Bestätigen (Auto-confirm). AI-Änderungen werden sofort persistiert.

**Konsequenz:** Es braucht extrem leichtes **Undo/Redo** statt „commit/reject“.
- UI: `Undo`/`Redo` (Toolbar + Shortcut)
- Chat: Commands `undo`, `redo`, optional `revert <trace_id>`
- Jede AI-Aktion erzeugt einen `trace_id` als Revisionsanker.
- **Undo-Policy (Festlegung MVP):** mindestens 20 Schritte **workspace-weit** (sessionübergreifend).

**Horizont-Verhalten bei neuen Themen (Festlegung):**
- Neue Themenzweige erscheinen zunächst als **graue Vorahnung** (Prognose).
- Bei fortgesetzter Arbeit (mehr Input/Bezug im Chat) verdichten sie sich sichtbar zu stabilen, bestätigten Strukturelementen.

**Artefakt-Vorschlagszustand (Festlegung):**
- Von der AI vorgeschlagene Artefakte erscheinen zunächst **grau/gestrichelt**.
- Bestätigung erfolgt per **Klick** im Graph oder per **Chat-Befehl**.
- Status-Trennung (Festlegung): **Persistenzstatus** und **Freigabestatus** sind getrennt.
  - Persistenzstatus: Änderungen werden durch Auto-confirm sofort gespeichert.
  - Freigabestatus: fachliche Verwendung in nachgelagerten Freigabe-Gates erst nach `approve`.
- Default-Statusregel (Festlegung): Neu erzeugte AI-Artefakte starten als `persisted_unapproved` (= `artifacts.status = confirmed` + `artifacts.approval_status = unapproved`), bis der Nutzer sie freigibt.
- Kontextregel bleibt aktiv: `persisted_unapproved` darf als Kontext einfließen, aber mit reduzierter Gewichtung.

Status-UX-Vereinfachung (Festlegung): Die primäre UI zeigt drei vereinfachte Ebenen:
- **Vorschlag** (grau/gestrichelt) = `artifacts.status = proposed`
- **Bestätigt** (blau) = `artifacts.status = confirmed`
- **Freigegeben** (grüner Badge) = `artifacts.approval_status = approved`
- `quality_status` wird **nicht** dauerhaft prominent angezeigt; er erscheint nur kontextuell in der Detailansicht/Artefaktkarte (kein permanenter Badge in der Graph-Ansicht).
- Ersthinweis Blau/Grau (Festlegung): Beim ersten Erscheinen von `proposed`-Elementen wird einmalig ein Tooltip eingeblendet: „Grau = KI-Vorschlag — klicken zum Bestätigen." Nicht erneut anzeigen nach Dismiss (lokal gespeichert).

**Typ offen (Late Binding, normativ):**
- Ein Artefakt **MAY** `confirmed` (blau) sein, obwohl sein finaler `artifact_type` noch nicht gebunden ist.
- In diesem Fall **MUST** die UI einen dezenten Badge „Typ offen“ anzeigen, wenn `artifact_type_binding_status != bound`.
- Typ-Offenheit **MUST NOT** die Arbeit blockieren (Flow-first). Das System arbeitet weiter und nutzt bis zur Bindung `generic_container` + Kandidatenmenge für Kontextbildung und Vorschläge.

### 4.3 Semantischer Zoom (Pflicht für MVP)
- Zoom-Level steuert:
  - sichtbare Detailtiefe (Nodes/Edges)
  - Umfang des AI-Kontexts (PromptAssembler)
  - Tiefe/Anzahl der Vorschläge (Grau)
- Zoom-Ersthinweis (Festlegung): Beim ersten Zoom-Wechsel eines Nutzers erscheint einmalig ein Tooltip: „Zoom steuert Detailgrad und KI-Kontext." Nicht erneut nach Dismiss (lokal gespeichert).

**Zoom-Level-Definition (Festlegung MVP, normativ): 3 deterministische Level**

| Level | Name | Sichtbar im Graph | KI-Kontext |
|---|---|---|---|
| 1 | Übersicht | Node-Titel + Status-Badge; kein Body; Edges | Nur Titel + Typ |
| 2 | Mittel | Titel + Status-Badge + Kurzvorschau (erste Zeile Body) | Titel + Typ + Snippet |
| 3 | Detail | Voller Artefakt-Inhalt (Vollansicht) | Vollständiger Artefakt-Inhalt |

- Slice-Contract: Jeder Level liefert exakt diese Felder — keine dynamischen Ausnahmen ohne explizite Erweiterung des Contracts.
- Level-Wechsel ist deterministisch (kein flüssiges Scrollen); UI zeigt aktuellen Level klar an.
- 4+ Level sind Phase-2-Scope.

### 4.4 Navigation & Bedienung
- Tastenkürzel sind Teil des MVP für schnelle Navigation durch Artefakte und Strukturen.
- Minimum: Fokuswechsel Chat/Graph, nächstes/vorheriges Artefakt, Undo/Redo, Öffnen/Schließen Vollansicht.
- Interaktive Dialogkarten (Festlegung, MVP-light): Der Chat unterstützt strukturierte Antwortkarten mit auswählbaren Optionen (`single-select`, `multi-select`) und optionalem Freitextfeld.
- Dialogkarten sind Chat-Primitive (keine Sondermodalität): sie erscheinen als normale Assistant-Nachrichten mit Interaktionsstatus `open|answered|expired|cancelled`.
- Antwortregel (Festlegung): Pro Dialogkarte wird genau eine Nutzerantwort persistent gespeichert; Mehrfachklicks sind idempotent.
- Accessibility (Festlegung): Optionen sind per Tastatur vollständig nutzbar (Tab/Shift+Tab, Enter/Space, Esc zum Abbruch).
- UI-Einfachheit (Festlegung): möglichst reduzierte Oberfläche mit zentralem `Settings`-Einstieg (Icon).
- Settings-Pattern (Festlegung): `Settings` öffnen als **Modal mit Sidebar-Tabs**.
- Personal-Expert-Konfiguration liegt als Teil der `Settings` (kein separater Hauptbereich in der Navigation).
- Settings-Informationsarchitektur (Festlegung): klare optische Hierarchie je Tab — **Basics oben**, komplexe Detailoptionen tiefer/sekundär.
- Kein Wizard-Flow; Konfiguration bleibt direkt, strukturiert und dauerhaft zugänglich.
- Verbindliche Top-Level-Tabs (MVP, Stand 4.03.2026): `Account`, `apperance`, `Personal Expert`, `Other Experts`, `Domainpacks`, `Search`.
- Tab-Prinzip (Festlegung): `Other Experts` ist ein eigener Settings-Tab und kein Unterabschnitt von `Personal Expert`.
- Account-/Session-Aktionen (Festlegung): Logout liegt außerhalb des Settings-Dialogs (Profilmenü), nicht als Settings-Option.
- Ergänzende Tabs (MVP-light): `Tool Permissions` (tenant-policy-gesteuert für `tenant_admin`) und `Onboarding`.
- Onboarding-Reset (Festlegung): `Settings > Onboarding > Onboarding zurücksetzen` löscht nur `onboarding_stage`; alle anderen UI-Präferenzen bleiben unverändert.
- Sprache (Festlegung): Standardsprache ist **Englisch**; Sprache ist in `Settings > apperance` umschaltbar.
- Sprache (UI-Reihenfolge, Festlegung): In `Settings > apperance` steht Sprache vor Theme/Daymode-Optionen.
- Sprachscope (Festlegung B): Spracheinstellung gilt für UI **und** Standardausgabe des persönlichen Experts.
- Artefakt-Sprache (Festlegung B): pro Artefakt separat setzbar; Default folgt der UI/Expert-Sprache.
- Mixed-Language-Verhalten (Festlegung A): Bei gemischter Spracheingabe erkennt das System die Sprache automatisch und passt die Ausgabe an; ein kurzer Hinweis („switched output language“) wird angezeigt.
- Darstellung (Festlegung): Layout-Presets können vom Nutzer jederzeit gewechselt werden.
- Startverhalten Layout (Festlegung B): zuletzt genutzter Layoutmodus wird **lokal pro Gerät/Browser** gespeichert und beim Start wiederhergestellt.
- Priorität Layoutpräferenz (Festlegung A): User-Präferenz hat immer Vorrang; Workspaces überschreiben den Modus nicht.
- UI-Reset (Festlegung A): `Settings > apperance` enthält einen „Reset UI Preferences“-Button für lokale Anzeigepräferenzen (Layout, Sidepanel-Breite, Sidepanel-Tab).
- Reset-Verhalten (Festlegung A): Reset wirkt sofort ohne zusätzliche Bestätigung.
- Reset-Feedback (Festlegung): Nach dem Reset erscheint ein kurzer Hinweis („UI preferences reset").
- Reset-Trace (Festlegung A): kein zusätzlicher Trace-Eintrag, nur UI-Toast.
- `About me` Ownership (Festlegung): In `Settings > Account` steuert ein Modus `By me | By my Expert`, **wer** den Text pflegt.
- `About me` Editierregel (Festlegung): Bei `By me` ist das Feld editierbar; bei `By my Expert` ist das Feld read-only/gesperrt.
- Personal-Expert-Abgrenzung (Festlegung): `About me` wird nicht im Tab `Personal Expert` bearbeitet.
- Avatar-Eingabe (Festlegung): Profilbild wird per Datei-Upload (Image-File) gesetzt; URL-Eingabe ist kein UI-Pfad.

UX-Detailregel:
- Mikro-Interaktionen und UI-Feinheiten (z. B. Timing, Spacing, kleine Hinweise, Default-Fokus) werden nach Best Practices umgesetzt, ohne separate fachliche Freigabe.

---

### 4.4a Ask Me — Adaptives LLM-Interview (Phase 4 / SPRINT-4.2)

**Ziel:** Der Graph fragt den Nutzer adaptiv aus, statt auf manuellen Input zu warten. Ask Me löst das „Blank Page Problem" für neue und bestehende Artefakte.

#### Aktivierung
- **Kontextmenü** am Artefakt: „Ask Me starten" (neues Artefakt) oder „Was fehlt noch?" (bestehendes Artefakt → Lückenanalyse)
- **Chat-Aktion**: `/ask-me` oder Button in der Chat-Input-Leiste

#### UX-Mechanik
- **QuestionBar** wird über der Promptzeile eingeblendet (nicht-modal, Chat bleibt scrollbar).
- Immer genau **eine Frage** sichtbar — kein Fragebogen-Modus.
- Jede Frage enthält **3–4 vorformulierte Antwort-Chips** (Optionswahl) + Freitextfeld.
- Zusätzlich immer verfügbar: **„Andere Formulierung?"** (Rephrase, in-place, keine Session-Unterbrechung).
- **X-Button** beendet die Session; der Personal Expert postet eine Zusammenfassung als Chat-Nachricht.
- **Fortschrittshinweis**: dezenter Text „Frage N / ~M" in der QuestionBar.
- Ab Frage 5: **Suggest-Banner** „Genug für ersten Entwurf — Artefakt erstellen?" (Ja / Weiter).

#### Speculative Prefetch (Performance-Modell)
- Die LLM plant intern **2–3 Fragen im Voraus** mit Antwortoptionen in einem einzigen LLM-Call.
- **Optionswahl** → kein weiterer LLM-Call (Prefetch-Cache wird genutzt).
- **Freitext-Antwort** → LLM-Call für Neuplanung.
- Nach **2 aufeinanderfolgenden Freitext-Antworten** → vollständiger Cache-Reset.
- Ziel: ~80% der Fragen ohne LLM-Latenz beantwortbar.

#### Persistenz & Context-Konsolidierung
- Jede Antwort wird **sofort** in den Kontext des Artefakts/Graphs gemerged — kein Verlust bei Abbruch.
- Bei widersprüchlichen Antworten gewinnt die spätere; Widersprüche werden bei der Summary gemeldet.
- Session-Summary beim Schließen enthält: _Was wir geklärt haben_ / _Offene Punkte_ / _Jetzt formulierbar_.

#### Reverse-Modus: Lückenanalyse auf bestehende Artefakte
- Ask Me kann auf ein **bestehendes Artefakt** angewendet werden.
- Die LLM analysiert Artefakt-Inhalt gegen die **QA-Kriterien des Domainpacks** und stellt nur Fragen zu fehlenden Punkten.
- Activation: Kontextmenü → „Was fehlt noch?"
- Summary nach Abschluss: „Alle Lücken geschlossen" oder „Verbleibende Lücken: …"

#### Quality Chip Badge (Async Open Questions)
- Offene Ask-Me-Fragen einer geschlossenen Session bleiben als **Badge am Quality Chip** sichtbar: `◉ 3 offene Fragen`.
- Klick öffnet Details-Bereich „Offene Fragen" mit Liste + „Jetzt beantworten"-Button.
- Button öffnet Session im **Resume-Modus** (Fortsetzung, kein Neustart).
- Badge verschwindet, wenn alle Fragen beantwortet oder Session verworfen.

#### Abgrenzung zu Dialogkarten (§4.4)
- Dialogkarten sind **Chat-Primitive** (erscheinen als Assistenznachrichten im Chat-Verlauf).
- Die Ask-Me-QuestionBar ist eine **persistente Chat-Overlay-Komponente** oberhalb der Eingabeleiste — kein Chat-Message-Format.
- Beide Mechaniken können gleichzeitig aktiv sein und schließen sich nicht aus.

**Tickets:** TKT-349 (Backend Session + Prefetch), TKT-350 (Context Persistence), TKT-351 (UI QuestionBar), TKT-352 (Reverse-Modus), TKT-353 (Quality Chip Badge), TKT-354 (Domainpack-Integration)

---

### 4.5 Artefakt-Kontextmenü (Rechtsklick / Long-Press)

**Designprinzipien (Festlegung):**
- Max. 9 Einträge auf der ersten Ebene; seltene Aktionen hinter „Mehr…" (ausgeklappt).
- Menü ist **dynamisch**: Inhalt und Hervorhebung passen sich an Artefakt-Typ und Status an.
- Tastenkürzel werden direkt im Menü angezeigt (Cmd/Ctrl-Variante je OS).
- Mobile/Tablet: Long-Press öffnet dasselbe Menü.
- Barrierefreiheit (Festlegung): Menü vollständig per Tastatur erreichbar (Shift+F10 öffnet; Pfeiltasten navigieren; Enter bestätigt; Esc schließt).

**Hauptmenü – Reihenfolge = Priorität (Festlegung):**

| # | Eintrag | Shortcut | Anzeige-Bedingung | Kommentar |
|---|---------|----------|-------------------|-----------|
| 1 | Öffnen / Vollansicht | ⏎ | immer | Primäraktion |
| 2 | Fokus setzen (zentrieren + Highlight) | F | immer | Kern-Feature Workbench |
| 3 | **Bestätigen** (fett, blau) | — | nur bei `proposed` (grau) | Tritt an Stelle von Freigeben |
| 4 | **Freigeben / Approve** (fett, grün) | A | nur bei `unapproved` (blau) | Human-in-the-Loop |
| 5 | Bearbeiten | E | immer | öffnet Artefakt-Overlay (Detail + Edit) |
| 6 | AI verbessern > | Cmd+I | immer | Untermenü: Rewrite / Erweitern / Trade-offs / Risiken |
| 7 | Verknüpfen mit… | V | immer | Edge erstellen (`alternative_to`, `supports`, `depends_on` …) |
| 8 | Duplizieren | D | immer | Kopie im selben Graph |
| 9 | Löschen | Del | immer | Soft-Delete mit Undo-Toast |
| — | **Ask Me starten** | — | immer | Öffnet Ask-Me-Interview für dieses Artefakt (§4.4a) |
| — | **Was fehlt noch?** | — | nur bei `confirmed` Artefakten mit Content | Öffnet Ask-Me Reverse/Lückenanalyse-Modus (§4.4a) |

Statusregel (Festlegung): Eintrag 3 (`Bestätigen`) und Eintrag 4 (`Freigeben`) schließen sich gegenseitig aus; bei `confirmed + approved` erscheint stattdessen „Freigabe widerrufen".

**Typ-spezifische Erweiterungen im Hauptmenü (Festlegung):**

| Artefakt-Typ | Zusätzliche Einträge | Position |
|---|---|---|
| `research_dataset` | Evidence anzeigen / hinzufügen | nach Öffnen (Rang 2) |
| `research_dataset` | Quellen prüfen; Refresh | nach Evidence |
| `decision_doc` | Trade-offs generieren; Alternativen vergleichen | nach AI verbessern |
| `strategy_outline` | Roadmap ableiten; Risiken extrahieren | nach AI verbessern |
| `solution_space` | Optionen vergleichen (Matrix öffnen) | nach AI verbessern |
| `project_plan` | Mikro-Pläne synchronisieren | nach AI verbessern |

**„Mehr…"-Untermenü (Festlegung):**
- Status ändern → `Draft | In Review | Approved | Archived`
- Milestone / Fälligkeitsdatum setzen
- Owner / Verantwortlichen ändern
- Tags / Labels
- Als Vorlage speichern
- Deep Research dazu starten (bei `research_dataset` im Hauptmenü)
- Evidence anzeigen / hinzufügen (generisch; bei `research_dataset` im Hauptmenü)
- Kommentar / Feedback hinterlassen
- Ähnliche Artefakte finden (semantische Suche)
- Im Graph hervorheben (Upstream / Downstream / Cluster)
- Link kopieren (Deep-Link in Workspace)
- In Projektplan einplanen
- Versionen / Verlauf (Diff-Ansicht) | H
- Exportieren (Markdown, PDF, JSON, Confluence…) | X
- **Zusammenführen (Merge)…** — öffnet Merge-Preview-Dialog (nur wenn `structure_lock = false`)
- **Teilen (Split)…** — öffnet Split-Preview-Dialog mit AI-Schnittvorschlag (nur wenn `structure_lock = false`)
- **Strukturschutz aktivieren / deaktivieren** — setzt `structure_lock = true/false`; bei aktivem Schutz erscheinen Merge und Split ausgegraut mit Tooltip `„Dieses Artefakt ist gegen Zusammenführen und Teilen gesperrt"`

**Strukturschutz — Merge & Split (Festlegung §4.5):**
- Flag: `artifacts.structure_lock BOOLEAN DEFAULT false` — schützt gleichzeitig gegen Merge und Split.
- Jedes Member kann den Schutz selbst aktivieren oder deaktivieren (kein RBAC-Gate).
- Ist `structure_lock = true`, blockiert das System sowohl manuelle als auch AI-vorgeschlagene Merge/Split-Operationen, bei denen dieses Artefakt Quelle oder Ziel ist.
- Beim AI-vorgeschlagenen Merge/Split wird `structure_lock` vor dem Anlegen des `proposed`-Eintrags geprüft; ist er gesetzt, wird der Vorschlag für dieses Artefakt still übersprungen (kein Fehler, kein Toast).
- Geschützte Artefakte zeigen im Graph ein kleines Schloss-Icon (nur in Zoom-Detail-Ebene sichtbar).
- AI-Merge-Kriterien (Festlegung): AI legt `proposed_merge` an, wenn mindestens eines der folgenden Muster gilt — (1) Kombination aus kurzem Body + ≤ 1 Edge + kein Evidence; (2) mehrere kleine Artefakte liegen thematisch eng beieinander bei geringem Einzelinhalt; (3) komplementäre Inhalte ergeben gemeinsam einen Themenbogen.
- AI-Split-Kriterien (Festlegung): AI legt `proposed_split` an, wenn — (1) strukturelle Komplexität (viele Abschnitte/Stichpunkte); (2) mehrere Zielgruppen oder Rollen adressiert; (3) widersprüchliche Evidence aus unterschiedlichen Quellen; (4) Artefakt wurde mehrfach mit wechselndem Schwerpunkt bearbeitet; (5) verschiedene Themenbögen im Inhalt; (6) Teilinhalte adressieren sehr verschiedene andere Artefakte.
- Split-Aufteilung (Festlegung): AI schlägt 2–4 Teile vor (Schnitt nach Abschnitten + KI-Titelvorschlag); Nutzer kann manuell eine Trennlinie im Preview-Dialog ziehen; kein sofortiger Commit.
- Merge-Ergebnis (Festlegung): Bodies beider Quellen werden zusammengeführt; AI generiert neuen Titel; `artifact_type` des Ergebnisses entscheidet die AI nach Kontext; Edges werden nach semantischer Relevanz übernommen; Quell-Artefakte erhalten `deleted_at` nach Confirm (Soft-Delete, Undo vollständig).
- `approval_status` des Ergebnis-Artefakts startet immer bei `unapproved`, unabhängig vom Status der Quellen.
- Context-Regel Merge (Festlegung): Zielartefakt erhält einen kombinierten Context-Draft mit Quellenhinweis; Quell-Contextes bleiben unverändert.
- Context-Regel Split (Festlegung): Jeder Split-Teil erhält initial eine Draft-Kopie des Parent-Contextes.
- Context-Regel Approved/Frozen (Festlegung): Bei `approval_status=approved` erfolgt keine stille Context-Transformation; Operation wird blockiert oder in ein neues `unapproved` Zielartefakt geführt.

**Kanten-Kontextmenü (Festlegung):** Rechtsklick auf eine Edge öffnet ein separates Menü:

| # | Eintrag | Kommentar |
|---|---------|------------|
| 1 | Typ ändern | Dropdown mit allen erlaubten Edge-Typen (`depends_on`, `supports`, `conflict`, `tradeoff`, `alternative_to`, …) |
| 2 | Gewicht anpassen | Slider 0.0–1.0 (Stärke der Beziehung; beeinflusst visuelle Stärke der Kante) |
| 3 | Evidence hinzufügen | Öffnet Evidence-Modal (Quelle, Zitat, Konfidenz) |
| 4 | Löschen | Soft-Delete + Undo-Toast |

### 4.6 Progressive Onboarding (Erstnutzung)

Festlegung: Beim Erststart (erster Login nach Signup) arbeitet die UI in einem vereinfachten Einstiegsmodus. Komplexität wird schrittweise eingeführt — nicht per Wizard, sondern durch progressive Sichtbarkeit reaktiv auf tatsächliche Nutzung.

| Stufe | Trigger | Neu sichtbar |
|---|---|---|
| 1 — Einstieg | Erststart | Chat im Fokus; Graph als Minimap; Plan-Panel ausgeblendet |
| 2 — Erste Struktur | Erstes Artefakt entsteht im Graph | Graph öffnet sich; Blau/Grau-Ersthinweis erscheint |
| 3 — Artefakt-Interaktion | Erster Klick auf Artefakt | Artefakt-Overlay öffnet sich; Kontextmenü-Hinweis |
| 4 — Plan sichtbar | Erste vollständige AI-Response | Plan-Panel erscheint mit Top-Steps |
| 5 — Voller Modus | Erstes `approved` Artefakt (TTFV) | Alle UI-Elemente sichtbar; Zoom-Ersthinweis bei erstem Zoom |

Plan-Panel-Semantik (Festlegung, v0.4-Abgleich):
- Primäre Statusanzeige im Panel: `planned`, `running`, `done`, `blocked`.
- Erweiterte Status (`skipped`, `failed`) werden bei Bedarf angezeigt (nicht als Standardfokus).
- 1-Step-Minimalpläne werden nicht als volle Planbox gerendert (kompakter Hinweis „Direkte Ausführung" oder ausgeblendet, gemäß UI-Policy).
- Wenn sichtbar, zeigt das Panel maximal die Top-3 Steps; Detailansicht bleibt kollabierbar.
- Optionaler Quellenhinweis (`plan_source`: `domainpack|llm|fallback`) ist als Meta-Info zulässig, ohne den Hauptfluss zu überladen.

Festlegung:
- Fortschrittsstand wird lokal pro Gerät/Browser gespeichert (`onboarding_stage`).
- Nutzer kann jederzeit manuell in den vollen Modus wechseln (Link: „Vollständige Ansicht").
- Alle Interaktionen sind von Anfang an möglich; die Stufen steuern nur die **Sichtbarkeit** von UI-Elementen.
- Kein separater API-Zustand; Onboarding-Stage ist rein frontend-seitig.
- Geräteübergreifend: auf einem neuen Gerät startet Stufe 1 neu (lokal, nicht servergespeichert).

---

### 4.7 Graph Design-Prinzipien & Visuelle Semantik

#### 4.7.1 Design-Prinzipien (normativ)

Diese acht Prinzipien sind verbindlich für alle Graph-Rendering-Entscheidungen und UI-Komponenten. Jede Abweichung erfordert eine explizite Begründung.

**P1 — Semantik vor Dekoration**
Jede visuelle Eigenschaft trägt Bedeutung. Visuelle Signale kodieren: Status, Beziehungen, Gruppierung, Wichtigkeit, Zeitlichkeit sowie den Unterschied zwischen unsicherer Zukunft und bestätigter Realität.
→ Kein rein dekorativer Effekt.

**P2 — Cognitive Chunking**
Menschen denken in Clustern, nicht in Einzelknoten. Der Graph macht Gruppen sichtbar, bildet Themenräume und unterstützt mentale Modelle.
→ Cluster sind Denk-Einheiten.

**P3 — Progressive Disclosure**
Der Graph zeigt nie alles gleichzeitig. Er passt sich an Zoom, Fokus, Aufgabe und Kontext an.
→ Komplexität wird schrittweise enthüllt.

**P4 — Attention Guidance statt visueller Konkurrenz**
Der Graph führt den Blick: Fokus = klar sichtbar, Kontext = ruhig im Hintergrund.
→ Reduziert Suchzeit erheblich.

**P5 — Temporal Awareness**
Der Graph zeigt was existiert, was entsteht und was als nächstes kommt.
→ Zukunft wird sichtbar.

**P6 — Stability + Gentle Motion**
Struktur ist stabil. Veränderungen werden animiert (sanftes Einblenden, kein abruptes Erscheinen).
→ Nutzer versteht Wachstum.

**P7 — Human-Scale Graph**
Graphen müssen mental erfassbar bleiben: visuelle Gruppierung, reduzierte Komplexität, situative Kontextfilter.

**P8 — Learnability**
Ein neuer Nutzer versteht den Graph intuitiv in Sekunden. Keine Legende erforderlich; die visuelle Sprache ist selbsterklärend.

**P9 — Monochrome Icon-Disziplin**
Alle interaktiven Icons in professionellen UI-Kontexten sind monochrom. Farbige Emojis oder Unicode-Symbole mit Eigenfärbung sind in interaktiven Elementen nicht zulässig. Icon-Farbe darf ausschließlich semantisch eingesetzt werden — ausschließlich gemäß §4.7.5 (grün = freigegeben, rot = Warnung, gelb = ausstehend). Toggle-Schaltflächen und Aktions-Icons verwenden neutrale Monochrom-Symbole ohne dekorativen Farbanteil.
→ Visuelle Konsistenz signalisiert Professionalität; Emojis im UI erzeugen kognitive Inkonsistenz.

---

#### 4.7.2 Cluster als First-Class UX-Element (Festlegung MVP)

Cluster sind nicht nur strukturelle Einheiten, sondern visuelle Denkbereiche.

- **Cluster-Halo:** weicher Farbverlauf-Bereich um zusammengehörige Nodes; macht Themenräume sofort erkennbar.
- **Cluster-Label:** sichtbarer Themenname, immer lesbar unabhängig vom Zoom-Level.
- **Cluster-Farbzuordnung:** jeder Cluster trägt eine thematische Farbe (→ §4.7.5 Farbsemantik).

Festlegung: Cluster-Halo und Cluster-Label sind MVP-Bestandteil. Sie reduzieren visuelle Fragmentierung und erhöhen die Lesbarkeit großer Graphen entscheidend.

---

#### 4.7.3 Visuelle Statuslogik (Festlegung normativ)

| Status | Bedeutung | Visualisierung |
|---|---|---|
| `proposed` | mögliche Zukunft / KI-Vorschlag | grau + leichter Puls (1,5 s), Opacity ~60 % |
| `confirmed` | existiert, bestätigt | blau, solid, volle Opacity |
| `approved` | freigegeben / publish-ready | grüner Glow |
| `needs_attention` | wartet auf Nutzer-Aktion | gelb/orange Puls |

Festlegung:
- `proposed`-Elemente erscheinen initial leicht transparent und **verdichten sich visuell** mit zunehmenden Bezügen im Chat und fortgesetzter Arbeit — das vermittelt „System denkt mit".
- Status-Farben sind systemweit konsistent und nicht durch Cluster-Farben überschreibbar (Status hat höhere visuelle Priorität).

---

#### 4.7.4 Fokusführung & Attention Guidance (Festlegung)

**Fokuszustand (Festlegung MVP)** erzeugt:
- **Spotlight:** fokussierter Node/Cluster wird aufgehellt, Umgebung tritt zurück.
- **Vignette:** Hintergrund dimmt sanft (dezent, nicht überwältigend).
- **Pfad-Highlighting:** bei Selektion werden upstream-Dependencies und downstream-Impact-Pfade visuell hervorgehoben.

**Hover-Preview (Festlegung MVP):**
- Hover auf einem Node zeigt eine kompakte Vorschaukarte: Kurzinhalt, Confidence-Wert, Freshness (bei `research_dataset`).
- Reduktion von Klickkosten: Nutzer entscheidet vor dem Öffnen.

**Path Highlighting (Festlegung Phase 1):**
- Hover auf einer Edge oder Node zeigt: alle upstream-Dependencies und downstream-Impact-Pfade.
- Besonders hilfreich für Entscheidungsknoten und Trade-off-Analyse.

---

#### 4.7.5 Farbsemantik (Festlegung)

Cluster-Farben repräsentieren Themenräume. Farben sind nicht dekorativ, sondern semantisch belegt:

| Themenraum | Farbe |
|---|---|
| Strategie | Blau |
| Risiken | Rot/Orange |
| Optionen / Alternativen | Violett |
| Umsetzung / Roadmap | Grün |
| Wissen / Research | Gelb |
| Sonstige / Unklassifiziert | Grau |

Festlegung:
- Status-Farben (§4.7.3) haben immer Vorrang gegenüber Cluster-Farben.
- Cluster-Farbpalette ist per Domainpack konfigurierbar (Fallback: obige Defaults).
- Max. **6 aktive Cluster-Farben** gleichzeitig (verhindert visuelle Überladung).

---

#### 4.7.6 Edge-Semantik (Festlegung normativ)

Kanten tragen visuelle Bedeutung; Stil ist nicht frei wählbar:

| Stil | Bedeutung |
|---|---|
| gestrichelt | unsicher / hypothetisch |
| dick / hohe Stärke | starke Abhängigkeit |
| zweifarbiger Verlauf | Tradeoff |
| rot | Konflikt |
| grün | Unterstützung (`supports`) |
| gerichteter Pfeil | `depends_on` |

Festlegung: Vollständige Edge-Semantik ist Phase-1-Bestandteil. MVP liefert mindestens: gerichteten Pfeil für `depends_on` und Typ-Label auf der Kante.

---

#### 4.7.7 Motion-Semantik (Festlegung)

Jede Bewegung im Graph trägt Bedeutung (→ P1):

| Bewegung | Bedeutung |
|---|---|
| sanftes Einwachsen (200–300 ms) | neuer Node / neue Erkenntnis |
| Puls (1,5 s Periode) | Aufmerksamkeit erforderlich |
| Fade-In | neue Struktur wird sichtbar |
| Highlight-Pfad | Zusammenhang / Abhängigkeitspfad |

Leitplanken (Festlegung normativ):
- Keine Animationen ohne semantische Bedeutung (→ P1 Semantik vor Dekoration).
- Max. **eine aktive Animation** pro Node gleichzeitig.
- System respektiert `prefers-reduced-motion` (Accessibility, Pflicht).
- Anzahl gleichzeitig animierter Nodes: max. 10 (Performance + Kognition).

---

#### 4.7.8 Layout-Stabilität (Festlegung)

- **Initiales Auto-Layout:** beim ersten Laden eines neuen Graphen wird ein leichtes Force-Directed Layout als Startwert angewendet.
- **Manuelle Positionierung bleibt stabil:** Nutzer-positionierte Nodes werden persistiert (Feld `node.position_x/y` in DB); Auto-Layout überschreibt diese niemals.
- **Neulayout nur lokal:** Neulayout-Aktion betrifft ausschließlich den sichtbaren Viewport-Ausschnitt, nicht den gesamten Graphen.
- **Kein globales Re-Layout** ohne explizite Nutzeraktion „Layout zurücksetzen".

→ Verhindert Desorientierung nach AI-Strukturänderungen.

---

#### 4.7.9 Kontext-Layer & Reduktionsmechanismus (Festlegung Phase 1)

Layer-Toggles ermöglichen situative Komplexitätsreduktion:

| Layer | Inhalt |
|---|---|
| Artefakte (Default) | alle Nodes + Edges |
| Knowledge Sources | Knowledge-Item-Nodes + Evidenz-Kanten |
| Trade-offs | `tradeoff`-Edges + verknüpfte Nodes |
| Evidence Flow | Research-Quellen + Konfidenz-Ketten |
| Timeline | zeitlich geordnete View (Temporal Awareness) |

Festlegung: Layer-Toggles sind Phase-1-Bestandteil; MVP liefert ausschließlich die Standard-Artefakt-View.

---

#### 4.7.10 Micro-Legend & Graph Growth Awareness

**Micro-Legend (Festlegung Phase 1):**
- Einblendbare, kontextsensitive Legende (z. B. per „?"-Icon in der Graph-Toolbar).
- Erklärt aktive visuelle Codes: Status-Farben, Puls-Bedeutung, Linienstile, Cluster-Farben.
- Besonders hilfreich für neue Nutzer; nach dem Onboarding ausblendbar.

**Graph Growth Awareness (Festlegung MVP):**
- Beim Entstehen neuer Struktur erscheint ein kurzer Toast: „_N_ neue Erkenntnisse hinzugefügt" (mit Anzahl neuer Nodes/Edges).
- Stärkt das Vertrauen: Nutzer sieht, dass das System aktiv mitdenkt (→ P5 Temporal Awareness).

---

#### 4.7.11 Risiken & Verbotene Muster (normativ)

| Verboten | Begründung |
|---|---|
| Dekorative Effekte ohne Bedeutung | Verletzt P1 (Semantik vor Dekoration) |
| Mehr als 6 aktive Cluster-Farben | Visuelle Überladung |
| Abruptes Erscheinen / Verschwinden von Nodes | Verletzt P6 (Gentle Motion) |
| Globales Re-Layout bei Strukturänderungen | Verletzt P7 (Layout-Stabilität) |
| Dauerhaft pulsierende Node-Gruppen | Kognitive Überlastung |
| Animationen ohne `prefers-reduced-motion`-Unterstützung | Accessibility-Verletzung |
| Status-Farben durch Cluster-Farben überschrieben | Verletzt §4.7.3 Statuslogik |

---

#### 4.7.12 Implementierungs-Priorisierung

**MVP (höchster Nutzen, sofort umsetzen):**
- Cluster-Halo + Cluster-Label
- Status-Glow + Puls (`proposed` / `approved` / `needs_attention`)
- Hover-Preview (Kurzinhalt, Confidence, Freshness)
- Fokus-Spotlight + Vignette
- Sanfte Motion (Fade-In, Einwachsen, 200–300 ms)
- Graph Growth Awareness (Toast bei neuen Nodes)
- Gerichtete Pfeile für `depends_on`

**Phase 1:**
- Vollständige Edge-Semantik (gestrichelt, Verlauf, rot/grün)
- Themen-Farbsystem (Cluster-Farben nach Tabelle §4.7.5)
- Path Highlighting (Upstream/Downstream bei Hover)
- Micro-Legend
- Layout-Stabilität (persistierte Node-Positionen in DB)
- Layer-Toggles

**Phase 2:**
- Context Layers (vollständig, inkl. Evidence Flow + Timeline)
- Timeline-Dimension als dedizierte View

**Demo / spätere Phase:**
- 3D-View

#### 4.7.13 UI-Stabilisierung (Festlegung Phase 1a)

Die QS zu Phase 1 priorisiert vier UX-Themen als verbindlichen Zwischenausbau vor Phase 2.

**A) Artefakt-Detail & Bearbeitung als Overlay (Pflicht in Phase 1a):**
- Klick auf ein Artefakt öffnet ein großes Overlay (zentriertes Modal oder rechter Drawer) mit deutlich mehr Platz als die Node-Karte.
- Das Overlay ist die primäre Bearbeitungsfläche (Titel, Body, Metadaten, Status/Freigabe, Evidence-Hinweise); Graph bleibt im Hintergrund sichtbar.
- Unterhalb des Body-Blocks gibt es in Sprint 2.5b eine eigene **Context-Section** (Edit/Preview + eigener Save), ohne zusätzliche Tab-Pflicht.
- UI-Verhalten: `Esc` schließt, `Cmd/Ctrl+Enter` speichert, unsaved changes erzeugen Confirm-Dialog beim Schließen.
- Inline-Editing im Node wird auf Short-Edits reduziert (max. Titel/kurzes Snippet), inhaltliche Bearbeitung erfolgt im Overlay.

**B) Theme-Strategie Daymode-first (Pflicht in Phase 1a):**
- Standard-Theme ist `light` (Daymode) als Default für neue Sessions.
- Umschalter `light/dark` bleibt verfügbar; Auswahl wird pro Nutzer lokal persistiert.
- Farben werden ausschließlich über bestehende Theme-Tokens gesteuert; keine hardcodierten Sonderfarben pro View.

**C) Linienführung/Edge-Lesbarkeit (Pflicht in Phase 1a):**
- Routing-Regeln werden vereinheitlicht, um Kreuzungen im sichtbaren Viewport zu reduzieren (stabile Ankerpunkte, konsistente Kurven-/Orthogonal-Strategie je Edge-Typ).
- Parallele Kanten zwischen identischen Knoten erhalten Offsets statt vollständiger Überlagerung.
- Bei Zoom-out sinkt die visuelle Dominanz von Kanten (Opacity/Stroke), während Fokus-/Pfad-Highlights priorisiert bleiben.
- Zielmetrik: In typischen Arbeitsgraphen sinkt die wahrgenommene Kantenüberlagerung gegenüber Phase 1 signifikant (reviewbar in UX-QS mit Referenzszenen).

**D) Drag-&-Drop-Performance (Pflicht in Phase 1a):**
- Node-Drag bleibt flüssig durch reduzierte Re-Render-Last (memoisierte Node-Komponenten, selektive Store-Subscriptions).
- Persistierung von Positionen erfolgt primär auf `drag stop` statt kontinuierlich pro Pixelbewegung.
- Während Drag werden teure visuelle Effekte (z. B. Glow/Animationen) gedrosselt; nach Drop werden sie reaktiviert.
- Zielmetrik: P95 Drag-Frame-Time im Workspace unter Last stabil im flüssigen Bereich; sichtbares Jank wird im Standardfall vermieden.

#### 4.7.14 Interaktionsmuster-Festlegungen (aus Phase-2-Implementierungserfahrung)

Diese Muster entstammen konkreten Implementierungsentscheidungen in Sprint 2.5–2.7 und sind auf alle gleichartigen UI-Komponenten verallgemeinerbar.

**Toggle-Konvention (Festlegung):**
Toggle-Buttons zeigen den *aktuellen* Zustand als Icon — nicht den Zielzustand. Der Tooltip beschreibt die Aktion in der Zielrichtung (z. B. „Zur Einzelansicht wechseln"). Begründung: Nutzer müssen den aktuellen Zustand auf einen Blick erkennen können; die Aktion steht sekundär im Tooltip. Gegenmodell (Icon = Zielzustand) erzeugt Verwirrung, weil der Nutzer den Tooltip lesen muss, um zu verstehen, was gerade aktiv ist.

**Inline-Aktionsknöpfe (Festlegung):**
Schaltflächen, die ein Textinput-Feld abschicken (Feedback senden, Kommentar posten, Suche absenden), sitzen visuell direkt im selben Block wie das Eingabefeld — als Icon-Button am rechten Ende der Zeile oder unmittelbar darunter innerhalb desselben Containers. Keine räumliche Trennung zwischen Eingabe und primärer Sendeaktion. Begründung: Räumliche Nähe von Input und Aktion reduziert Eye-Tracking-Aufwand und macht den Zusammenhang sofort erkennbar.

**Optimistic UI für Append-Writes (Festlegung):**
Schreibvorgänge, die einer Liste ein Element hinzufügen (Feedback senden, Kommentar hinterlassen, Tag vergeben), zeigen das neue Element sofort optimistisch an — ohne Warten auf Server-Bestätigung. Bei Fehler: Rollback mit Toast-Hinweis. Gilt für alle Detail-Overlay-Writes und Registry-Aktionen, die eine sichtbare Liste verändern. Begründung: Latenzen von 200–800 ms erzeugen sonst den Eindruck, die Aktion sei nicht angekommen, was zu Doppelklicks und Nutzerfrustration führt.

**Tab-Reihenfolge nach Workflow-Priorität (Festlegung):**
Tabs in Detail-Overlays und Sidepanels folgen der primären Nutzungsreihenfolge: (1) primäre Aktion — Inhalt lesen/bearbeiten, (2) Erklärung/Kontext/Warum, (3) Referenzen/Quellen. Vollständigkeit als Ordnungslogik (alphabetisch, nach technischer Relevanz) ist verboten. Tabs, die in weniger als ~10 % der Sessions genutzt werden, stehen zuletzt. Gilt analog für §4.1 Sidepanel-Tabreihenfolge (Preview → Context → Trace) sowie alle zukünftigen Tab-Strukturen in dieser Applikation.

### 4.8 Artifact Registry Views (MVP-light)

Festlegung: Neben dem Graph existiert eine tabellarische Registry-Ansicht pro Artefakt-Typ als alternative Arbeitsfläche.

Zweck:
- Entlastung des Graphen bei großen Projekten
- klassische Listen-/Reporting-Arbeit ohne Verlust der Graph-Navigation

Funktionen (MVP-light):
- Filter: `status`, `approval_status`, `owner`, `due_date`, `tags`, `quality_status`, `updated_at`
- Erweiterte Filterregeln: `scope=workspace|tenant`, `evidence_source`, Datumsfilter `updated_from`/`updated_to`, Tag-Logik `tag_mode=and|or`
- Suche + Bulk-Aktionen: `approve`, `export`, `delete` (policy-gesteuert)
- Standard-Views pro Typ, z. B. `All Open Decisions`, `My Risks`, `Research Datasets`
- Toolbar-Toggle `Graph | Registry` (persistierbar pro User)
- Filterzustand ist URL-basiert persistierbar (bookmarkbar) und bleibt beim Wechsel `Graph ↔ Registry` erhalten.
- Tags-UX: Tag-Cloud + Autocomplete für schnelle Multi-Tag-Filterung.
- Batch-Aktionen erzeugen einen gemeinsamen Batch-Trace mit Referenz auf alle betroffenen Artefakte.

Erweiterung (Phase 2, dokumentorientierte Arbeitsweise):
- Graph-gebundene Dokumentansicht („fortlaufendes Dokument") zeigt alle Artefakt-`body` Inhalte als zusammenhängende Reihenfolge.
- Jeder Abschnitt enthält einen Header/Trennmarker mit `title` und `artifact_type`.
- Reihenfolge ist manuell steuerbar (Reorder) und **MUST NOT** aus `updated_at` abgeleitet werden.
- Persistente Sortierung über Felder `artifacts.document_rank` (Gruppenrang) und `artifacts.document_order` (Position innerhalb eines Rangs).
- Deterministische Sortierregel: `document_rank ASC`, `document_order ASC`, `artifact_id ASC` (stabiler Tie-Breaker).

Performance-Ziele (MVP/Phase 2):
- Bei `500+` Artefakten: serverseitige Cursor-Pagination (`limit`/`cursor`) mit Zielwert `p95 < 2 s` für initiale Listenantwort.
- UI nutzt `Load more` oder Infinite Scroll; Filteränderungen reduzieren Ergebnismengen ohne Vollreload.

Implementierungsstatus (Codebase-Sync, 2.03.2026):
- Funktional umgesetzt: Registry-Basis mit Cursor-Pagination, Filterpfaden, URL-persistierten Filterstates sowie Bulk-Aktionen inkl. Trace-Rückgabe.
- Hardening-Delta offen: belastbarer p95-Perf-Nachweis und CI-Gate werden über `TKT-102` bis `TKT-105` nachgezogen.

Navigationsregel:
- „Open in Graph“ aus Registry und „Open in Registry“ aus Kontextmenü sind bidirektional verfügbar.

---
### 4.9b Panel-Toggles (Workbench-Sichtbarkeitssteuerung)

Drei Icon-Toggles steuern die sichtbaren Panels der Workbench. Sie sitzen als kompakter horizontaler Strip in der Haupttoolbar (oben rechts, vor dem User-Avatar).

**Festlegung (normativ): Icon-Wechsel statt Farb-Wechsel.**  
Aktiver vs. inaktiver Zustand wird ausschließlich durch das Icon kommuniziert — kein Farbwechsel, kein Highlight, kein Badge. Damit bleibt die Toolbar visuell neutral und dockt sich an das Flow-first-Prinzip an.

| Toggle | Aktiv (Panel sichtbar) | Inaktiv (Panel versteckt) |
|---|---|---|
| Chat | `MessageSquare` (Vollform) | `MessageSquareOff` (durchgestrichen) |
| Artefakt-Panel | `PanelRight` (Panel offen) | `PanelRightClose` (Panel geschlossen) |
| Docall-Ansicht im Artefakt-Panel | `LayoutList` (Alle-Dokumente-Liste) | `FileText` (Einzelartefakt-Fokus) |

**Docall-Ansicht** (dritter Toggle): Schaltet das Artefakt-Panel zwischen zwei Modi um:
- **Aus (FileText):** Einzelartefakt-Fokus — zeigt das aktuelle Fokusartefakt mit `Preview → Context → Trace`-Tabs.
- **An (LayoutList):** Doc-All — zeigt alle Artefakte des aktiven Graphen als scrollbare Listenübersicht (Titel, Typ, Status-Badge). Klick auf Eintrag springt in Einzelartefakt-Fokus.

**Persistenz (Festlegung):** Alle drei Toggle-Zustände werden lokal pro Gerät/Browser gespeichert (analog Sidepanel-Breite und Tab-Persistenz).

**Default-Zustand (Festlegung):** Chat = an, Artefakt-Panel = an, Docall = aus.

---
### 4.9 Settings- und Info-Dialoge (Festlegung Phase 2)

Settings-Dialoge und Info-Panels (z. B. Domainpack-Detail, Workspace-Konfiguration, Artefakt-Metadaten) zeigen ausschließlich Informationen, die für den Nutzer im jeweiligen Kontext handlungsrelevant sind.

**Fachlich statt technisch (Festlegung):**
Angezeigt werden domänenspezifische Konzepte (Artefakttypen, Knotentypen, Rollen, Fähigkeiten), nicht technische Implementierungsdetails (Dateinamen, interne IDs, Hash-Werte, Pflichtdateien). Beispiel: Domainpack-Details zeigen Artefakttypen + Knotentypen statt `required_files`-Listen oder `pack_hash`-Werten.

**„Was kann ich damit tun?" als Leitfrage (Festlegung):**
Jede Einstellung und jeder Info-Block kommuniziert primär den Nutzen im Kontext der aktuellen Arbeit. Nicht: „Welche Dateien lädt das Domainpack?" — Sondern: „Welche Artefakttypen und Strukturierungsmöglichkeiten stehen danach zur Verfügung?"

**Technische Metadaten (Festlegung):**
Hashes, Dateinamen, interne Kennungen und Versionsnummern gehören in einen ausklappbaren „Technische Details"-Bereich — standardmäßig zugeklappt. Nur für Entwickler- und Admin-Kontext bestimmt. Im regulären Nutzungskontext sind sie nicht sichtbar.

**Reihenfolge in Detail-Dialogen (Festlegung):**
Inhaltliche Beschreibung (was ist das, wozu dient es) steht vor Konfigurationsmöglichkeiten, diese vor technischen Metadaten. Entspricht P3 (Progressive Disclosure) auf der Ebene von Settings-Dialogen.

---

### Quelle: `docs/konzept-tutorial-ux.md`

# Tutorial UX — Konzept v1

Stand: 9. März 2026  
Status: done  
Autor: Konzept-Session mit AI Workbench  
Basis: Screenshot-Analyse Sprint 2.10 + UX-Entscheidungen 04.03.2026  
**Zugehörige TKTs:** TKT-151 (done: Welcome Panel), TKT-152 (done: Floating Tutorial Chip), TKT-153 (done: Spotlight Onboarding-Challenges), TKT-154 (done: Completion Animations), TKT-155 (done: Bug-Fixes Tutorial Card)  
**Sprints:** SPRINT-2.11 (TKT-151–155 komplett done)

---

## 1) Ausgangslage & Kritik am Status quo

**Was läuft (Sprint 2.10):**
- Tutorial-Engine (50 Challenges), State-API, TutorialCard-Komponente sind funktional.
- Guest-Instant-Use (POST /auth/guest) funktioniert.

**Was nicht funktioniert:**

| Problem | Auswirkung |
|---------|------------|
| Card klebt oben im Chat-Drawer | Engster Platz der App, wirkt angehängt |
| `trigger`-Feld (z. B. `chat_message_sent`) wird angezeigt | Sieht aus wie ein Bug, verwirrt User |
| Kein First-Time-Moment | Guest landet direkt im Graph, kein Opt-in |
| Fortschritt als Plaintext (`Lvl 0 / 0 / 50`) | Kein Gefühl für Progress, wirkt abstrakt |
| Challenge zeigt nicht WO der User agieren soll | Kein Handlungsimpuls, keine Kontextualisierung |

---

## 2) Leitprinzipien (entschieden 04.03.2026)

1. **Hybrid: Spotlight + Floating Chip** — kein festes Panel im Chat-Drawer; Tutorial schwebt als Chip im Canvas-Bereich, expandierbar.
2. **Welcome Panel + Opt-out** — neue Gäste sehen ein Welcome-Panel mit erster Challenge und einem klar sichtbaren "Ohne Tutorial"-Button.
3. **Mittlere Gamification** — Level + XP-Bar + kurze Completion-Animation (+XP Toast, Level-Up Toast); kein Konfetti/Badges.
4. **Spotlight nur für erste 3 Challenges** — `onb.wish_01`, `onb.confirm_01`, `onb.edit_01` erhalten visuelle Arrow-Highlights auf das relevante UI-Element; danach rein textbasiert.

---

## 3) Konzept-Komponenten

### 3.1 Welcome Panel (TKT-151)

**Trigger:** Erste Guest-Session, wenn `maturity_level` noch nicht gesetzt wurde.

**Erscheinung:** Zentriertes Card-Modal über dem Graph (nicht fullscreen), ~450px breit.

**Inhalt:**
```
┌─────────────────────────────────────────────┐
│  👋  Willkommen bei AI Workbench             │
│                                              │
│  Ich zeige dir in kurzen Schritten, wie du   │
│  deine ersten Ergebnisse erzeugst.           │
│                                              │
│  [  Tour starten  ]   [  Ohne Tutorial  ]    │
│                                        │
│  Du kannst das Tutorial jederzeit in         │
│  den Einstellungen wieder einschalten.       │
└─────────────────────────────────────────────┘
```

**Verhalten:**
- "Tour starten" → setzt `maturity_level = "new"`, aktiviert `onb.wish_01`, zeigt Floating Chip + Spotlight.
- "Ohne Tutorial" → setzt `maturity_level = null` (kein Tutorial), Panel schließt sich.
- Klick auf X oder Esc → gleichwertig zu "Ohne Tutorial".
- Panel erscheint genau einmal (wird im User-Profil gemerkt: `profile_json.tutorial.welcome_seen = true`).

---

### 3.2 Floating Tutorial Chip (TKT-152)

**Platzierung:** Unten rechts im Canvas-Bereich (`position: fixed`, `bottom: 80px`, `right: 20px`), über dem Graph-Minimap, unter Modals.

**Zustände:**

**a) Minimiert (Standard):**
```
┌─────────────────────────────┐
│  ⚡ Ersten Wunsch äußern  ░░░ │  ← 10% XP-Bar
└─────────────────────────────┘
```
- Kompakte Pill: Challenge-Titel + XP-Progress als schmaler Balken.
- Klick → expandiert zu Vollkarte.

**b) Expandiert:**
```
┌────────────────────────────────────┐
│  Lvl 1  ██████░░░░░░░  60/150 XP   │
├────────────────────────────────────┤
│  Challenge 1/50                    │
│  **Ersten Wunsch äußern**          │
│  Schreib eine Nachricht im Chat.   │
│                                    │
│  +10 XP          [Challenge start] │
└────────────────────────────────────┘   ×
```
- Vollkarte mit Level/XP-Bar, Titel, Done-Criteria-Text, XP-Reward, Action-Button.
- ×-Button minimiert zurück.
- Card ersetzt die aktuelle TutorialCard im Chat-Drawer.

**b) Kein Chip (Tutorial off):**
- Wenn `maturity_level = null` oder alle Challenges completed → kein Chip.

**CSS-Design:**
- Hintergrund: `var(--surface-2)` mit `box-shadow: 0 4px 24px rgba(0,0,0,0.18)`.
- Border-left: 3px `var(--primary)` (Akzentfarbe).
- Border-radius: 12px.
- Minimiert: `border-radius: 999px` (Pill-Form).
- Z-Index: 100 (über Canvas, unter Modals bei 200+).

---

### 3.3 Spotlight für Onboarding-Challenges (TKT-153)

**Scope:** Nur die 3 Challenges `onb.wish_01`, `onb.confirm_01`, `onb.edit_01`.

**Implementierung:**
- Challenge-Daten erhalten ein optionales Feld: `spotlight_target?: string` (CSS-Selektor oder `data-tutorial-target`-Attribut).
  - `onb.wish_01` → `[data-tutorial-target="chat-input"]`
  - `onb.confirm_01` → `[data-tutorial-target="confirm-btn"]`
  - `onb.edit_01` → `[data-tutorial-target="edit-btn"]`
- Wenn Challenge aktiv wird und `spotlight_target` gesetzt: semi-transparenter Overlay mit "Loch" am Zielelement + Pfeil-Annotation.
- Overlay hat `pointer-events: none` am Loch → User kann normal interagieren.
- Spotlight verschwindet sobald Challenge completed oder "Challenge starten" geklickt wird.

**Visual:**
```
░░░░░░░░░░░░░░░░░░░░░░░░░░░
░░░░░░ ┌──────────────┐ ░░░  ← "Loch" ausgestanzt
░░░░░░ │  Chat-Input  │ ░░░
░░░░░░ └──────────────┘ ░░░
░░░░░░    ↑ Hier tippen   ░░
░░░░░░░░░░░░░░░░░░░░░░░░░░░
```

---

### 3.4 Completion Animations (TKT-154)

**+XP Toast:**
- Erscheint bei Challenge-Abschluss unten rechts (über dem Chip).
- Inhalt: `+10 XP ✓` in einem farbigen Label.
- Animation: fade-in → hold 1.5s → fade-out.
- Implementation: einfaches React-State + CSS-Transition, kein externe Library.

**Level-Up Toast:**
- Wenn `level` steigt: größerer Toast `⚡ Level 2 erreicht!`.
- Hält 3s, dann fade-out.

**XP-Bar Animation:**
- CSS-Transition auf der Breite: `transition: width 0.6s ease`.

**Was bewusst NICHT gebaut wird:**
- Kein Konfetti (wirkt unprofessionell in B2B).
- Keine Badges/Achievement-Screens.
- Kein Sound.

---

### 3.5 Bug-Fixes am aktuellen Stand (TKT-155)

| Bug | Fix |
|-----|-----|
| `trigger`-Feld (`chat_message_sent`) wird in TutorialCard angezeigt | Feld `trigger` aus TutorialCard-Rendering entfernen; nur `done_criteria` anzeigen |
| "Challenge starten" hat keine sichtbare Wirkung (kein visuelles Feedback zur Spotlight-Aktivierung) | Nach Activate: Spotlight einblenden, Chip-Text ändert sich zu "Als erledigt markieren" |
| `maturity_level`-Dropdown in Settings zeigt bei bestehenden Usern mit alten Werten (z. B. `"guided"`) falsch an | Dropdown-Value-Mapping: jeder Wert außer `""` und `null` wird als `"new"` (= Tutorial aktiv) gemappt |

---

## 4) Datenschema-Erweiterungen

### 4.1 Challenge-Katalog (tutorial_challenges.json)
Neues optionales Feld pro Challenge:
```json
{
  "spotlight_target": "[data-tutorial-target=\"chat-input\"]"
}
```
Nur für die 3 Onboarding-Challenges belegt.

### 4.2 User Profile JSON
Neues Flag:
```json
{
  "tutorial": {
    "welcome_seen": true,
    ...
  }
}
```
Wird gesetzt wenn Welcome Panel erstmalig dargestellt wurde (unabhängig von Opt-in/Opt-out).

---

## 5) Nicht-Ziele (bewusst ausgeschlossen)

- **Badges/Achievement-System** — würde den B2B-Charakter untergraben.
- **Multi-Step Guided Tours** (à la Intercom/Shepherd.js) — zu viel Overhead, zu invasiv.
- **Tutorial für registrierte tenant_admin-User** — Tutorial ist primär für Guest und neue `member`-User.
- **Spotlight für mehr als 3 Challenges** — ab Challenge 4 ist der User orientiert; zu viel Overlay = zu invasiv.

---

## 6) Sprint-Zuordnung

| Ticket | Titel | Sprint | Prio | Estimate |
|--------|-------|--------|------|----------|
| TKT-155 | Bug-Fixes Tutorial Card | 2.11 | P0 | S |
| TKT-151 | Welcome Panel (Opt-in/Opt-out) | 2.11 | P0 | M |
| TKT-152 | Floating Tutorial Chip | 2.11 | P1 | M |
| TKT-153 | Spotlight (erste 3 Challenges) | 2.11 | P1 | M |
| TKT-154 | Completion Animations (XP/Level Toast) | 2.11 | P2 | S |

---

## 7) Entscheidungslog

| Datum | Entscheidung | Begründung |
|-------|-------------|------------|
| 04.03.2026 | Hybrid Spotlight + Floating Chip (keine Chat-Drawer-Integration) | Chat-Drawer ist zu eng; Tutorial soll canvas-seitig verankert sein |
| 04.03.2026 | Welcome Panel mit Opt-out statt Auto-Start | User-Kontrolle; B2B-User mögen keine überraschenden Tutorials |
| 04.03.2026 | Mittlere Gamification (kein Konfetti) | Zielgruppe semi-professionell/B2B; Vertrauen > Verspieltheit |
| 04.03.2026 | Spotlight nur für erste 3 Onboarding-Challenges | Danach ist User orientiert; mehr Spotlight = invasiv |

---

## 3. Wissenssystem, Kontext & Semantik

Dieser Block fasst die vollständigen Konzepte zu RAG, Long Context, Retrieval, Wissenszufuhr, Deep Research, Graph-Semantik und lernenden Regeln zusammen.

### Quelle: `docs/konzept-rag.md`

# aiboard — Konzept: Kontextintelligenz, RAG & Long-Context-Strategie

Stand: 9. März 2026 (Rev. 3 — Planungsstand synchronisiert)  
Autor: Technische Analyse auf Basis Codestand 4.03.2026  
Status: **weitgehend umgesetzt — Kerntrack done, Restarbeiten in Nachbardokumenten**  
**Verwandte Dokumente:** [`konzept-semanticnetwork.md`](konzept-semanticnetwork.md) (GraphRAG Cluster Summaries, Edge-Typen), [`konzept-microplanning.md`](konzept-microplanning.md) (Neighbor-Selektion im Planungskontext)  
**Zugehörige TKTs:** TKT-200–204 (done: RAG-0), TKT-210–229 (done: RAG-1/2), TKT-241 (done: RAG-3), TKT-250/TKT-256 (done: RAG-4), TKT-271–277 (done: RAG-Q), TKT-306 (planned: Cluster Summaries, siehe konzept-semanticnetwork.md), TKT-321–334 (done: Split Intelligence + Optimization Loop)

---

## 1. Ist-Analyse: Informationsfluss im KI-Pipeline

### 1.1 Komponentenüberblick

```
user_message
    │
    ├─► [A] Planning-Call          (llm, ~8s)   user_message + artifact_title only
    │         ↓ needs_search?
    │         ├─ ja → search_web → snippets → format_search_results()
    │         │         ↓ (wenn deep_fetch)
    │         │         enrich_with_page_content() → voller Seitentext
    │         └─ nein → kein Prefix
    │
    ├─► [B] Intent Classification  (intent_engine)
    │
    ├─► [C] Target Resolution      (artifact-resolver)
    │
    └─► [D] Prompt Assembly (assemble_write_prompt / assemble_answer_prompt)
              │
              ├── CONSTRAINTS:        Parent-Titel aus Edge-Walk, 3 Ebenen     [nur Titel!]
              ├── TARGET ARTIFACT:    Typ + Titel
              ├── CURRENT BODY:       node.body[:400]                          [KRITISCH]
              ├── BRIEFING/CONTEXT:   context_md[:2000]
              ├── RECENT CONTEXT:     top-5 relevant + last-5, je [:200]
              └── USER REQUEST:       user_message
              +
              Suchresultate (prepend, kein Label)
              ↓
          [E] generate_artifact_edit() → {title, body, context, type, confidence}
              ↓
          [F] Persistence + Undo/Trace
```

### 1.2 Signalquellen und ihre aktuelle Behandlung

| Signalquelle | Wo eingefügt | Limit | Lücke |
|---|---|---|---|
| **Context (eigen)** | `BRIEFING/CONTEXT:` Write-Prompt | 2000 chars | — |
| **Context (eigen)** | `BRIEFING/CONTEXT:` Answer-Prompt | 1500 chars | — |
| **Body (eigen)** | `CURRENT BODY:` Write-Prompt | **400 chars** ← Bug | Tabellen werden abgeschnitten |
| **Body (eigen)** | `BODY:` Answer-Prompt | **300 chars** ← Bug | — |
| **Chat-Verlauf** | `RECENT CONTEXT:` (bis 8 Msgs × 200 chars) | ~1600 chars | Historizität begrenzt |
| **Planning-Call** | Input: user_message + artifact_title | nur Titel | Kein Context/Body → schlechte Suchentscheidung |
| **Suchergebnisse** | Prepend vor Main-Prompt (kein Label) | – | Keine strukturelle Trennung |
| **Constraints** | `CONSTRAINTS:` aus Parent-Node-Walk | Titel only | Kein Body, kein Context der Eltern |
| **Verbundene Artefakte (Body)** | **nicht eingefügt** | – | Vollständig fehlend |
| **Verbundene Artefakte (Context)** | **nicht eingefügt** | – | Vollständig fehlend |
| **Dateien** | **nicht unterstützt** | – | Vollständig fehlend |

### 1.3 Identifizierte Bugs (vor Optimierungen)

**B1 — Body-Trunkierung 400 chars (kritisch)**  
Datei: `backend/app/services/prompt_assembler.py` L199  
Eine Tabelle mit 10 Zeilen hat typisch 600–2000 Zeichen. Das LLM sieht beim Update-Existing-Pfad nur den Anfang und ersetzt dann den Rest mit Halluzinationen oder Lücken. Die nachgelagerte `WICHTIG: Behalte ALLE Zeilen...`-Instruktion kann diesen strukturellen Informationsverlust nicht kompensieren.

**B2 — Answer-Prompt Body-Limit 300 chars (mittel)**  
Datei: `backend/app/services/prompt_assembler.py` L272  
Fragen über ein Artefakt werden mit unvollständigem Kontext beantwortet.

**B3 — Suchergebnisse ohne semantische Trennung (mittel)**  
Suchergebnisse werden als Rohtext direkt vor den Prompt gestellt. Das LLM kann Suchinhalt vs. Artefakt-Inhalt verwechseln, besonders wenn der Suchtext Strukturelemente (Tabellen, Überschriften) enthält.

**B4 — Planning-Call ohne Kontext (mittel)**  
`planning_service.plan_search()` erhält nur `user_message` + `artifact_title`. Ein veraltetes Briefing oder ein Body mit Daten aus 2023 würde eine Suche rechtfertigen — wird aber nicht erkannt.

**B5 — `generate_artifact_edit` System-Prompt: „no markdown"**  
Datei: `backend/app/services/llm.py` L195 (ca.)  
Der System-Prompt für `generate_artifact_edit` enthält noch `"no markdown"` obwohl GFM-Tabellen und -Listen im Body explizit erwartet werden.

---

## 2. Strategie für sehr lange Inhalte (>100.000 Zeichen)

### 2.1 Problem-Charakterisierung

Context-Fenster aktueller LLMs (z.B. Claude 3.5: 200k Tokens, GPT-4o: 128k Tokens) erlauben theoretisch sehr lange Prompts — aber:

1. **Kosten** skalieren linear mit Token-Anzahl
2. **Qualität** fällt bei sehr langen Prompts (Lost-in-the-Middle-Effekt: mittlere Abschnitte werden ignoriert)
3. **Latenz** steigt proportional
4. **Viele Dateien + Graphen** übersteigen auch Long-Context-Grenzen

Für aiboard sind realistisch:
- Großes Briefing/Context: 50k–500k chars (z.B. Word-Import, PDF-Protokoll)
- Viele verbundene Artefakte: 20–200 Knoten × 1k–5k chars = bis 1M chars
- Hochgeladene Dateien: 100k–10M chars

**Drei Ansätze** können kombiniert werden:

### 2.2 Ansatz A — Semantisches Chunking + RAG-Auswahl (empfohlen für lange Bodys/Contexts)

**Prinzip:** Lange Inhalte werden beim Speichern in semantische Chunks zerlegt und als Vektoren gespeichert. Zur Prompt-Zeit werden nur die k relevantesten Chunks per Cosine-Similarity abgefragt.

```
Speichern:
  context_md (lang) 
    → chunk_splitter (256–512 tokens, 20% overlap)
    → embed_chunk() × n
    → artifact_embeddings Tabelle  (artifact_id, chunk_idx, chunk_text, embedding vector)

Abruf (Prompt-Zeit):
  user_message + artifact_title
    → embed_query()
    → cosine_similarity(query_embedding, artifact_embeddings WHERE artifact_id=target)
    → top-k Chunks (k=3–5, ~2000 tokens total)
    → in Prompt als "RELEVANT CONTEXT EXCERPTS:"
```

**Eignet sich für:** Langen Eigenkontext, lange verbundene Artefakt-Bodys, Dateiinhalte.  
**Nicht geeignet für:** Kurze Bodys < 6k chars (Overhead unnötig), Strukturdaten die zwingend zusammenhängen müssen — hier Ganztabellen-Chunks (nächstes Kapitel).  

**Spezialfall Tabellen:** Markdown-Tabellen werden als atomare Chunks behandelt (Header + alle Zeilen zusammen, nie aufgetrennt). Überschreitet eine Tabelle 512 Tokens, wird sie als mehrere überlappende Sub-Tabellen (Header + k Zeilen, sliding) gespeichert.

**Technischer Stack:**
- pgvector Extension (bereits in PostgreSQL verfügbar, kein Extra-Service)
- Embedding-Modell: OpenRouter `openai/text-embedding-3-small` (1536 dim, günstig)
- Tabelle: `artifact_chunk_embeddings (id, artifact_id, source_field, chunk_idx, chunk_text, embedding vector(1536))`
- Trigger: Neue/geänderte `context_md` oder `node.body` → Re-Embedding asynchron (Background-Task)

**2-Tier-RAG-Architektur (Entscheidung nach Diskussion):**

Für jeden langen Inhalt (Body oder Context > 6k chars) wird neben den Chunks auch eine **komprimierte Zusammenfassung** gespeichert:

```
Speichern:
  langer_text (>6k chars)
    ├─ Tier-1: LLM-Komprimierung → summary_text (~500–800 chars)
    │          → embed(summary_text) → artifact_chunk_embeddings (chunk_type='summary')
    └─ Tier-2: chunk_splitter (512 tokens, 20% overlap)
               → embed(chunk_i) × n → artifact_chunk_embeddings (chunk_type='chunk')

Abruf (Prompt-Zeit):
  user_message
    → embed_query()
    → Tier-1: cosine_similarity(query, summaries of ALL neighbors) → top-k Artefakte
    → Tier-2: cosine_similarity(query, chunks of relevant Artefakte) → top-k Chunks
    → in Prompt als 'RELEVANT CONTEXT EXCERPTS:'
```

**Vorteil:** Tier-1 (Summaries) filtert schnell irrelevante Artefakte; Tier-2 liefert präzise Stellen.  
**Für kurze Inhalte (< 6k chars):** kein Chunking, direkt in Prompt — kein RAG-Overhead.

**Entscheidungen aus Diskussion:**
- Embeddings: async via FastAPI `BackgroundTask` (kein Latenz-Overhead beim Speichern)
- Embedding-Modell: `openai/text-embedding-3-small` (1536 dim, günstig, gut für de/en-Mix)
- Chunk-Größe: 512 Tokens (~3000 chars), 20% Overlap
- Staleness-Handling: bei Prompt-Assembly prüfen ob `embedding_status='pending'` → Fallback auf Smart Excerpt (Ansatz C)

**Hybride Suche (BM25 + Vektor + MMR — empfohlen ab RAG-2):**

Reine Vektor-Suche verliert seltene Begriffe, IDs, Tabellenköpfe und Eigennames (low-frequency tokens, Out-of-vocabulary). BM25 als komplementäres Signal kompensiert diese Schwachstelle; MMR (Maximal Marginal Relevance) verhindert redundante Chunks im top-k-Ergebnis.

```python
def retrieve_hybrid(query: str, artifact_id: int, top_k: int = 5) -> list[Chunk]:
    bm25_hits  = bm25_rank(query, chunks_for(artifact_id), n=20)    # sparse
    vec_hits   = cosine_sim(embed(query), chunks_for(artifact_id), n=20)  # dense
    merged     = reciprocal_rank_fusion(bm25_hits, vec_hits)        # RRF
    return mmr_rerank(merged, embed(query), top_k=top_k, lambda_=0.6)     # diversify
```

pgvector bietet kein natives BM25. Für MVP: `pg_trgm`-basierte Approximate-BM25-Approximation (GIN-Index, schnell, keine Extension). Mittelfristig: `pgroonga`-Extension oder Tantivy-Sidecar. Ticket: TKT-273.

### 2.3 Ansatz B — Auto-Split in Unterartefakte (empfohlen für sehr lange Bodys)

**Prinzip:** Wenn ein Body eine konfigurierbare Schwelle überschreitet (z.B. 5k chars), schlägt das System vor, ihn in eigenständige Kind-Artefakte aufzuspalten. Jedes Kind erhält einen eigenen Graph-Knoten, der mit `child_of`-Kante am Eltern hängt.

```
node.body (10k chars, z.B. komplettes Anforderungsdokument)
    → LLM: "Schlage sinnvolle Abschnitte vor (Titel + Inhalt)"
    → [Abschnitt 1: Funktionale Anforderungen, Abschnitt 2: NFRs, ...]
    → User bestätigt Split (interaktiver Preview-Schritt)
    → create_node() × n + edges (child_of)
    → Eltern-Body wird zu Inhaltsverzeichnis / Executive Summary
```

**Eignet sich für:** Lange Anforderungsdokumente, komplexe Analyse-Artefakte, importierte Dokumente.  
**Vorteil:** Jedes Kind-Artefakt hat seinen eigenen Chat-Kontext, ist eigenständig bearbeitbar, eigenständig durchsuchbar.  
**Nachteil:** Erhöhte Graphenkomplexität; User muss Split-Entscheidung treffen.

**Integration mit Bestehenden:** `SplitApplyRequest` ist bereits in `graphs.py` implementiert — Auto-Split würde diesen Pfad nutzen, aber LLM-gesteuert die Sections vorschlagen.

**Entscheidungen aus Diskussion:**
- Trigger: **Dreifach-Signal** — alle drei Modi sind aktiv:
  1. Passiv: Info-Banner im Body-Tab wenn `len(body) > 8000`
  2. Aktiv: Chat-Assistent schlägt Split vor bei nächster Write-Interaktion auf das Artefakt
  3. Konfigurierbar: Threshold und Verhalten per Nutzer/Tenant einstellbar
- Querverweise: Split erzeugt `references`-Edges zwischen Sections, die füreinander relevant sind
- Schwellwert: Default 8k chars, override per Tenant-Settings (`auto_split_threshold_chars`)

### 2.4 Ansatz C — Sliding Window mit struktureller Priorisierung (kurzfristig, kein DB-Schema-Change)

**Prinzip:** Bevor ein langer Body trunkiert wird, wird er strukturell analysiert (Headings, Tabellen-Blöcke) und die zum User-Request relevantesten Abschnitte werden bevorzugt inkludiert.

```python
def _smart_body_excerpt(body: str, user_message: str, max_chars: int = 6000) -> str:
    if len(body) <= max_chars:
        return body
    # Extrahiere Markdown-Sections (## Überschrift + Inhalt)
    sections = _split_markdown_sections(body)
    # Score jede Section nach Keyword-Overlap mit user_message
    scored = sorted(sections, key=lambda s: _keyword_score(s, user_message), reverse=True)
    # Fülle bis max_chars, priorisiert + Rest-Truncation
    result = _assemble_within_budget(scored, max_chars)
    return result + f"\n\n[Body gekürzt — {len(body)} Zeichen total, {len(result)} angezeigt]"
```

**Eignet sich für:** Sofortige Verbesserung ohne DB-Migration. Dient auch als Fallback wenn RAG-Embeddings noch nicht bereit sind (`embedding_status='pending'`).  
**Limitation:** Kein echter semantischer Vergleich — reines Keyword-Matching.

### 2.5 Empfohlene Architektur (Kombination)

```
body / context_md
    │
    ├─ len ≤ 6000:   direkt in Prompt (kein Overhead, kein RAG)
    │
    ├─ 6000–50000:   Ansatz C sofort (Smart Excerpt, Keyword-Scoring)
    │                + Ansatz A nach RAG-2-Migration (Tier-2 Chunks)
    │                + Staleness-Fallback: wenn embedding_status=pending → C
    │
    └─ > 50000:      Pflicht-RAG Tier-1+2 (Ansatz A)
                     + Split-Signal (Banner + Chat-Vorschlag)
                     + Auto-Split-Angebot bei > auto_split_threshold_chars (default: 8k)

**Gesamt-Token-Budget: 12.000 Tokens** — Token-Budget-Guard (TKT-227).

| Prompt-Block | Token-Budget | Anmerkung |
|---|---|---|
| System-Prompt | ≤ 400 | fest |
| CONSTRAINTS (Parent-Walk) | ≤ 800 | max. 4 Eltern × 200 T |
| RELATED ARTIFACTS (Nachbarn) | ≤ 2.000 | 5 Nachbarn × 400 T |
| BRIEFING/CONTEXT | ≤ 2.500 | Tier-2 RAG-Chunks bei > 6k chars |
| ATTACHED FILES | ≤ 2.000 | max. 5 Datei-Chunks |
| CURRENT BODY | ≤ 1.500 | Smart Excerpt |
| SEARCH RESULTS | ≤ 1.000 | Labels inklusive |
| CHAT HISTORY | ≤ 600 | Top-5 + Last-5 × 200 chars |
| USER REQUEST | ≤ 200 | immer vollständig |
| Response-Headroom / Reserve | ~1.000 | für Output-Tokens |

**Hinweis Char-vs-Token:** Char-Budgets korrelieren schlecht mit Kosten (Deutsch/Englisch-Mix: 1 Token ≈ 3–4 Chars). TKT-227 soll intern mit `tiktoken` / Anbieter-Tokenizer arbeiten; die obigen Char-Limits in der Codebase (`[:6000]`, `[:2000]` etc.) sind Näherungen und werden in TKT-227 auf Token-genaue Prüfung umgestellt.

Bei Überschreitung des Gesamt-Budgets: Nachbarn-Snippets zuerst kürzen → Body-Excerpt kürzen → Context kürzen → Chat-History kürzen.
```

---

## 3. Dateien in den Context einbeziehen

### 3.1 Anforderungen

- User lädt eine Datei (PDF, DOCX, TXT, CSV, XLSX, MD) hoch
- Datei wird als Kontext-Quelle einem Artefakt zugeordnet
- Datei-Inhalt fließt in Write- und Answer-Prompts ein
- Datei bleibt nachvollziehbar (Quellen-Transparenz wie bei Suche)
- Long-Context: Dateien können sehr groß sein → RAG-Pflicht ab Schwellwert

### 3.2 Datenmodell

```sql
-- Neue Tabelle
CREATE TABLE artifact_files (
    id          SERIAL PRIMARY KEY,
    artifact_id INTEGER NOT NULL REFERENCES artifacts(id) ON DELETE CASCADE,
    tenant_id   INTEGER NOT NULL,
    filename    TEXT NOT NULL,
    mime_type   TEXT NOT NULL,
    size_bytes  INTEGER NOT NULL,
    storage_key TEXT NOT NULL,           -- S3/Minio-Pfad oder lokaler Pfad
    extracted_text TEXT,                 -- extrahierter Plaintext (async)
    extraction_status TEXT DEFAULT 'pending',  -- pending | done | failed
    created_at  TIMESTAMPTZ DEFAULT now(),
    created_by  INTEGER REFERENCES users(id)
);

-- Embeddings (teilen sich Tabelle mit Context-Embeddings)
ALTER TABLE artifact_chunk_embeddings
    ADD COLUMN source_file_id INTEGER REFERENCES artifact_files(id);
-- source_field: 'context_md' | 'body' | 'file'
```

### 3.3 Ingestierungs-Pipeline

```
Upload (multipart/form-data)
    ↓
POST /artifacts/{id}/files
    ↓
Speicherung (lokales Volumen oder S3/Minio)
    ↓
Background-Task: extract_text()
    ├─ .txt / .md → direkter Text
    ├─ .pdf → pdfplumber / pymupdf
    ├─ .docx → python-docx
    ├─ .csv → pandas → Markdown-Tabelle
    └─ .xlsx → openpyxl → Markdown-Tabelle
    ↓
chunk_and_embed(extracted_text, source='file', artifact_id, file_id)
    → artifact_chunk_embeddings
```

### 3.4 Prompt-Integration

Dateien werden bei der Prompt-Assemblierung wie Context-Embeddings behandelt — RAG-Auswahl der relevantesten Chunks:

```
ATTACHED FILES:
  ┌─ [marketing_brief.pdf, S.3]
  │  "Die Zielgruppe sind Entscheider in Unternehmen mit 50–500 Mitarbeitern..."
  └─ [anforderungen.docx, S.7]
     "Nichtfunktionale Anforderungen: Antwortzeit < 2s für 95% der Requests..."
```

Mit Quellennachweis analog zu Suchresultaten (Transparenz-Block im Frontend).

### 3.5 Frontend-Integration

- Neuer Tab im Artefakt-Overlay: **"Dateien"** (neben Body / Context / Info / Why)
- Drag & Drop oder File-Picker
- Anzeige: Dateiname, Größe, Extraction-Status, Vorschau des extrahierten Texts (erste 500 chars)
- Löschen möglich (mit Undo über `TracePatch`)
- Fortschrittsindikator während Extraktion

### 3.6 Entscheidungen (aus Diskussion)

- **Storage:** Lokales Docker Volume für MVP; `FileStorage`-Interface als Abstraktion für spätere S3/Minio-Migration
- **Dateigröße-Limit:** 20 MB default, 100 MB superadmin, Tenant-Override via `settings_json.file_max_bytes`
- **Unterstützte Typen Phase RAG-3:** txt, md, pdf, docx, csv, xlsx
- **GDPR:** Dateien werden mit dem Artefakt gelöscht; Legal-Hold verhindert Löschung analog zu node.body
- **Cross-Tenant:** Nein (Phase MVP); Phase 4 optional als Bibliotheks-Feature

---

## 4. Optimierungsvorschläge (konsolidiert)

### O1 — Body-Limit sofort erhöhen (🔴 kritisch, 30 Min.)

`prompt_assembler.py` L199: `body[:400]` → `body[:6000]`  
`prompt_assembler.py` L272 (Answer): `body[:300]` → `body[:2000]`

Entfernt den häufigsten Grund für Datenverlust bei Tabellenbearbeitungen.

### O2 — Suchergebnisse als markierte Sektion (🟠 mittel, 1h)

```python
_search_prompt_prefix = (
    "--- SEARCHRESULTS (Web, {date}) ---\n"
    + formatted_results
    + "\n--- END SEARCHRESULTS ---\n\n"
    + preservation_hint
    + "\n\n"
)
```

Verhindert Vermischung von Suchinhalt und Artefakt-Inhalt.

### O3 — Planning-Call mit Context-Snippet (🟠 mittel, 1h)

`planning_service.py`: `user_prompt` um erste 300 chars des `context_md` ergänzen, falls vorhanden. Verbessert Suchentscheidungen bei veralteten Briefings.

### O4 — Verbundene Artefakte in Prompt: 2-Hop mit gewichtetem Edge-Scoring (🟡 mittel, 1–2 Tage)

Im `assemble_write_prompt`: 2-Hop-Nachbarn abfragen, mit kombiniertem Relevanz-Score aus Distanz und Edge-Typ. Entscheidend: Der **Edge-Typ bestimmt nicht nur die Gewichtung, sondern die Art der Instruktion** an das LLM.

**Scoring-Modell:**
```
score = edge_type_base × distance_decay

Edge-Typ-Basis:
  requires / parent:  1.0   → Eltern/Abhängigkeiten, hard constraints
  supports:           0.7   → ergänzende Informationen
  child_of:           0.6   → Kindknoten, gibt Substruktur
  tradeoff:           0.3   → Spannungsfeld, explizites Abwägungssignal

Distanz-Decay:
  1 Hop: × 1.0
  2 Hop: × 0.5

Threshold: score < 0.2 → nicht inkludiert
Max-Nachbarn: 5 (nach Score sortiert)
```

**Instruktions-Mapping je Edge-Typ:**
```
RELATED ARTIFACTS:
  [requires, 1-hop] "Übergeordnete Strategie 2026"
    → Behandle diesen Inhalt als RAHMENBEDINGUNG — Änderungen dürfen dieser Strategie nicht widersprechen.
    Body: ...Snippet 200 chars...

  [tradeoff, 1-hop] "Legacy-System Migration"
    → Dieses Artefakt steht in SPANNUNG zum aktuellen — berücksichtige diese Abwägung.
    Body: ...Snippet 200 chars...

  [supports, 2-hop] "Technische Referenzarchitektur"
    → Zusätzlicher Kontext zur Unterstützung.
    Body: ...Snippet 100 chars...
```

Priorisierung der Auswahl: `requires` > `parent` > `supports` > `child_of` > `tradeoff`.

### O5 — `generate_artifact_edit` System-Prompt: „no markdown" entfernen (🟠 mittel, 15 Min.)

`llm.py` ~L195: `"no markdown"` widerspricht der GFM-Body-Erwartung. Ersetzen durch `"Use GitHub-Flavored Markdown in the body field. Use plain text for assistant_message."`.

### O6 — Merge-Strategie: Partiell-Updates statt Vollersatz (🔵 komplex, 3–5 Tage)

Statt immer den vollen Body zu ersetzen: LLM gibt `patches` zurück (welche Zeile/Sektion ersetzen/hinzufügen), ein deterministischer Merge wendet sie an. Eliminiert Halluzination durch fehlenden Kontext.

**Schema:**
```json
{
  "patches": [
    {"op": "replace_section", "heading": "## Risiken", "content": "..."},
    {"op": "append_table_row", "table_heading": "## Features", "row": "| Feature X | ..."}
  ]
}
```

### O7 — Kontext-Tiering (🟢 langfristig, 0.5 Tage nach RAG-Basis)

Kurze LLM-Klassifikation: „Ist das Briefing für diese Anfrage relevant?" → nur wenn ja, vollen Context inkludieren. Spart Tokens bei reinen Titelbearbeitungen.

### O8 — Verpflichtende Quellenbindung im Output (🟠 mittel, 1–2 Tage)

Jeder abgerufene Chunk wird mit einer eindeutigen Quellen-ID annotiert (Format: `[SRC:artifact_chunk_embeddings.id]` oder `[FILE:artifact_files.id:chunk_idx]`). Die Prompt-Instruktion verlangt, dass das LLM faktische Aussagen mit dieser ID kennzeichnet. Das Frontend rendert die IDs als klickbare Quellen-Links (analog zum bestehenden Transparenz-Block).

**Nutzen:** Halluzinationen werden sofort sichtbar (keine Quellen-ID → nicht aus abgerufenem Context). Auditierbarkeit steigt. Ohne dieses Signal sind Retrieval-Fehler im Output unsichtbar.

**Ticket:** TKT-274.

### O9 — Retrieval-Evaluation vor Rollout (🟠 mittel, 1 Woche)

Vor dem Rollout von RAG-2/3: Aufbau eines Golden Set (50–100 reale Queries mit annotierten Expected-Chunks), automatisierte Metriken und ein CI-Gate.

**Metriken:**
- **Recall@k** (k=3,5): Anteil der Expected-Chunks die in top-k erscheinen
- **MRR** (Mean Reciprocal Rank): Rang des ersten korrekten Chunks
- **Row-Preservation-Rate**: Bei Tabellen-Bearbeitungen — Anteil erhaltener Zeilen
- **Latenz-Quantile** (P50/P95 Retrieval-Latenz)

**CI-Gate:** PR auf `main` führt automatisch `tests/test_rag_quality.py` aus. Recall@5 ≥ 0.80 und Row-Preservation ≥ 0.98 als harte Gates; sonst CI-Fail.

**Tickets:** TKT-270 (Golden Set), TKT-271 (Eval-Harness), TKT-272 (CI-Gate).

---

## 5. Offene Fragen zur Diskussion

| ID | Frage | Dimension | Tendenz |
|---|---|---|---|
| OQ-1 | Embedding: synchron oder async? | Latenz vs. Datenkonsistenz | ✅ async BackgroundTask + Staleness-Fallback auf Smart Excerpt |
| OQ-2 | Embedding-Modell? | Qualität vs. Kosten | ✅ `text-embedding-3-small` (1536 dim, de/en ok) |
| OQ-3 | Tabellenchunking? | Retrieval-Qualität | ✅ Atomarer Tabellenblock; bei Überlänge sliding Sub-Tabellen |
| OQ-4 | Auto-Split: Querverweise? | Datenmodell | ✅ `references`-Edges zwischen Sections |
| OQ-5 | Auto-Split: Trigger? | UX | ✅ Banner + Chat-Vorschlag + konfigurierbar (alle 3) |
| OQ-6 | Auto-Split-Schwellwert? | Flexibilität | ✅ Default 8k chars, Tenant-Override |
| OQ-7 | Dateispeicherung? | Infrastruktur | ✅ Lokales Volume MVP, Interface-Abstraktion für S3-Migration |
| OQ-8 | Datei-Größe-Limit? | Operations | ✅ 20 MB default, 100 MB superadmin |
| OQ-9 | GDPR Dateien? | Compliance | ✅ Löschung mit Artefakt, Legal-Hold greift analog |
| OQ-10 | Cross-Tenant Dateien? | Architektur | ✅ Nein MVP, Phase 4 optional |
| OQ-11 | Merge-Patches: LLM oder regelbasiert? | Implementierungsansatz | ⏳ später — erst RAG stabilisieren |
| OQ-12 | Nachbar-RAG: immer oder ab Schwellwert? | Latenz | ✅ Nur wenn Nachbar-Body > 1000 chars oder `embedding_status=done` |
| OQ-13 | 2-Tier-RAG: Komprimierte Summary per Artefakt? | Qualität | ✅ Ja — Summary-Chunk (chunk_type='summary') als Tier-1-Filter |
| OQ-14 | Token-Budget: `tiktoken` (OpenAI) oder provider-spezifischer Tokenizer? | Portabilität | ⏳ tiktoken als Standard; Abstraktions-Wrapper für andere Provider — TKT-227 klärt |
| OQ-15 | Hybrid Search MVP: pg_trgm oder vollständiger BM25-Stack? | Aufwand vs. Qualität | ⏳ pg_trgm als PoC-Einstieg (TKT-273); Entscheidung zu Produktionsscale nach Eval-Metriken |
| OQ-16 | Source-Binding: LLM annotiert selbst oder Post-Processing? | Implementierbarkeit | ⏳ LLM-Annotation per Instruktion (einfacher); Validierungs-Schicht prüft Format — TKT-274 |
| OQ-17 | Embedding-Queue: eigene Tabelle oder externer Worker (Celery/RQ)? | Infrastruktur | ⏳ DB-Queue-Tabelle als MVP (keine neuen Services); Celery-Migration wenn Volume > 10k/day |

---

## 6. Implementierungsplan — Tickets und Sprints

### Sprint RAG-0 — Schnelle Fixes ohne Schema-Änderung (0.5 Woche)

**Ziel:** Bestehende kritische Bugs beseitigen, sofortiger Mehrwert.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-200 | Body-Limit 400→6000 (Write-Prompt) und 300→2000 (Answer-Prompt) | 30 Min. | 🔴 Muss |
| TKT-201 | `generate_artifact_edit` System-Prompt: „no markdown" entfernen | 15 Min. | 🔴 Muss |
| TKT-202 | Suchergebnisse als markierte Sektion mit Datum-Label | 1h | 🟠 Soll |
| TKT-203 | Planning-Call: Context-Snippet (300 chars) und Body-Summary (100 chars) als zusätzlicher Input | 1h | 🟠 Soll |
| TKT-204 | Smart Body Excerpt: Markdown-Section-Scoring für intermediate Längen (6k–50k) | 4h | 🟡 Kann |

Exit-Kriterien:
- Tabellen mit 50+ Zeilen werden vollständig an das LLM übergeben
- Kein Datenverlust bei Bearbeitung langer Artefakte

---

### Sprint RAG-1 — Verbundene Artefakte + Nachbar-Kontext (1 Woche)

**Ziel:** Das LLM kennt direktive und verwandte Artefakte beim Bearbeiten.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-210 | `assemble_write_prompt`: 2-Hop-Nachbarn mit Body/Context-Snippets und Edge-Typ-Instruktion | 1.5 Tage | 🟠 Soll |
| TKT-211 | Relevanz-Scoring: `score = edge_type_base × distance_decay`, threshold 0.2, max 5 Nachbarn | 0.5 Tag | 🟠 Soll |
| TKT-212 | Edge-Typ-zu-Instruktion-Mapping: requires=constraint, tradeoff=tension, supports=context | 0.5 Tag | 🟠 Soll |
| TKT-213 | Token-Budget für Nachbarn: dynamisch aus 12k-Token-Gesamt-Budget (TKT-227) subtrahiert | 0.5 Tag | 🟠 Soll |
| TKT-214 | Tests: Prompt-Assemblierung mit 2-Hop-Nachbarn, Edge-Instruktionen | 0.5 Tag | 🟠 Soll |

Exit-Kriterien:
- Bei einem Artefakt mit `requires`-Kante auf ein Elternartefakt wird dessen Kontext im Prompt sichtbar
- Keine Prompt-Überschreitung (Token-Budget-Check)

---

### Sprint RAG-Q — Quality Gate & Observability (parallel zu RAG-1, Gate vor RAG-2-Rollout)

**Ziel:** Messbare Qualitätssicherung, Regression-Schutz, Betriebsbereitschaft — bevor RAG-2/3 produktiv breit eingesetzt wird.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-270 | Golden Set: 50–100 reale Queries mit Expected-Chunks annotieren | 2 Tage | 🔴 Muss |
| TKT-271 | Eval-Harness: Recall@k, MRR, Row-Preservation-Rate, Latenz-Quantile | 1.5 Tage | 🔴 Muss |
| TKT-272 | CI Regression-Gate: `tests/test_rag_quality.py`, Recall@5 ≥ 0.80, Row-Preservation ≥ 0.98 | 1 Tag | 🔴 Muss |
| TKT-273 | Hybrid-Search PoC: BM25-Approximation via `pg_trgm` + Reciprocal Rank Fusion | 2 Tage | 🟠 Soll |
| TKT-274 | Source-Binding: Chunk-/Datei-IDs je Prompt-Abschnitt, Frontend-Quellen-Overlay | 1.5 Tage | 🟠 Soll |
| TKT-275 | Embedding-Queue: Idempotenz-Key, Retry-Mechanismus (3×), Dead-Letter-Queue | 1 Tag | 🔴 Muss |
| TKT-276 | Cost-Cap per Tenant: Embedding-Kosten-Tracking + konfigurierbares Soft/Hard-Limit | 1 Tag | 🟠 Soll |
| TKT-277 | Observability: Latenz-Histogramm (P50/P95), Pending-Queue-Länge, Retrieval-Hitrate als Metrics-Endpoint | 1 Tag | 🟠 Soll |

Exit-Kriterien:
- `test_rag_quality.py` läuft in CI durch, Recall@5 ≥ 0.80
- Embedding-Queue hat Dead-Letter + idempotentes Re-Processing
- Embedding-Kosten-Tracking aktiv für alle Tenants
- `/ops/rag-metrics` liefert aktuelle Queue-Länge + Retrieval-Hitrate

---

### Sprint RAG-2 — pgvector + Embedding-Basis (1.5 Wochen)

**Ziel:** Infrastruktur für semantisches Retrieval; initiale Nutzung für lange Context-Felder.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-220 | pgvector Extension aktivieren + Alembic-Migration | 0.5 Tag | 🔴 Muss |
| TKT-221 | Tabelle `artifact_chunk_embeddings` (artifact_id, source_field, chunk_idx, text, vector) anlegen | 0.5 Tag | 🔴 Muss |
| TKT-222 | `embedding_service.py`: `embed_text()`, `chunk_text()`, `embed_artifact()`, `compress_to_summary()` | 1.5 Tage | 🔴 Muss |
| TKT-223 | Trigger: context_md-Änderungen → Re-Embedding async (BackgroundTask) | 1 Tag | 🔴 Muss |
| TKT-224 | Trigger: node.body-Änderungen → Re-Embedding async (analog TKT-223) | 0.5 Tag | 🔴 Muss |
| TKT-225 | 2-Tier-RAG: `retrieve_summary_tier(query, artifact_ids)` + `retrieve_chunks_tier(query, artifact_id, k)` | 1.5 Tage | 🔴 Muss |
| TKT-226 | `assemble_write_prompt`: Tier-1 für Nachbarn-Filterung, Tier-2 für genaue Chunks, Fallback auf Smart-Excerpt wenn pending | 1 Tag | 🔴 Muss |
| TKT-227 | Token-Budget-Guard: 12k-Token-Limit via `tiktoken`, Sub-Budget-Slots per Block, Kürzungs-Reihenfolge | 1 Tag | 🔴 Muss |
| TKT-228 | Spezielles Tabellen-Chunking: atomare Tabellen-Blöcke, sliding Sub-Tabellen bei Überlänge | 1 Tag | 🟠 Soll |
| TKT-229 | Ops-Endpoint: `GET /ops/embedding-status` (embedded/pending/failed je Artifact) | 0.5 Tag | 🟡 Kann |

Exit-Kriterien:
- Ein Artefakt mit 100k-char-Context liefert beim Write-Prompt nur die relevanten 3–5 Chunks
- Embedding-Backfill für alle bestehenden Artefakte läuft ohne Timeout

---

### Sprint RAG-3 — Datei-Upload und -Ingestierung (1.5 Wochen)

**Ziel:** User kann Dateien als Kontext-Quellen zu Artefakten hinzufügen.

Hinweis: `RAG-3-BACKLOG-*` sind Platzhalter für noch nicht vergebene Ticket-IDs.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-230 | Alembic-Migration: `artifact_files` Tabelle | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-01 | `POST /artifacts/{id}/files` — Upload, Speicherung, Metadaten | 1 Tag | 🔴 Muss |
| RAG-3-BACKLOG-02 | `GET /artifacts/{id}/files` — Liste + Vorschau | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-03 | `DELETE /artifacts/{id}/files/{file_id}` — Löschung mit Undo | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-04 | Text-Extraktion Backend: txt/md direkt, pdf (pdfplumber), docx (python-docx) | 1.5 Tage | 🔴 Muss |
| RAG-3-BACKLOG-05 | Text-Extraktion: csv/xlsx → Markdown-Tabellen-Format | 0.5 Tag | 🟠 Soll |
| RAG-3-BACKLOG-06 | Chunk + Embed extrahierter Dateitexte (nutzt TKT-222 Basis) | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-07 | Prompt-Integration: File-Chunks im RAG-Retrieval gleichrangig mit Context-Chunks | 0.5 Tag | 🔴 Muss |
| TKT-238 | Frontend: Dateien-Tab in Artefakt-Overlay (Drag & Drop, Liste, Status) | 1.5 Tage | 🔴 Muss |
| RAG-3-BACKLOG-08 | Frontend: Quellen-Transparenz — Datei-Chunks im transparenz-Block wie Suchresultate | 0.5 Tag | 🟠 Soll |
| RAG-3-BACKLOG-09 | Datei-Größe-Limit + MIME-Allowlist (configurable via tenant settings) | 0.5 Tag | 🟠 Soll |
| TKT-241 | Tests: Upload/Extraktion/Retrieval End-to-End | 1 Tag | 🔴 Muss |

Exit-Kriterien:
- User lädt ein PDF hoch, sein Inhalt taucht im nächsten Write-Prompt auf
- Datei-Löschung funktioniert mit Undo
- MIME-Typ-Validation schlägt bei unerlaubten Typen fehl

---

### Sprint RAG-4 — Auto-Split + Split-Signaling (1.5 Wochen)

**Ziel:** Lange Artefakte können strukturiert aufgeteilt werden; Dreifach-Signal für den User.

Hinweis: `RAG-4-BACKLOG-*` sind Platzhalter für noch nicht vergebene Ticket-IDs.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-250 | `POST /artifacts/{id}/suggest-split` — LLM schlägt Sections vor | 1 Tag | 🟡 Kann |
| RAG-4-BACKLOG-01 | Frontend: Split-Preview-Dialog (Section-Liste, Confirm/Ablehnen) | 1 Tag | 🟡 Kann |
| RAG-4-BACKLOG-02 | Split-Apply: nutzt bestehende `SplitApplyRequest`-Infrastruktur | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-03 | Schwellwert-Konfiguration: `auto_split_threshold_chars` per Tenant, default 8000 | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-04 | Signal-1: Info-Banner im Body-Tab wenn Body > Schwellwert | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-05 | Signal-2: Chat-Assistent schlägt Split bei nächster Write-Interaktion vor (im Write-Pfad prüfen) | 0.5 Tag | 🟡 Kann |
| TKT-256 | Signal-3: Per-Nutzer/Tenant-Konfiguration Threshold + Signal-Präferenz | 0.5 Tag | 🟡 Kann |
| TKT-260 | Merge-Patch-Schema: LLM gibt `patches[]` statt vollen Body zurück | 2 Tage | 🔵 Vision |
| RAG-4-BACKLOG-06 | Deterministischer Patch-Apply: `apply_markdown_patches(body, patches)` | 1.5 Tage | 🔵 Vision |
| TKT-262 | Fallback: wenn Patch-Apply fehlschlägt → Full-Replace mit Warnung | 0.5 Tag | 🔵 Vision |

Exit-Kriterien (Basis):
- User kann bei Artefakt > 8k chars Split vorschlagen lassen
- Split erzeugt Kind-Knoten mit `child_of`-Edges

Exit-Kriterien (Vision):
- LLM-Edits von Tabellen mit 100 Zeilen ändern nur die betroffenen Zeilen
- Undo funktioniert auf Patch-Ebene

---

## 7. Abhängigkeiten und Sequenz

```
RAG-0 (Fixes)
    ├──► RAG-1 (Nachbar-Kontext)
    └──► RAG-Q (Quality Gate + Observability)   ← parallel zu RAG-1, Gate vor RAG-2
              ↓ (alle RAG-Q Exit-Kriterien erfüllt)
          RAG-2 (pgvector + Embedding-Basis)
              ↓
          RAG-3 (Datei-Upload)     RAG-4 (Auto-Split) [optional]
```

RAG-0 und RAG-1 haben keine DB-Schema-Abhängigkeiten.  
RAG-Q läuft **parallel** zu RAG-1; seine Exit-Kriterien (CI-Gate grün, Embedding-Queue produktionsbereit) sind hartes **Go/No-Go-Gate** vor RAG-2-Rollout.  
RAG-2 ist Voraussetzung für RAG-3 (Datei-Embeddings nutzen dieselbe Infrastruktur).  
RAG-4 ist unabhängig von RAG-2/3 (basiert auf bestehender Split-API).

---

## 7.4 Ticket-Mapping (Update 7. März 2026)

| Cluster | Tickets | Zweck |
|---|---|---|
| Split Intelligence Gap Closure | TKT-321, TKT-322, TKT-323, TKT-324, TKT-325, TKT-326, TKT-327, TKT-328 | Mehrstufiges Splitten, tenantfähige Defaults, semantische Split-Qualität, Explainability, Presets und Operability. |
| Graph Optimization Loop | TKT-329, TKT-330, TKT-331, TKT-332, TKT-333, TKT-334 | Geschlossener Optimize-Run inkl. Context-/Text-Balancing, Auto-Edging, Preview/Apply/Undo. |

---

## 8. Risiken

| Risiko | Wahrscheinlichkeit | Impact | Mitigation |
|---|---|---|---|
| pgvector-Migration auf Produktionsdaten | mittel | hoch | Migration in Wartungsfenster, Backfill als separater Job mit Rate-Limit |
| Embedding-API-Kosten bei großem Datenbestand | mittel | mittel | Lazy-Embedding (nur bei Zugriff), Batch-Kosten-Schätzung vorab |
| Dateiextraktion: unsaubere PDFs (Scans, Tabellen-PDFs) | hoch | mittel | Fallback auf OCR-Warnung; extraction_status=failed kommunizieren |
| LLM-Patch-Schema: Halluzinationen bei Patch-Generierung | hoch | mittel | Deterministic Apply + Validierung; Fallback Full-Replace |
| Datei-Storage: Volumen-Wachstum bei vielen Uploads | mittel | mittel | Quota per Tenant + Warnung ab 80% |
| Embedding-Queue: Rückstau bei vielen gleichzeitigen Änderungen | mittel | mittel | Dead-Letter + Idempotenz-Key (TKT-275); Rate-Limit pro Tenant |
| Hybrid-Search: `pg_trgm` skaliert schlecht bei > 100k Chunks | mittel | mittel | Indexgröße monitoren; Fallback auf Vector-only; Tantivy-Sidecar für Phase 2 |
| Keine Retrieval-Metriken vor Rollout → blinde Qualitätsannahmen | hoch | hoch | RAG-Q Sprint zwingend vor RAG-2-Rollout (TKT-270–272) — CI-Gate als Schutz |

---

## Anhang: Messbare Erfolgskriterien (KPIs)

| KPI | Ist (geschätzt) | Ziel nach RAG-0 | Ziel nach RAG-2/3 |
|---|---|---|---|
| Tabellenzeilen-Erhalt bei Edit (20-Zeilen-Tabelle) | ~60% | >98% | >99% |
| Antwortqualität bei langen Contexts (user-rated) | unbekannt | n/a | >80% positiv |
| Ø Prompt-Tokens pro Write-Request | ~800 | ~1200 (mehr Body) | ~2000 (RAG-Budget) |
| Time-to-First-Response | ~4s | ~4.5s | ~5s (RAG-Overhead akzeptabel) |
| Dateien pro Artefakt (Nutzung nach 4 Wochen) | n/a | n/a | >30% aktiv genutzt |
| Recall@5 (Retrieval Golden Set) | n/a (nicht gemessen) | n/a | ≥ 0.80 nach RAG-2 |
| MRR (Mean Reciprocal Rank, Golden Set) | n/a | n/a | ≥ 0.70 nach RAG-2 |
| Embedding-Pending-Queue-Länge (P99, 5-Min-Fenster) | n/a | < 50 Items | < 10 Items |
| Retrieval-Hitrate (Chunks tatsächlich genutzt / abgerufen) | n/a | n/a | > 60% nach RAG-3 |


### Quelle: `docs/konzept-semanticnetwork.md`

# Konzept: Semantisches Netz — Artefakt-Graph als Wissensrepräsentation

**Status:** teilumgesetzt — TKT-304/305 done, TKT-306/307 geplant (Stand 9. März 2026)  
**Autor:** GA  
**Zugehörige TKTs:** TKT-304 (done: Edge-Typ-Vervollständigung), TKT-305 (done: Ontologie-Validation), TKT-306 (planned: GraphRAG Cluster Summaries), TKT-307 (planned: Inferenzregeln)  
**Verwandte Dokumente:**
- [`konzept.md`](konzept.md) §6 (Knowledge Engine, Grundarchitektur)
- [`konzept-rag.md`](konzept-rag.md) (Embedding-Retrieval, Tier-1/Tier-2)
- [`konzept-microplanning.md`](konzept-microplanning.md) (Execution-Plan v0.4: plan_revision, ensure_input, Plan/Runtime-Konsistenz)
- [`docs/domainpacks/detailkonzept.md`](domainpacks/detailkonzept.md) (Typ-Ontologie per Domainpack)

---

## 1. Einordnung: Was ist das semantische Netz in aiboard?

Der Graph in aiboard ist **kein reiner Visualisierungsgraph**. Er ist ein **partiell formales semantisches Netz**: Knoten sind typisierte Wissensbausteine (Artefakte), Kanten tragen benannte Relationen. Diese Relationen haben Bedeutung — sie steuern, wie der persönliche Experte Inhalte liest, bewertet und verknüpft.

Das unterscheidet aiboard von einfachen Mind-Map-Tools: Die Kanten sind nicht dekorativ, sie sind **maschinell interpretierbar** (Scoring, Traversal, Prompt-Instruktion, Inferenz).

**Bezug zur Architektur (vgl. [`konzept.md`](konzept.md) §6):**
```
Tenant → Variant → Workspace → Graph → Nodes/Edges → Artefakte
```
Ein Graph ist technisch universell; seine **Semantik** kommt aus dem Domainpack (`types.yaml`), das festlegt welche Kanten-Typen zwischen welchen Artefakt-Typen erlaubt sind.

---

## 2. Aktuelle Edge-Typen und ihr Status

### 2.1 Implementierte Typen (in `prompt_assembler.py` bekannt + gescored)

| Edge-Typ | Score | Richtung | Bedeutung |
|----------|-------|----------|-----------|
| `depends_on` | 0.9 | gerichtet | A setzt B voraus — B muss existieren und konsistent sein, damit A gilt |
| `contradicts` | 0.9 | symmetrisch | A und B können nicht gleichzeitig wahr sein — Konflikt muss aufgelöst werden |
| `supports` | 0.7 | gerichtet | B liefert Evidenz/Argument für A |
| `references` | 0.5 | gerichtet | A nennt B als Quelle oder Verweis (schwache inhaltliche Kopplung) |
| `requires` | 0.9 | gerichtet | wie `depends_on`, aber strikter: A ist ohne B nicht lauffähig/gültig |
| `constrains` | 0.8 | gerichtet | B schränkt den Handlungsraum von A ein |
| `parent` | 0.9 | gerichtet | B ist Oberthema / Scope von A (hierarchisch) |

**Nicht in `_EDGE_TYPE_BASE_SCORE` definiert, aber in `konzept.md` erwähnt:**
- `alternative_to`, `tradeoff_with`, `satisfies`, `violates`, `influences`, `creates`, `belongs_to`, `cites`, `derived_from`, `compares_to`, `appears_in`, `defines`

Diese Typen sind **orphaned**: Sie können im Graph gesetzt werden, aber der `PromptAssembler` kennt keinen Score für sie (Fallback: 0.3) und keine Instruktion (Fallback: „VERWANDTES ARTEFAKT — zusätzlicher Kontext."). Das reduziert ihren Wert für den Experten auf nahe null.

### 2.2 Priorisierung der Edge-Typ-Ergänzung (für TKT-308)

Nicht alle 15+ Typen auf einmal — gestaffelte Ergänzung:

| Phase | Edge-Typen | Begründung |
|-------|-----------|------------|
| **A** | `depends_on`, `requires`, `supports`, `contradicts`, `constrains` | Kern für Planung & Konsistenz — direkter Prompt-Qualitätseffekt |
| **A** | `references`, `cites`, `derived_from` | Evidenz & Quellen — häufig in Domainpacks |
| **A** | `tradeoff_with` | Entscheidungskontext für Optionenvergleich — direkt relevant bei Planung |
| **B** | `parent`, `belongs_to`, `appears_in` | Hierarchie — niedrigerer Scoring-Impact |
| **C** | `alternative_to`, `satisfies`, `violates` | Inventions-/Constraints-Kontext |
| **D** | `influences`, `creates`, `compares_to` | Schwächerer direkter Impact, erst wenn Ontologie stabil |

Phase A umfasst damit **8 Typen** — machbar in einem Sprint.

### 2.3 Domainpack-Ontologie (Quelle: `types.yaml`)

Domainpacks drücken über `edge_type`-Felder in ihren Artefakt-Typ-Definitionen aus, *welche Standardkante* beim Verknüpfen dieses Typs mit einem anderen Typ empfohlen wird. Das ist aber nur ein Default — der Nutzer kann manuell jeden Kantentyp setzen.

**Problem**: Es gibt keine **Constraint-Validierung** zur Laufzeit. Ein Nutzer kann today eine `contradicts`-Kante zwischen zwei Artefakten ziehen, obwohl der Domainpack diese Kombination semantisch nicht vorsieht. Das System akzeptiert es stillschweigend.

### 2.4 Edge-Type Contract (neu, v0.3)

Jeder Edge-Typ wird durch ein formales **Contract-Objekt** beschrieben. Das wird zur einzigen Quelle der Wahrheit für Scoring, Prompt-Rendering, Traversal und Ontologie-Validierung.

```python
# app/services/prompt_assembler.py (oder edge_type_registry.py)
EDGE_TYPE_CONTRACTS: dict[str, EdgeTypeContract] = {
    "depends_on": EdgeTypeContract(
        directiveness="strong",       # strong | moderate | weak
        directionality="directed",     # directed | symmetric | inverse_available
        transitive=True,
        mutual_exclusive_with=[],
        default_weight=0.9,
        base_score=0.9,
        prompt_label_forward="A hängt ab von B",
        prompt_label_inverse="B wird benötigt von A",
    ),
    "contradicts": EdgeTypeContract(
        directiveness="strong",
        directionality="symmetric",
        transitive=False,
        mutual_exclusive_with=["supports"],
        default_weight=0.9,
        base_score=0.9,
        prompt_label_forward="A widerspricht B",
        prompt_label_inverse="A widerspricht B",   # symmetrisch → gleich
    ),
    "tradeoff_with": EdgeTypeContract(
        directiveness="moderate",
        directionality="symmetric",
        transitive=False,
        mutual_exclusive_with=[],
        default_weight=0.7,
        base_score=0.7,
        prompt_label_forward="A steht im Tradeoff mit B",
        prompt_label_inverse="A steht im Tradeoff mit B",
    ),
    # ... alle Phase-A-Typen analog
}
```

| Feld | Bedeutung |
|------|----------|
| `directiveness` | Wie stark bindet die Kante den Experten in seiner Antwort? |
| `directionality` | Symmetrisch oder gerichtet? `inverse_available` → separate Umkehrkante |
| `transitive` | Wird beim 2-Hop-Traversal transitiv propagiert? |
| `mutual_exclusive_with` | Kanten-Typen, die zwischen denselben Artefakten nicht gleichzeitig erlaubt sind |
| `default_weight` | Wird gesetzt, wenn der Nutzer kein explizites Gewicht angibt |
| `prompt_label_forward` | Renderingtext im Prompt (Richtung A→B) |
| `prompt_label_inverse` | Renderingtext im Prompt (Richtung B→A) |

**Bridging zu Domainpacks**: Domainpacks können `EDGE_TYPE_CONTRACTS` erweitern oder einzelne Felder überschreiben (z. B. `default_weight` für `supports` im Finanz-Domainpack höher setzen). Damit wird TKT-304 nicht zu Tech-Debt sondern zur stabilen Extension-API.

---

## 3. Semantische Eigenschaften der Kanten — was heute fehlt

### 3.1 Formalität: Richtung + Transitivität + Symmetrie

Heute behandelt `_collect_neighbor_artifacts()` alle Kanten **direction-agnostic** (beide Richtungen werden gleichwertig traversiert). Das ist für die Neighbor-Selektion pragmatisch, verliert aber semantische Information:

| Eigenschaft | Korrekte Behandlung | Aktuell |
|-------------|--------------------|----|
| **Symmetrie** | `contradicts` ist symmetrisch (A↔B), `supports` nicht | direction-agnostic für alle |
| **Transitivität** | `depends_on` ist transitiv (A→B→C bedeutet A depends C), `references` nicht | nur 2-Hop, kein Typ-Bewusstsein |
| **Inversion** | `parent` von A nach B bedeutet B ist `child` von A — aber `child` existiert nicht als separater Typ | nicht vorhanden |
| **Exklusivität** | `contradicts` schließt `supports` zwischen denselben Artefakten aus | nicht geprüft |

**Direction-aware Prompt Labels (v0.3):**

Sobald der `EdgeTypeContract` (§2.4) vorhanden ist, rendert der `PromptAssembler` Kanten mit Richtungskontext:

```python
# In _collect_neighbor_artifacts() — kein DB-Schema-Aufwand
if edge.source_id == focal_artifact_id:
    label = contract.prompt_label_forward   # A → B
else:
    label = contract.prompt_label_inverse   # B → A

# Im Prompt-Block:
# ABHÄNGIGES ARTEFAKT (A hängt ab von B) — Konfidenz 82 %
# statt bisher: ABHÄNGIGES ARTEFAKT — zusätzlicher Kontext.
```

Kein DB-Change nötig — nur Rendering-Logik in `prompt_assembler.py`.

### 3.2 Konfidenz vs. Kantengewicht

Artefakte haben ein `confidence`-Feld (0–100). Kanten haben kein eigenes Konfidenzfeld — `weight` in der `edges`-Tabelle existiert zwar (vgl. `konzept.md` Schema), aber der `PromptAssembler` liest es nicht aus.

**Konsequenz**: Eine `supports`-Kante mit Gewicht 0.1 (sehr schwache Unterstützung, manuell gesetzt) wird gleich behandelt wie eine mit Gewicht 1.0. Das macht Edge-Gewichte unbrauchbar.

**Konfidenz-Formel v1** (direkt in `_collect_neighbor_artifacts()` implementierbar):

```python
# Einzel-Kante — Multiplikator statt min():
# edge.weight als Faktor [0.0–1.0] dämpft die Artefakt-Konfidenz
neighbor_confidence = artifact.confidence * edge.weight
# Beispiel: artifact.confidence=80, edge.weight=0.4 → neighbor_confidence=32
# (min() ergäbe min(80, 40)=40 — zu optimistisch bei schwachen Kanten)

# Mehrere eingehende Kanten auf dasselbe Zielartefakt:
# gewichteter Mittelwert (stabiler als Max bei Ausreißern)
neighbor_confidence = (
    sum(artifact.confidence * w for w in weights) / sum(weights)
)
```

**Separation: `neighbor_score` vs. `neighbor_confidence` (v0.3)**

| Wert | Formel | Verwendung |
|------|--------|-----------|
| `neighbor_score` | `edge_type_base_score × distance_decay` | Ranking — welche Nachbarn werden in den Prompt aufgenommen? |
| `neighbor_confidence` | `artifact.confidence × edge.weight` | Prompt-Caveat — wie sicher ist die Information? |

```python
# Im Prompt-Block:
# ABHÄNGIGES ARTEFAKT (A hängt ab von B) — Konfidenz 32 %
# → LLM erhält Hinweis: „Diese Information ist mit erhöhter Unsicherheit zu behandeln."
```

Bewusst einfach — keine Bayesianische Propagation. Schwache Kanten (`weight < 0.3`) dämpfen `neighbor_confidence` stark. `neighbor_score` bleibt unabhängig davon (nur `edge_type` + Hop-Distanz bestimmt das Ranking).

### 3.3 Fehlende Inferenzregeln

In klassischen semantischen Netzen und Knowledge Graphs gibt es einfache Schlussregeln. In aiboard sind folgende naheliegend aber unimplementiert:

| Situation | Mögliche Inferenz |
|-----------|-------------------|
| A `contradicts` B, B `supports` C | A steht in Spannung zu C (indirekte Widerspruchspropagation) |
| A `depends_on` B, B `depends_on` C | A `depends_on` C (transitiv) |
| A `contradicts` B und A `supports` B | Inkonsistenz → sollte als Warnung markiert werden |
| Mehrere Artefakte `support` dasselbe Ziel | Konsenssignal → erhöht effektive Konfidenz des Ziels |

---

## 4. GraphRAG-Ansatz: Community Summaries für Cluster

**Referenz:** Edge et al., Microsoft Research, 2024 — *From Local to Global: A Graph RAG Approach to Query-Focused Summarization*

### 4.1 Kernidee

Statt den Graphen zur Laufzeit zu traversieren (wie heute in `_collect_neighbor_artifacts()`), werden **Cluster stark verknüpfter Artefakte** vorab erkannt und mit einer Zusammenfassung versehen. Bei einer Nutzeranfrage wird die Cluster-Summary abgerufen, nicht die Roh-Inhalte der Einzelknoten.

**Für aiboard bedeutet das:**

```
Schreib-Zeit (beim Speichern eines Artefakts):
  1. embed_artifact() → Tier-1 Summary + Chunks (existiert bereits)
  2. [NEU] detect_neighborhood_cluster(artifact_id) → benachbarte Artefakte 
         mit hohem Score (depends_on + supports innerhalb von 2 Hops)
  3. [NEU] compress_cluster_to_summary(cluster_ids) → ~600-Zeichen-Cluster-Summary
         wird als Tier-1-Summary-Chunk mit chunk_type="cluster_summary" gespeichert

Abfrage-Zeit (beim Prompt-Aufbau):
  statt: _collect_neighbor_artifacts() → rohe Artefakt-Inhalte (bis 8k Zeichen)
  neu:   retrieve_summary_tier(query, neighbor_cluster_id) → Cluster-Summary (~600 Zeichen)
```

**Effizienzgewinn**: Der Neighbor-Block im Prompt schrumpft von bis zu 8.000 Zeichen auf ~600–1.200 Zeichen (1–2 Cluster-Summaries). Der LLM-Hauptcall bekommt konzentriertere, relevantere Informationen.

### 4.2 Cluster-Erkennung (einfachste sinnvolle Heuristik)

Kein Leiden-Algorithmus nötig. Eine pragmatische Heuristik:

```python
def detect_neighborhood_cluster(artifact_id, db, max_depth=2, min_score=0.5):
    """
    Traversiere den Graphen bis Tiefe 2.
    Behalte nur Kanten mit _EDGE_TYPE_BASE_SCORE >= min_score.
    Returne Liste von artifact_ids, die zum "Cluster" gehören.
    Cluster-Grenze: max 10 Artefakte, sonst Top-10 nach Score.
    Threshold: min. 4 Artefakte, sonst None → Fallback auf rohe Neighbor-Inhalte.
    """
```

**Überlappende Cluster**: Ein Artefakt kann zu mehreren Clustern gehören. Cluster werden als `artifact_clusters`-Objekte modelliert (v0.3):

```python
# artifact_clusters — gespeichert in ArtifactChunkEmbedding.metadata_json
{
    "chunk_type": "cluster_summary",
    "cluster_id": "cl_7f3a",             # stabile UUID pro Cluster
    "center_artifact_id": 42,            # Artefakt mit höchstem In-Degree im Cluster
    "member_artifact_ids": [42, 17, 33, 91],
    "cluster_hash": "sha256:abcd1234...",  # Hash über member_ids + edge_weights → Invalidierung
    "text": "<600-Zeichen Summary>",
    "stale": False,
    "generated_at": "2026-03-05T10:00:00Z"
}
```

**2-Stage Retrieval (v0.3):**

```
Stage 1 — Topology-first:
  alle Cluster, bei denen focal_artifact_id in member_artifact_ids → sofort included
  (deterministisch, kein Embedding-Lookup — Nachbarschaft ist bereits bekannt)

Stage 2 — Query-ranked:
  retrieve_summary_tier(query, candidate_cluster_ids) → Top-N nach Embedding-Score
  (wählt aus mehreren Cluster-Summaries die query-relevanteste)
```

Retrieval: Stage 1 liefert Cluster des fokalen Artefakts, Stage 2 rankt nach Query-Relevanz.

### 4.3 Invalidierung

Cluster-Summary wird als `stale = True` markiert und asynchron via `rag_queue` regeneriert — aber **nur bei signifikanten Änderungen**:

- `confidence`-Änderung > 10 Punkte
- Textlänge-Änderung > 20 %
- Edge-Typ- oder Weight-Änderung an einer Cluster-Kante

Kleine Korrekturen (Tippfehler, Formatierung) triggern keine Regeneration.

---

## 5. Ontologie-Härtung: Validierung zur Laufzeit

### 5.1 Erlaubte Kanten je Typ-Kombination

`types.yaml` per Domainpack definiert bereits empfohlene `edge_type`-Defaults. Die Härtung ergänzt ein optionales `allowed_edges`-Feld:

```yaml
artifact_types:
  - id: hypothesis
    allowed_edges:
      outgoing: [supports, contradicts, derived_from, references]
      incoming: [supports, contradicts, requires, derived_from]
```

Fehlt `allowed_edges`, sind alle Typen erlaubt (Backward-Kompatibilität).

### 5.2 Validierungszeitpunkt

Statt Ablehnung beim Speichern (Breaking) → **Warn-Signal**: `edge.validation_status = "ontology_mismatch"` wird gesetzt, im Canvas als gelbes Kantenhighlight sichtbar. Der Nutzer kann es ignorieren oder korrigieren.

**Degradation Rules bei `ontology_mismatch` (v0.3):**

Ein `ontology_mismatch`-Flag hat direkte Auswirkungen auf Scoring und Prompt-Rendering:

| Stufe | Bedingung | Effekt |
|-------|-----------|--------|
| Soft | `edge.validation_status = "ontology_mismatch"` | `neighbor_score × 0.6` (reduzierter Ranking-Score) |
| Soft | wie oben | Prompt-Instruktion: `"(Hinweis: Diese Kante entspricht nicht dem empfohlenen Schema — mit Vorsicht verwenden.)"` |
| Hard (Phase B) | `mutual_exclusive_with`-Verletzung (aus Contract §2.4) | Kante wird abgelehnt (HTTP 422) — nicht nur gewarnt |

Das verhindert, dass falsch gezogene Kanten mit voller Scoring-Power in den Prompt fließen, ohne dabei Breaking zu sein.

```python
# In _collect_neighbor_artifacts():
if edge.validation_status == "ontology_mismatch":
    score = base_score * ONTOLOGY_MISMATCH_PENALTY   # = 0.6
    prompt_caveat = " (schema-abweichend)"
else:
    score = base_score
    prompt_caveat = ""
```

---

## 6. Integrationspunkte mit bestehenden Komponenten

| Komponente | Heutiger Stand | Erweiterung durch dieses Konzept |
|-----------|---------------|----------------------------------|
| `prompt_assembler.py` `_EDGE_TYPE_BASE_SCORE` | 7 Typen mit Score | Alle erwähnten Typen ergänzen (15+), `weight`-Feld aus DB einlesen |
| `prompt_assembler.py` `_EDGE_TYPE_INSTRUCTION` | 7 Typen | Alle Typen mit semantisch korrekter Instruktion |
| `embedding_service.py` `compress_to_summary()` | Artefakt-Summary | Cluster-Summary als neuer Chunk-Typ |
| `embedding_service.py` `retrieve_summary_tier()` | Artifact-IDs → ranked | Cluster-Summary-Retrieval ergänzen |
| `rag_queue.py` | Embed-Queue bei Artefakt-Änderung | Cluster-Invalidierung triggern |
| `models.py` `Edge` | `weight`, `type`, `metadata_json` | `validation_status` ergänzen (optional) |
| Domainpack `types.yaml` | `edge_type` Default | `allowed_edges` optional ergänzen |
| Canvas UI | Edge-Typ-Wechsler (TKT-158, F43) | Ontologie-Warn-Highlight für `ontology_mismatch` |
| **Microplanning** (→ [`konzept-microplanning.md`](konzept-microplanning.md)) | deterministischer Plan-Compiler + optionaler LLM-Polish | `neighbor_context_source` im Plan: `raw_neighbors` oder `cluster_summary` (ab TKT-306 bevorzugt `cluster_summary`) |

---

## 7. Abgrenzung zu Knowledge Graphs (RDF/OWL)

aiboard ist **kein vollständiger Knowledge Graph** im RDF-Sinne. Wesentliche Unterschiede:

| Aspekt | RDF/OWL | aiboard |
|--------|---------|---------|
| Formale Logik | Vollständig (DL-Reasoning) | Heuristisch (Score-basiert) |
| Inferenz | Automatisch (Reasoner) | Manuell / Scoring-gesteuert |
| Schema | OWL-Ontologie, strikt | `types.yaml` per Domainpack, pragmatisch |
| Abfragesprache | SPARQL | SQL + pgvector + Embedding-Retrieval |
| Zielpublikum | Experten mit Ontologie-Kenntnissen | Wissensarbeiter ohne formale KR-Ausbildung |

**Bewusste Entscheidung**: aiboard bleibt deliberately "soft" — Kanten haben Scores statt formaler Semantik, Inferenzregeln sind Heuristiken statt Axiome. Das reduziert die Einstiegshürde, verliert aber Vollständigkeit und Konsistenzgarantien.

---

## 8. Phasen und Ticket-Vorschläge

### Phase A — Edge-Typ-Vervollständigung (Sprint 3.8, ~S)
- Alle erwähnten Edge-Typen in `_EDGE_TYPE_BASE_SCORE` + `_EDGE_TYPE_INSTRUCTION` ergänzen
- `weight`-Feld aus `edges.weight` in Scoring einlesen
- **TKT-308**: Edge-Typ-Scores + Instruktionen für alle Typen

### Phase B — Ontologie-Validation + Basis-Transitivität (Sprint 3.9, ~M)
- `allowed_edges` optional in `types.yaml`
- `edge.validation_status` im Model + Canvas-Highlight
- **[vorgezogen aus Phase D]** 2-Hop-Transitivität für `depends_on` + `requires` in `_collect_neighbor_artifacts()`: A→B→C → C als transitiver Nachbar mit `score = weight_AB × weight_BC`. Kaum Zusatzaufwand da Traversal bereits existiert.
- `contradicts`: automatische Rückkante beim Anlegen
- **TKT-309**: Ontologie-Warn-Signal + `depends_on`/`requires`-Transitivität + `contradicts`-Symmetrie

### Phase C — Cluster Summaries (Sprint 4.0, ~L)
- `detect_neighborhood_cluster()` + `compress_cluster_to_summary()`
- `ArtifactChunkEmbedding` Typ `cluster_summary` mit `central_artifact_ids[]`
- Cluster-Threshold: min. 4 Artefakte, sonst Fallback auf rohe Neighbor-Inhalte
- Intelligente Invalidierung (nur bei signifikanten Änderungen, siehe §4.3)
- `retrieve_summary_tier()` auf Cluster-Summaries erweitern
- Prompt-Assembler: Cluster-Summary statt rohe Neighbor-Inhalte (8k → ~1.2k Zeichen)
- **TKT-306**: GraphRAG Cluster Summaries

### Phase D — Erweiterte Inferenzregeln (Phase 4, ~L, nach Phase C)
- Widerspruchspropagation: A `contradicts` B, B `supports` C → A in Spannung zu C
- Inkonsistenz-Flag: A `contradicts` B UND A `supports` B → `edge.flags = ["contradicts_supports_conflict"]`
- Konsenssignal: ≥3 Artefakte `support` dasselbe Ziel → `consensus_boost = true` in `metadata_json`
- **TKT-307**: Inkonsistenz-Flag + Konsenssignal

---

## 9. Entschiedene Fragen (v0.3)

1. **Symmetrie-Enforcement** → `contradicts` erzeugt beim Anlegen automatisch eine Rückkante (Default: ja). Option im Edge-Typ-Wechsler (TKT-158). Per Domainpack deaktivierbar via `symmetric: false` in `types.yaml`.
2. **Cluster-Granularität** → `artifact_clusters`-Objekt mit `cluster_id`, `center_artifact_id`, `member_artifact_ids[]`, `cluster_hash`. 2-Stage-Retrieval: Topology-first + Query-ranked (§4.2).
3. **Cluster bei kleinen Graphen** → Threshold: min. 4 Artefakte. Darunter: Fallback auf rohe Neighbor-Inhalte (bestehendes Verhalten).
4. **Edge-Typ-Erweiterung durch Nutzer** → Erst Phase 4. In v1 nur Domainpack-definierte Typen. Tenant-Admin definiert neue Typen mit `base_score`, `instruction`, `symmetric`, `transitive` in `types.yaml` — Scoring liest dann dynamisch.
5. **Konfidenz-Propagation** → `neighbor_confidence = artifact.confidence × edge.weight` (Multiplikator, nicht min()). Separiert von `neighbor_score` (Ranking). Bei mehreren Kanten: gewichteter Mittelwert. Kein Bayesianischer Overkill.
6. **`tradeoff_with`** → Phase A (§2.2) — direkt relevant für Entscheidungskontext beim Planen.
7. **Edge-Type Contract** → §2.4 ist kanonische Quelle für alle Scoring-, Rendering- und Validierungs-Eigenschaften. Domainpacks können Contract-Felder überschreiben.

## 10. Noch offene Fragen

1. **Freshness-TTL**: Braucht es zusätzlich zur change-triggered Invalidierung einen zeit-basierten TTL (z.B. 30 Tage) für inaktive Workspaces, in denen keine Artefakt-Änderungen auftreten?
2. **Call-Fusion mit Mikroplanung**: Wann wird `neighbor_context_source` im Execution-Plan standardmäßig von `raw_neighbors` auf `cluster_summary` umgestellt — erst nach TKT-306 oder schon vorher graduell?


### Quelle: `docs/konzept-knowledge-iftt.md`

# Konzept — Knowledge Rulebase (IFTT) für Personal Expert

Stand: 8. März 2026
Status: geplant — Sprint 4.5 vorbereitet
**Zugehörige TKTs:** TKT-366 (planned), TKT-367 (planned), TKT-368 (planned), TKT-369 (planned), TKT-370 (planned), TKT-371 (done: File-Chunk-Suche mit Snippets/Citation)
**Sprint-Lage:** SPRINT-4.5 (planned)

## 1. Zielbild

Der Personal Expert lernt aus Nutzerverhalten (Chat, Feedback, Korrekturen) und bildet daraus explizite, nachvollziehbare Regeln im IFTT-Format:

- `IF` Kontextbedingung erfüllt
- `THEN` bevorzugte Ausführung/Formatierung/Prüfung anwenden

Diese Regeln werden:
- zunächst auf Nutzer-Level wirksam,
- explizit sichtbar/editierbar gemacht,
- optional als Contribution für Tenant/Domain bereitgestellt.

Damit entsteht ein geschlossener Lernkreislauf:

`Nutzungssignal → Regelkandidat → Bestätigung → Runtime-Nutzung → Wirkungsmessung → (optional) Sharing`.

---

## 2. Hauptideen (Kurzfassung für das Hauptkonzept)

1. **IFTT-Regelbasis als explizites Wissen** statt nur impliziter Personalisierung.
2. **Dreistufige Reife** je Regel: `observed_candidate` → `user_confirmed` → `contributed`.
3. **Explizite Nutzerkontrolle**: kein Upstream-Sharing ohne aktive Bestätigung.
4. **Governance-first**: Compliance-/Mandatory-Regeln sind nicht übersteuerbar.
5. **Nachnutzung über Packages**: Nutzerwissen wird granular paketiert und reviewt.
6. **Messbare Wirksamkeit**: jede Regel hat Erfolgssignale und kann deaktiviert/rollbackt werden.

---

## 3. Problemstellung und Nutzen

### Problem
- Personalisierung bleibt häufig intransparenter Laufzeit-Effekt.
- Wiederkehrende Korrekturen werden nicht systematisch als wiederverwendbare Regel nutzbar.
- Organisationales Lernen hängt zu stark von manueller Domainpack-Pflege ab.

### Nutzen
- Konsistente Ergebnisse im Arbeitsstil des Nutzers.
- Niedrigerer Korrekturaufwand bei Wiederholaufgaben.
- Strukturierter Transfer von Praxiswissen in Tenant-/Domain-Level.

---

## 4. Regelmodell (IFTT DSL v1)

## 4.1 Schema

```yaml
id: kr_01HV...
scope: user            # user | tenant | domain
state: observed_candidate # observed_candidate | user_confirmed | contributed | retired
priority: 50
source:
  origin: behavior     # behavior | explicit_training
  signals:
    - type: feedback_apply
      ref_id: 12345
      weight: 0.8
  evidence_count: 23
  confidence: 0.84

if:
  artifact_type: executive_summary
  intent_class: revise_artifact
  section_title_equals: Risiken
  user_profile_mode: conservative
  min_occurrences_30d: 8

then:
  action: rename_section
  params:
    from: Risiken
    to: Risiken & Annahmen

constraints:
  cannot_override:
    - compliance_mandatory
    - policy_locked

metrics:
  trigger_count: 0
  applied_count: 0
  accepted_count: 0
  rollback_count: 0
  last_triggered_at: null

created_at: 2026-03-08T10:00:00Z
updated_at: 2026-03-08T10:00:00Z
```

## 4.2 Zustandsautomat

- `observed_candidate`: automatisch erkannt, nicht aktiv in kritischer Runtime.
- `user_confirmed`: aktiv für Nutzer-Level-Runtime.
- `contributed`: als Package angeboten (Review ausstehend/akzeptiert/abgelehnt).
- `retired`: deaktiviert (Drift, Fehlwirkung, Nutzerentscheid).

---

## 5. Signalquellen

- Chat-Verläufe (Intent, Zielartefakt, nachträgliche Editmuster)
- Feedback-Objekte (`open`, `applied`, `dismissed`)
- Artefakt-Diffs vor/nach Anwendung
- Quality-Checker-Fails + Override-Verhalten
- Ask-Me-Antwortmuster (optional Phase 2)

Nicht als Primärsignal in v1:
- externe Connector-Daten
- globales Ranking über mehrere Tenants ohne Freigabe

---

## 6. Ableitungslogik

## 6.1 Kandidatenerkennung

Kandidat wird erzeugt, wenn alle Bedingungen erfüllt sind:
- Mindesthäufigkeit innerhalb Zeitfenster (z. B. `>= 5` in 30 Tagen)
- Konsistenzschwelle (z. B. `>= 70%` gleiche Korrekturintention)
- Mindest-Confidence aus Signalgewichtung

## 6.2 Deduplikation/Clustering

- semantische Normalisierung gleicher Regeln
- zusammenführen nach `(if.signature, then.signature, scope)`
- Erhöhung `evidence_count`, Aktualisierung `confidence`

## 6.3 Promotion zu `user_confirmed`

- explizite Bestätigung im UI (`Settings > Personal Expert > Regeln`)
- optional Batch-Bestätigung für ähnliche Kandidaten

---

## 7. Runtime-Anwendung

Regelanwendung erfolgt nach Prioritätskette:

1. Hard Constraints / Compliance (nicht übersteuerbar)
2. Policy Locks (tenant/domain)
3. user-confirmed IFTT-Regeln
4. Tenant-Overlay-Regeln
5. Domain-Defaults

Konfliktlösung:
- höchste Priorität gewinnt,
- bei Gleichstand: spezifischere `if`-Bedingung gewinnt,
- finaler Tie-Breaker: `updated_at` (neuere Regel).

Fallback:
- bei Regelkonflikt mit Mandatory Constraint wird Regel nicht angewendet und als `blocked_by_policy` protokolliert.

---

## 8. Contribution & Sharing

### 8.1 Package-Bildung

Personal Expert schlägt aus bestätigten Regeln ein Package vor:
- Name, Zweck, betroffene Artefakttypen,
- enthaltene Regeln + Evidenz,
- erwartete Wirkung.

### 8.2 Review-Flow

- Nutzer bietet Package explizit an.
- Tenant-/Domain-Owner akzeptiert oder lehnt ab.
- Akzeptierte Regeln werden als Tenant-/Domain-Wissen geführt.

### 8.3 Nachnutzung

- Tenant: sofort nutzbar im Scope.
- Domain: als kuratierter Standard in zukünftigen Packs nutzbar.

---

## 9. APIs (v1 Vorschlag)

- `GET /users/{id}/knowledge-rules`
  - Filter: `state`, `artifact_type`, `confidence_min`
- `POST /users/{id}/knowledge-rules/{rule_id}/confirm`
- `POST /users/{id}/knowledge-rules/{rule_id}/retire`
- `POST /users/{id}/knowledge-rules/packages`
  - erzeugt Contribution-Package aus Regelmenge
- `GET /tenants/{id}/knowledge-rule-packages`
- `POST /tenants/{id}/knowledge-rule-packages/{package_id}/review`

---

## 10. Datenmodell (v1 Vorschlag)

Neue Tabellen:
- `knowledge_rules`
- `knowledge_rule_events`
- `knowledge_rule_packages`
- `knowledge_rule_package_items`
- `knowledge_rule_reviews`

Bestehende Entitäten bleiben primäre Signalquelle:
- `chat_messages`
- `knowledge_items`
- `trace_events`

---

## 11. Guardrails

- Kein automatisches Upstream-Sharing ohne Nutzerfreigabe.
- PII-/Secret-Filter für Regel-Evidenzen.
- Regel gilt nur im erlaubten Scope (Tenant-Isolation strikt).
- Kill-Switch auf Regel- und Feature-Ebene.
- Drift-Monitoring: hohe Rollback-Rate führt zu automatischer Re-Review.

---

## 12. Metriken

Produktmetriken:
- `% Runs mit aktiver user-confirmed Regel`
- `Korrekturaufwand vor/nach Regelaktivierung`
- `Regelakzeptanzrate im Review`
- `Regel-Rollback-Rate`

Betriebsmetriken:
- `blocked_by_policy`-Rate
- `candidate_precision` (nachträglich als gut bestätigte Kandidaten)
- Latenzbeitrag durch Regelprüfung

---

## 13. Umsetzungsphasen

### Phase A (MVP, 1 Sprint)
- Kandidatenerkennung aus Feedback/Chat-Diffs
- Listing + Confirm/Retire auf Nutzer-Level
- Runtime-Anwendung im Personal Expert (nur user scope)

### Phase B (1 Sprint)
- Package-Bildung + Review-Flow tenant-level
- einfache Wirksamkeitsmetriken + Dashboard v1

### Phase C (1 Sprint)
- Domain-level Contribution
- erweiterte Guardrails/Drift-Automation

---

## 14. Risiken und Gegenmaßnahmen

- **False Positives in Kandidaten** → höhere Mindestschwellen + Confirm-Pflicht
- **Überfitting auf Einzelnutzer** → Scope-gebundene Anwendung, keine implizite Globalisierung
- **Metrik-Gaming** → Erfolgsmessung nicht nur Volumen-, sondern Qualitätsbasiert
- **Regelwildwuchs** → TTL/Retirement-Policy + Prioritätsgrenzen

---

## 15. Entscheidungsbedarf

1. Soll `user_confirmed` direkt aktiv sein oder optional mit Dry-Run starten?
2. Welche Mindestschwellen gelten initial (`occurrences`, `confidence`)?
3. Soll Tenant-Review mit Begründungspflicht starten (ja/nein)?
4. Welche Regelaktionen sind in v1 erlaubt (z. B. nur Format-/Section-Regeln)?

---

## 16. Fazit

Ja, IFTT-Regeln aus Nutzerverhalten sind konzeptionell konsistent mit dem aktuellen Zielbild. 
Der entscheidende Erfolgsfaktor ist die Kombination aus expliziter Nutzerkontrolle, harter Governance-Priorisierung und messbarer Wirksamkeit statt reinem Auto-Lernen.
---

## 4. Strukturmodell, Authoring & Generierung

Dieser Block bündelt die vollständige Domainpack-Logik, das Authoring-Modell, das Formatmodell und die sichtbare Ausführungsplanung des Experten.

### Quelle: `docs/konzept-domainpacks.md`

# AI Workbench — Konzept Domainpacks (Implementierung & Authoring)

> Ausgelagert aus `docs/konzept.md` §12.
>
> Ziel: Konkrete, implementierbare Details zur Pack-Struktur, Governance, Overlays,
> Typauflösung (Late Binding) und Testbarkeit, ohne das Hauptkonzept zu überladen.

**Stand:** 14. März 2026  
**Status:** Grundlage done — Domainpacks v2 Redesign geplant  
**Zugehörige TKTs:** TKT-065 (done: Browse UI), TKT-066 (done: Stack-Auswahl), TKT-067 (done: Overlay Editing), TKT-068 (done: types.yaml Schema), TKT-313 (done: Runtime-Subset für Mikroplanung), TKT-392–395 (done: Guided Creation), TKT-414–428 (planned: Domainpack Designer), TKT-448–457 (planned: Domainpacks v2)

## 0) Statusupdate Domainpacks v2 (Stand 14. März 2026)

Die bisherige Domainpack-Implementierung hat eine belastbare Runtime-Basis geschaffen, zeigt aber im Authoring und in der Datenkonsistenz klare Grenzen:

- Die Runtime ist in mehreren Bereichen weiter als die tatsächlich gepflegten Pack-Daten.
- Artefakttyp-Wissen ist über mehrere Dateien verteilt und dadurch editorisch schwer beherrschbar.
- `beziehungsregeln` und `llm_guidance` sind im Bestand tragfähig, viele andere fachlich geplante Felder sind nur punktuell oder gar nicht genutzt.
- Der aktuelle Artefakttyp-Editor bildet nicht die wirklich entscheidenden Felder des Arbeitsmodells first-class ab.

Daraus folgt für Domainpacks v2:

- Es gibt ein kanonisches Single-File-Authoring-Format.
- Multi-File-Strukturen sind nur noch interne Runtime-Sichten oder Legacy-/Archivformat, nicht mehr das Autorenmodell.
- Artefakttypen werden als kompakter fachlicher Vertrag beschrieben, nicht mehr als lose Sammlung technischer Einzelfelder.
- Kontext für Erzeugung und Review besteht künftig aus zwei Kanälen: lokalem Graph-Kontext und typbasiertem globalem Kontext.

### 0.1 Zielportfolio aktiver Packs

Die aktive Domainpack-Landschaft wird auf fünf Packs konsolidiert:

- `core`
- `innovation`
- `hr`
- `autoren`
- `legal`

Regeln:

- `core` enthält mindestens drei verschiedene Leitartefakte plus normale Unterartefakte.
- `innovation` wird auf weniger, stärkere Leitartefakte verdichtet, z. B. `geschaeftsidee`, `marktanalyse`.
- `hr` wird neu erstellt.
- `autoren` wird neu erstellt; offen ist bewusst, ob dies am Ende ein Pack oder drei eng gekoppelte Packs sind.
- `legal` wird vollständig neu auf den deutschen Rechtsanwalts-Use-Case zugeschnitten.
- Alle übrigen bisherigen Packs werden archiviert, nicht stillschweigend gelöscht.

### 0.2 Harte Designziele für v2

Domainpacks v2 müssen mindestens folgende Produktziele tragen:

- Import/Export und Reseed funktionieren mit v2-Packs weiter.
- Bestehende Domainpack-abhängige Funktionen werden gleichwertig oder besser unterstützt.
- AskMe arbeitet artefakttyp- und graphspezifisch.
- Review- und Erzeugungskontext nutzen neben Hop-Kontext auch typbasierte globale Kontextartefakte.
- Beim Start eines Graphen aus einem Leitartefakt werden obligatorische Artefakte rekursiv bis Hop-Count drei vorgeschlagen.
- Bulk-Import nutzt die Struktur des aktiven Packs und erzeugt Relationen auch für neu angelegte Artefakte.
- Super-Admins erhalten einen kompakten Artefakttyp-Editor aus den Erzeugungs-Cards heraus.

### 0.3 Kompatibilitätsregel

Jede v2-Entscheidung muss gegen diese Frage geprüft werden:

Welche bestehende Produktfunktion liest oder erwartet welche Domainpack-Semantik, und wie wird nachgewiesen, dass diese Funktion im v2-Modell mindestens gleichwertig weiterläuft?

Diese Kompatibilitätsmatrix ist kein optionaler Anhang, sondern Teil des Zielmodells.

## 0A) Zielmodell Domainpacks v2

### 0A.1 Autorenmodell und Runtime-Modell

**Festlegung für v2:**

- Es gibt genau ein kanonisches Autorenmodell pro Pack: eine Single-File-Repräsentation.
- Optionale interne Ableitungen oder Kompilate für Performance, Caching oder spezialisierte Runtime-Nutzung sind erlaubt, aber nicht Teil des redaktionellen Autorenmodells.
- Legacy-Multi-File-Packs bleiben nur für Migration, Archiv und Rückfallpfade relevant.

Damit trennt das System künftig klar zwischen:

- **Authoring Truth**: ein kompaktes, fachlich lesbares Pack-Dokument
- **Runtime Derivates**: intern erzeugte Sichten für Loader, Validierung, Graph-View, Import/Export oder Bootstrap

### 0A.2 Kanonische Pack-Struktur v2

Ein Domainpack v2 besteht logisch aus diesen Blöcken:

- Pack-Metadaten
- Terminologie und Sprachregeln
- Artefakttypen
- Experten und Artefakttyp-Rollen
- Guided-Creation- und Bootstrap-Regeln
- Format-, Policy- und Validierungsregeln
- Migrations- und Archivierungsmetadaten

Ein minimales Zielschema kann beispielsweise so aussehen:

```yaml
slug: innovation
label: Innovation
version: 2.0.0
status: active
default_locale: de

terminology:
  ui_overrides:
    artifact: Artefakt

artifact_types:
  - slug: geschaeftsidee
    label: Geschäftsidee
    purpose: Kernidee eines Vorhabens strukturieren
    when_to_use: Wenn aus einem Problemraum ein belastbarer Lösungsansatz entwickelt werden soll
    description: Verdichtetes Leitartefakt für Nutzenversprechen, Zielgruppe und Lösungslogik
    is_lead_artifact: true
    creation_blueprint:
      required_companions: [marktanalyse, zielgruppe]
    context_sources_local:
      - relation: derives_from
        artifact_types: [problem, hypothesis]
    context_sources_global:
      - artifact_types: [overall_rules, style_guide]
        selection: top_1
    quality_contract:
      checklist: [Problem klar, Zielgruppe konkret, Differenzierung benannt]
    askme_contract:
      focus_questions: [Welches Problem löst die Idee?, Für wen ist sie relevant?]
    expert_contract:
      roles:
        review: [market_reviewer]
        creation: [venture_advisor]

experts:
  definitions: []
  artifact_roles: []

guided_creation:
  lead_artifact_types: [geschaeftsidee]

policies:
  formats: {}

migration:
  legacy_slugs: [innovation-venture-hybrid-v1]
```

### 0A.3 Artefakttyp als fachlicher Vertrag

Der Kern des Redesigns ist nicht die Single-File-Form allein, sondern der neue Artefakttyp-Vertrag. Ein Artefakttyp soll künftig mindestens diese Fragen klar beantworten:

- Wozu dient dieser Typ?
- Wann wird er genutzt?
- Was muss inhaltlich hinein?
- Welche anderen Artefakte braucht oder erzeugt er?
- Welche Kontexte sind lokal und welche global relevant?
- Wie soll die KI damit arbeiten?
- Wer kann ihn reviewen oder erstellen?

Empfohlene Pflichtfelder pro Artefakttyp:

- Identität: `slug`, `label`
- Zweck: `purpose`, `when_to_use`, `description`
- Darstellung: `icon`, `class`
- Struktur: `creation_blueprint`, `required_companions`, `decomposition_rules`
- Kontext: `context_schema`, `context_sources_local`, `context_sources_global`, `context_scope`, `context_priority`
- Qualität: `quality_contract`
- KI: `askme_contract`, `llm_contract`
- Experten: `expert_contract`
- Runtime: `artifact_format`, `artifact_mode`, `generation_trigger`, `is_lead_artifact`

Optionale Felder:

- `inheritance_rules`
- `detail_fields`
- `template_refs`
- `policy_refs`
- `language_overrides`

### 0A.4 Kontextmodell v2

Der bisherige Hop-basierte Kontext bleibt erhalten, ist aber nicht mehr der einzige Kontextkanal.

Domainpacks v2 unterscheiden drei Kontextmodi:

- `local`: Kontext aus dem lokalen Graph-Umfeld über Relationen und Hop-Grenzen
- `global_type_context`: graphweite Auswahl passender Artefakte eines deklarierten Typs
- `selective_type_context`: graphweite Auswahl mit zusätzlichen Filtern, Prioritäten oder manueller Selektion

Wichtige Regeln:

- Typbasierte globale Kontexte sind deklarativ im Artefakttyp beschrieben, nicht als implizite Suchheuristik versteckt.
- Lokaler und globaler Kontext müssen priorisierbar sein.
- Kontexte müssen gegen Überladung begrenzt werden, z. B. über `max_items`, `selection`, `priority`.
- Konflikte zwischen lokalen und globalen Kontexten müssen als Produktfall behandelt werden, nicht als stiller Merge.

Typische globale Kontextartefakte sind etwa:

- `overall_rules`
- `style_guide`
- `legal_basis`
- `hr_policy`
- `publication_rules`

### 0A.5 Guided Creation und Bootstrap v2

Leitartefakte bleiben der primäre Einstieg in neue Graphen, aber ihr Verhalten wird strenger und expliziter modelliert.

Ein Leitartefakt kann definieren:

- welche obligatorischen Begleitartefakte sofort vorgeschlagen werden,
- welche Folgeartefakte rekursiv bis Hop-Count drei relevant sind,
- welche Relationen beim Bootstrap angelegt werden,
- welche Artefakte nur vorgeschlagen und welche standardmäßig vorausgewählt sind.

`guided_creation` und `creation_blueprint` dürfen dabei nicht konkurrierende Sonderwelten bilden. `guided_creation` ist die UI-nahe Sicht auf dieselbe fachliche Bootstrap-Semantik, die im Artefakttyp-Vertrag beschrieben wird.

### 0A.6 AskMe- und KI-Vertrag v2

AskMe und generative Flows sollen nicht mehr hauptsächlich auf freien Langtextfeldern beruhen. Stattdessen wird pro Artefakttyp ein schlanker KI-Vertrag empfohlen:

- `askme_contract.focus_questions`
- `askme_contract.checklist`
- `askme_contract.common_mistakes`
- `askme_contract.required_context`
- `askme_contract.question_style`
- `llm_contract.output_expectation`
- `llm_contract.prompt_hints`
- `llm_contract.disallowed_shortcuts`

Damit werden drei aktuelle Probleme adressiert:

- zu generische Fragen,
- fehlende Typspezifik,
- inkonsistente Nutzung von `llm_guidance`, `quality_criteria` und `user_guidance`.

### 0A.7 Expertenvertrag v2

Die bestehende Expert-Definition bleibt erhalten, wird aber pro Artefakttyp fachlich gerahmt.

Ein Artefakttyp kann künftig deklarieren:

- welche Expertenrollen für Erstellung erlaubt sind,
- welche Expertenrollen für Review erlaubt sind,
- ob Experten nur vorschlagen, reviewen oder aktiv im Flow mitwirken dürfen,
- welche Rollen Default sind.

Damit wird aus `experts.yaml` kein bloßes technisches Registry-File, sondern Teil des Artefakttyp-Arbeitsmodells.

### 0A.8 Migration, Archivierung und Rückfallpfad

Der Umstieg auf v2 folgt diesen Regeln:

- Alte Packs werden archiviert, nicht still gelöscht.
- Jedes v2-Pack darf `legacy_slugs` oder vergleichbare Migrationshinweise tragen.
- Import/Export und Reseed müssen v2 als führendes Format behandeln.
- Legacy-Multi-File-Strukturen dürfen nur über einen expliziten Migrationspfad weiter genutzt werden.
- Rollback bedeutet Rückkehr auf archivierte Legacy-Packs oder einen stabilen v2-Vorgänger, nicht parallelen Dauerbetrieb zweier Autorenmodelle.

### 0A.9 Abnahmekriterien für v2

Ein Domainpack-v2-Schnitt ist erst belastbar, wenn mindestens diese Nachweise vorliegen:

- Domainpack-Detail funktioniert für alle aktiven Zielpacks.
- Guided Creation und Graph-Create-Picker funktionieren für alle aktiven Zielpacks.
- AskMe erzeugt typspezifische Fragen und nutzt Typed Context.
- Import/Export und Reseed funktionieren mit dem v2-Modell.
- Bulk-Import kann Pack-Struktur und Relationen aus dem v2-Modell verwenden.
- Der kompakte Artefakttyp-Editor bearbeitet denselben Vertrag wie Runtime und Export/Import.

## 0B) Kompatibilitätsmatrix Domainpacks v2

Die folgende Matrix ist die operative Brücke zwischen Bestandssystem und v2-Zielmodell. Sie definiert, welche Produktfunktion heute von welcher Pack-Semantik abhängt und welche v2-Felder oder Ableitungen diese Semantik künftig liefern müssen.

| Produktfunktion | Heutige Runtime / Datengrundlage | Erforderliche v2-Semantik | Nachweis für Gleichwertigkeit oder Verbesserung |
|---|---|---|---|
| Domainpack-Liste und Detailansicht | `domainpacks.py`, `types.yaml`, `terminology.json`, `experts.yaml` | `pack`-Metadaten, `terminology`, `artifact_types[*].{slug,label,description,icon,class}`, abgeleitete Expert- und Qualitätskennzahlen | `GET /domainpacks`, `GET /domainpacks/{slug}` liefern dieselben Kernfelder; UI zeigt alle fünf Zielpacks korrekt |
| Domainpack-Graph-View | `beziehungsregeln`, `komposition`, gekürzte `llm_guidance` | `artifact_types[*].relations`, `creation_blueprint`, optional abgeleitete Graph-Kanten | Typgraph und verbundene Typen bleiben lesbar; keine Reduktion gegenüber heutiger Beziehungssicht |
| Terminologie | `terminology.json` | `terminology`, optional `language_overrides` pro Typ | `GET /domainpacks/{slug}/terminology` liefert Pack-Terminologie; Typ-spezifische Overrides sind ableitbar |
| Guided Creation | `guided_creation`, `starter_graph.<profile>.json`, `is_lead_artifact` | `guided_creation`, `artifact_types[*].is_lead_artifact`, `creation_blueprint`, `required_companions` | Graph-Create-Picker zeigt Leitartefakte und optionale Folgeartefakte ohne Informationsverlust |
| Graph-Bootstrap | `starter_graph`, heuristische Child-Suggestions | `creation_blueprint`, `required_companions`, `decomposition_rules`, `guided_creation` | Beim Start aus Leitartefakt werden Pflichtartefakte rekursiv bis Hop-Count drei vorgeschlagen |
| AskMe | `quality_criteria`, `user_guidance.checklist`, `llm_guidance`, `source_required` | `askme_contract`, `quality_contract`, `context_sources_local`, `context_sources_global`, `llm_contract` | AskMe erzeugt typspezifische, nicht-generische Fragen und nutzt Typed Context zusätzlich zum Hop-Kontext |
| Detailfelder / Artefaktkontext | `detail_fields`, Default-Fallbacks | `context_schema`, optionale `detail_fields` | `get_artifact_detail_fields()` bleibt möglich; v2 kann explizite Kontextfelder und Defaults liefern |
| Expertenauflösung | `experts.yaml`, `artifact_roles` | `experts.definitions`, `experts.artifact_roles`, `artifact_types[*].expert_contract` | Review-/Creation-Experten werden pro Typ weiterhin aufgelöst; neue Rollensteuerung ist möglich |
| Format-/Modus-/Trigger-Logik | `artifact_format`, `artifact_mode`, `generation_trigger`, `format_policy.yaml` | `artifact_types[*].artifact_format`, `artifact_mode`, `generation_trigger`, `policies.formats` | `resolve_artifact_format()`, Editierbarkeit und On-Create-Trigger funktionieren wie bisher |
| Templates / Promptstruktur | `artifact_templates.json`, implizite Hinweise in `llm_guidance` | `template_refs`, `llm_contract`, optionale `policies.templates` | Typgebundene Templates sind explizit referenzierbar statt nur implizit im Freitext |
| Domainpack-Import/Export | dateibasierte Export-/Import-Services | Single-File-Authoring plus interne Ableitungen und `migration.legacy_slugs` | Export liefert v2 als führendes Format; Import akzeptiert v2 und behandelt Legacy nur über Migrationspfad |
| Reseed / Aktivierung / Archivierung | filesystem-basierte Packs, aktive Packs implizit im Verzeichnis | `status`, `migration`, Archiv-Konvention | Aktive Zielpalette ist sauber trennbar; alte Packs bleiben archiviert und reseedbar |
| Kompakter Artefakttyp-Editor | fragmentierte Felder in `types.yaml`, `user_guidance`, `guided_creation` | einheitlicher Artefakttyp-Block mit Pflicht- und Optionalfeldern | Editor bearbeitet denselben Vertrag wie Loader, Export/Import und Runtime |
| Bulk-Import | Packstruktur nur indirekt über bestehende Typ-/Relationsdaten | `creation_blueprint`, `relations`, `required_companions`, `context_schema` | Neu angelegte Artefakte können mit ihren Relationen aus dem aktiven Pack-Modell angelegt werden |

### 0B.1 Mindest-Pflichtfelder für TKT-449

Für den Start der Runtime-Implementierung wird der v2-Vertrag auf folgende harten Pflichtfelder reduziert. Alles andere darf in TKT-449 optional oder als spätere Erweiterung behandelt werden.

Pflicht auf Pack-Ebene:

- `slug`
- `label`
- `version`
- `status`
- `default_locale`
- `artifact_types`

Pflicht auf Artefakttyp-Ebene:

- `slug`
- `label`
- `purpose`
- `when_to_use`
- `description`
- `relations` oder gleichwertig ableitbare Beziehungssicht
- `askme_contract`
- `quality_contract`
- `artifact_format`
- `artifact_mode`
- `generation_trigger`
- `is_lead_artifact`

Pflicht für Packs mit Guided Creation:

- `guided_creation.lead_artifact_types`
- `creation_blueprint.required_companions` oder eine gleichwertige Bootstrap-Semantik

Pflicht für Packs mit Expertenbindung:

- `experts.definitions`
- `experts.artifact_roles` oder gleichwertig `expert_contract`

Kann-Felder für späteren Ausbau:

- `inheritance_rules`
- `template_refs`
- `language_overrides`
- ausgefeilte Policy- und Validierungsprofile
- tiefere selektive Kontextfilter

## 0C) Erste Referenzskizze: Corepack v2

Die folgende Skizze ist keine finale Fachausarbeitung des Corepacks, aber ein Praktikabilitätscheck für den v2-Vertrag. Sie soll zeigen, dass das Modell mindestens drei unterschiedliche Leitartefakte mit Unterartefakten, Kontextquellen und Bootstrap-Regeln sauber tragen kann.

### 0C.1 Zielidee

`core` ist das allgemeine Einstiegs- und Arbeits-Pack für strategische, analytische und operative Wissensarbeit. Es soll bewusst weniger, aber stärkere Typen enthalten als das heutige breite Bestands-Pack.

Vorgesehene Leitartefakte:

- `konzept`
- `roadmap`
- `policy`

Typische Unterartefakte:

- `zielbild`
- `anforderung`
- `analyse`
- `massnahme`
- `entscheidung`
- `risiko`
- `offene_frage`
- `review_vermerk`

Typische globale Kontextartefakte:

- `overall_rules`
- `style_guide`
- `glossar`

### 0C.2 Beispielskizze in v2-Form

```yaml
slug: core
label: Core
version: 2.0.0
status: active
default_locale: de

terminology:
  ui_overrides:
    artifact: Artefakt
    graph: Board

artifact_types:
  - slug: konzept
    label: Konzept
    purpose: Ein Vorhaben, Problem oder Lösungsbild fachlich strukturieren
    when_to_use: Wenn ein Themenfeld erstmals geordnet, beschrieben und abgegrenzt werden soll
    description: Leitartefakt für Zielbild, Umfang, offene Fragen und Entscheidungen
    icon: file-text
    class: lead
    is_lead_artifact: true
    relations:
      requires: [zielbild, analyse, offene_frage]
      supports: [entscheidung, roadmap]
    creation_blueprint:
      required_companions: [zielbild, analyse]
      optional_companions: [offene_frage, review_vermerk]
    context_sources_local:
      - relation: related_to
        artifact_types: [anforderung, analyse, entscheidung]
        hop_count: 2
    context_sources_global:
      - artifact_types: [overall_rules, style_guide, glossar]
        selection: top_1
    quality_contract:
      checklist:
        - Ziel und Abgrenzung sind klar
        - zentrale Annahmen sind benannt
        - offene Fragen sind sichtbar
    askme_contract:
      focus_questions:
        - Was ist das Ziel dieses Konzepts?
        - Welche Annahmen oder offenen Fragen fehlen noch?
      question_style: konkret
    llm_contract:
      output_expectation: strukturierter Fachtext mit klaren Abschnitten
    expert_contract:
      roles:
        review: [general_reviewer]
    artifact_format: text
    artifact_mode: manual
    generation_trigger: on_create

  - slug: roadmap
    label: Roadmap
    purpose: Ziele, Schritte und zeitliche oder logische Abfolge eines Vorhabens abbilden
    when_to_use: Wenn aus Konzept, Analyse oder Entscheidung ein umsetzbarer Plan entstehen soll
    description: Leitartefakt für Meilensteine, Maßnahmen und Risiken
    icon: map
    class: lead
    is_lead_artifact: true
    relations:
      requires: [massnahme, risiko]
      supports: [entscheidung]
    creation_blueprint:
      required_companions: [massnahme, risiko]
    context_sources_local:
      - relation: derived_from
        artifact_types: [konzept, entscheidung, analyse]
        hop_count: 2
    context_sources_global:
      - artifact_types: [overall_rules]
        selection: top_1
    quality_contract:
      checklist:
        - Meilensteine oder Etappen sind nachvollziehbar
        - Risiken und Abhängigkeiten sind benannt
    askme_contract:
      focus_questions:
        - Welche nächsten Schritte sind obligatorisch?
        - Welche Risiken oder Abhängigkeiten fehlen noch?
    artifact_format: text
    artifact_mode: manual
    generation_trigger: on_create

  - slug: policy
    label: Policy
    purpose: Regeln, Leitplanken und verbindliche Entscheidungen festhalten
    when_to_use: Wenn Arbeitsregeln oder Governance-Vorgaben definiert oder dokumentiert werden müssen
    description: Leitartefakt für Regelwerke und deren Review
    icon: scale
    class: lead
    is_lead_artifact: true
    relations:
      requires: [entscheidung, review_vermerk]
      supports: [overall_rules]
    creation_blueprint:
      required_companions: [entscheidung, review_vermerk]
    context_sources_local:
      - relation: supported_by
        artifact_types: [analyse, entscheidung]
        hop_count: 2
    context_sources_global:
      - artifact_types: [overall_rules, glossar]
        selection: top_2
    quality_contract:
      checklist:
        - Regelungsbereich und Geltung sind klar
        - Ausnahmen oder Unklarheiten sind benannt
    askme_contract:
      focus_questions:
        - Für wen gilt diese Policy?
        - Welche Ausnahmen oder Prüfvermerke fehlen noch?
    expert_contract:
      roles:
        review: [policy_reviewer]
    artifact_format: text
    artifact_mode: manual
    generation_trigger: on_create

  - slug: analyse
    label: Analyse
    purpose: Sachverhalte, Ursachen oder Optionen strukturiert untersuchen
    when_to_use: Wenn ein Leit- oder Folgeartefakt Begründung und Einordnung braucht
    description: Unterstützendes Artefakt für Erkenntnisse und Bewertungen
    class: support
    is_lead_artifact: false
    relations:
      supports: [konzept, roadmap, policy, entscheidung]
    quality_contract:
      checklist:
        - Beobachtung und Bewertung sind unterscheidbar
    askme_contract:
      focus_questions:
        - Welche Erkenntnisse fehlen noch?
    artifact_format: text
    artifact_mode: manual
    generation_trigger: manual

  - slug: entscheidung
    label: Entscheidung
    purpose: eine gewählte Option oder Festlegung nachvollziehbar dokumentieren
    when_to_use: Wenn Alternativen bewertet und eine Festlegung getroffen wird
    description: Entscheidungsartefakt mit Begründung und Konsequenzen
    class: support
    is_lead_artifact: false
    relations:
      supports: [roadmap, policy]
      derived_from: [konzept, analyse]
    quality_contract:
      checklist:
        - Entscheidung und Begründung sind explizit
    askme_contract:
      focus_questions:
        - Welche Gründe oder Konsequenzen fehlen noch?
    artifact_format: text
    artifact_mode: manual
    generation_trigger: manual

  - slug: overall_rules
    label: Übergreifende Regeln
    purpose: graphweite Leitplanken für Sprache, Qualität oder Vorgehen bündeln
    when_to_use: Wenn mehrere Artefakte denselben verbindlichen Regelrahmen teilen
    description: Globales Kontextartefakt für Typed Context
    class: context
    is_lead_artifact: false
    relations:
      supports: [konzept, roadmap, policy]
    quality_contract:
      checklist:
        - Regeln sind eindeutig formuliert
    askme_contract:
      focus_questions:
        - Welche Regel fehlt oder ist unklar?
    artifact_format: text
    artifact_mode: manual
    generation_trigger: manual

experts:
  definitions:
    - slug: general_reviewer
      label: General Reviewer
    - slug: policy_reviewer
      label: Policy Reviewer
  artifact_roles:
    - artifact_type: policy
      review: [policy_reviewer]
    - artifact_type: konzept
      review: [general_reviewer]

guided_creation:
  lead_artifact_types: [konzept, roadmap, policy]

policies:
  formats:
    default_artifact_format: text

migration:
  legacy_slugs: [core-50-v1]
```

### 0C.3 Warum diese Referenzskizze wichtig ist

Die Skizze zeigt drei Dinge:

- Das v2-Modell trägt mehrere unterschiedliche Leitartefakte innerhalb eines Packs.
- Typed Context ist nicht nur abstrakt beschrieben, sondern als reales Muster mit `overall_rules` und anderen Kontexttypen modellierbar.
- Der kompakte Artefakttyp-Vertrag bleibt trotz zusätzlicher Funktionen editorisch handhabbar.

Damit gilt der v2-Vertrag als ausreichend konkret für den Beginn von TKT-449, sofern keine zusätzlichen Pflichtfelder mehr nachgeschoben werden.

- Domainpack-Detail funktioniert für alle aktiven Zielpacks.
- Guided Creation und Graph-Create-Picker funktionieren für alle aktiven Zielpacks.
- AskMe erzeugt typspezifische Fragen und nutzt Typed Context.
- Import/Export und Reseed funktionieren mit dem v2-Modell.
- Bulk-Import kann Pack-Struktur und Relationen aus dem v2-Modell verwenden.
- Der kompakte Artefakttyp-Editor bearbeitet denselben Vertrag wie Runtime und Export/Import.

---

## 1) Domainpacks – Detailkonzept aus Sicht des Systemimplementierers

### 1.1 Zweck & Rolle im System

Ein **Domainpack** ist ein konfigurierbares Wissens- und Steuerpaket, das zur Laufzeit bestimmt:

- Welche **Artefakttypen** existieren (Schema/Dimensionen, Darstellung, Prompt-Repräsentation)
- Wie **Typauswahl** funktioniert (Intent → Kandidaten → Rückfragen → Confidence → Bindung)
- Wie **Graph/Ontologie** aussieht (Node/Edge-Typen, erlaubte Beziehungen, Kardinalitäten)
- Welche **Qualitätsanforderungen** gelten (Checks, Pflichtsektionen, Evidence-Regeln, Policy-Gates)
- Welche **Pfade/Heuristiken** typisch sind (Readiness-Modelle, Path Patterns)
- Welche **Experts** in der Domäne „fähig“ sind (Matching-Rules, Kosten-/Qualitätsprofile, Tool-Policies)
- Welche **Knowledge-Policies** gelten (Quellen, Whitelists, Redaction, Prioritäten)

Domainpacks sind pro `variant` konfigurierbar und unterstützen **Overlay/Vererbung**, damit Enterprise-Kunden Packs anpassen können, ohne das Basis-Pack zu forken.

---

### 1.2 Domainpack-Lifecycle (Runtime & Governance)

**Pack-Zustände (deployable):**
- `draft`: sichtbar nur für Admin/Pack-Owner; nicht runtime-aktiv
- `staged`: aktivierbar per Feature-Flag/Variant; geeignet für Pilot
- `active`: produktiv in Variants
- `deprecated`: weiterhin lauffähig, aber nicht für neue Variants wählbar
- `retired`: nicht mehr aktivierbar; Runtime nur über Migration / Fallback

**Versionierung:** SemVer (`major.minor.patch`) wird empfohlen.
- `major`: Breaking Changes an Schemas/Ontologie/DSL oder Type-Resolution-Regeln
- `minor`: neue Artefakttypen, neue Checks, zusätzliche Regeln
- `patch`: Bugfixes, Text-/Prompt-Optimierungen, Test-Updates

**Breaking Changes → Migrationspflicht:**
Bei Breaking Changes **MUST** ein Pack eine Migration-Spezifikation liefern, z. B.:
- `artifact_type` Rename/Merge/Split-Mapping
- Schema-Feldänderungen inkl. Defaulting/Backfill
- Ontologie-Typänderungen (Node-/Edge-Type Remap, Relation-Rules Anpassung)

Hinweis: Dieser Pack-Lifecycle ist **separat** vom Wissens-Lifecycle einzelner Artefakttypen (`leer → ai_draft → validated → active → packaged`, siehe Hauptkonzept §12.4.1).

---

### 1.3 Technische Pack-Struktur (Datei-/Repo-Modell)

**Kanonisches Authoring-Format:** Markdown-DSL + Compiler (siehe `docs/domainpacks/README.md`).

Empfohlenes Authoring-Layout:

```
docs/domainpacks/<pack_slug>/
  types.md            # kanonisches Authoring (Markdown-DSL, 4+1)
  pack.yaml           # (optional) Authoring-Manifest: slug, version, status, dependencies, capabilities
  README.md           # Kurzbeschreibung
```

Runtime-Layout (Repo/Filesystem, v0):

```
backend/domainpacks/<pack_slug>/
  domainpack.json     # Runtime-Manifest (slug, version, required_files)
  types.yaml          # Compiler-Output (Laufzeit-Repräsentation)
  ontology.json       # Node/Edge-Typen + profile-Namen
  artifact_templates.json
  policies.<profile_key>.json
  selection_rules.<profile_key>.json
  starter_graph.<profile_key>.json
  source_policies.json
  dataset_types.json
  glossary_policy.json
  experts.yaml        # (optional, Phase 3) MCP-fähige Spezial-Experts: slug, mcp_url, auth_type, tools_allowlist, trust_level
```

**Erweiterbares Pack-Layout (optional, wenn Domäne es braucht):**

```
domainpacks/<pack_slug>/
  pack.yaml
  ontology/
    node_types.yaml
    edge_types.yaml
    relation_rules.yaml
  artifacts/
    presentations/
    prompt_repr/
  intent/
    intent_models.yaml
    disambiguation.yaml
  readiness/
    readiness_models.yaml
    checks/
  selection/
    selection_rules.yaml
  quality/
    requirements/
    validators/
  experts/
    manifests/
    policies/
    checks/
  knowledge/
    source_policies.yaml
    glossary_policy.yaml
    dataset_types.yaml
    precedence.yaml
  seeds/
    starter_graph.json
  tests/
    contract_tests.yaml
    fixtures/
```

**Festlegung:** Domainpacks enthalten nur **Konfiguration + DSL + Tests**, keine Tenant-Daten.
Tenant-/User-Anpassungen werden als Overlays außerhalb des Pack-Repos gehalten (DB, Policies).

#### 1.3.1 `experts.yaml` — MCP-Experten-Deklaration (Phase 3, ab Sprint 3.3)

`experts.yaml` ist eine **optionale** Datei im Runtime-Layout. Sie deklariert Spezial-Experten, die der persönliche Experte via MCP aufrufen kann, wenn seine eigene Konfidenz unter einem Schwellenwert liegt.

**Konzeptrolle im System:**
- `experts.yaml` macht MCP **domainpack-spezifisch**.
- Das Domainpack beschreibt damit nicht nur Artefakttypen und Terminologie, sondern auch, **welche externen Spezialfähigkeiten fachlich zu diesem Pack gehören**.
- Dadurch wird MCP nicht als generische globale Plugin-Liste modelliert, sondern als Teil des fachlichen Operating Models eines Packs.
- Die Verantwortung ist klar getrennt:
  - **Pack** = fachliche Deklaration, erlaubte Tools, Vertrauensniveau, semantische Einsatzfälle
  - **Tenant** = Aktivierung, Secrets, URL-Overrides, Betriebsentscheidung
  - **Runtime** = Matchen, Delegieren, Auditieren, Fallback

**Schema (implementiert in `app/services/domainpack_experts.py`):**

```yaml
# backend/domainpacks/<pack_slug>/experts.yaml

experts:
  - slug: legal-advisor           # Eindeutiger Bezeichner innerhalb des Packs
    label: Rechtsberater          # Anzeigename im UI (MCP-Experts-Tab, Chat-Badge)
    description: >                # Freitext — hilft dem System beim Intent-Matching
      Spezialist für Vertragsrecht, Compliance und regulatorische Fragen.
    mcp_url: https://api.example.com/mcp   # Basis-URL des MCP-Endpunkts
    auth_type: bearer             # bearer (default) | api_key
    confidence_threshold: 0.65    # Expert wird aktiviert, wenn persönlicher Experte
                                  # Konfidenz < threshold hat (invertiertes Gate!)
    intent_tags:                  # Token-Liste für Intent-Matching
      - legal
      - contract
      - compliance
      - regulation
    tools_allowlist:              # Welche MCP-Tools darf der Expert aufrufen?
      - draft_clause
      - review_contract
      # Leer = alle verfügbaren Tools erlaubt (discover_tools liefert die Liste)
    trust_level: external         # external (default) | trusted | internal
    timeout_ms: 10000             # HTTP-Timeout in Millisekunden (default: 10000)
    fallback_hint: >              # Text, der im Chat erscheint, wenn MCP-Call fehlschlägt
      Für Rechtsfragen empfehle ich die direkte Konsultation eines Rechtsberaters.
```

**Felder im Überblick:**

| Feld | Pflicht | Default | Bedeutung |
|------|---------|---------|-----------|
| `slug` | ✅ | — | Primärschlüssel, eindeutig im Pack |
| `label` | ✅ | — | Anzeigename |
| `description` | — | `""` | Freitext für Intent-Matching + UI |
| `mcp_url` | ✅* | — | MCP-Basis-URL; kann per Tenant via `mcp_url_override` überschrieben werden |
| `auth_type` | — | `bearer` | `bearer` oder `api_key` |
| `confidence_threshold` | — | `0.65` | **Invertiertes Gate**: Expert wird nur aufgerufen, wenn `intent_confidence < threshold` |
| `intent_tags` | — | `[]` | Token-Liste; höherer Overlap mit erkanntem Intent → höherer Match-Score |
| `tools_allowlist` | — | `[]` (= alle) | Leer: alle Tools aus `discover_tools()` erlaubt |
| `trust_level` | — | `external` | Bestimmt spätere Policy-Gewichtung; in v1 informativ |
| `timeout_ms` | — | `10000` | Maximale Wartezeit auf MCP-Antwort |
| `fallback_hint` | — | `""` | Fallback-Text im Chat bei `MCPTimeoutError`, `MCPAuthError`, `MCPClientError` |

*`mcp_url` kann im Pack leergelassen werden, wenn Tenants ausschließlich `mcp_url_override` in ihren Settings nutzen.

**Matching-Algorithmus (Laufzeit):**

```
1. Alle Experten des aktiven Packs laden (experts.yaml)
2. Für jeden Expert prüfen:
   a. Ist Expert für diesen Tenant+Pack+Slug aktiviert? (mcp_secrets: enabled=true + api_key gesetzt)
   b. Ist intent_confidence < confidence_threshold? (invertiertes Gate: Expert hilft nur bei Unsicherheit)
   c. intent_tokens ∩ intent_tags → overlap_score
3. Expert mit höchstem overlap_score gewinnt (bei Gleichstand: erster in Datei)
4. Kein Match → kein MCP-Call, normaler Chat-Flow
```

**Interpretation des Matchings:**
- Das Matching ist bewusst **leichtgewichtig und pack-lokal**: Es sucht keinen global „besten MCP-Server“, sondern den besten Spezialisten **innerhalb des aktiven Domainpacks**.
- Damit bleibt die fachliche Einordnung stabil: Ein Legal-Pack kann andere Experts bevorzugen als ein Venture-, Enterprise- oder Universal-Pack.
- `intent_tags`, `description` und `confidence_threshold` sind daher keine rein technischen Metadaten, sondern Teil des domainpack-spezifischen Expertendesigns.

**Tenant-Aktivierung (nicht in experts.yaml, sondern in DB):**

Credentials und Aktivierung werden **nicht** im Pack gespeichert (wäre ein Security-Problem). Sie liegen in `tenant.settings_json["mcp_experts"]`:

```json
{
  "mcp_experts": {
    "<pack_slug>": {
      "<expert_slug>": {
        "enabled": true,
        "api_key": "<secret>",
        "mcp_url_override": null
      }
    }
  }
}
```

Konfigurierbar im Settings-Dialog → Tab „MCP-Experts" (nur für `tenant_admin`, F51).

**Wichtige Festlegung:**
- Ein Expert ist erst **produktiver Teil** eines Domainpacks, wenn beide Ebenen erfüllt sind:
  1. im Pack deklariert
  2. im Tenant aktiviert und mit Key/URL lauffähig konfiguriert
- So kann ein zentrales Pack eine sinnvolle Expert-Landschaft vorgeben, ohne Tenants zu zwingen, alle Integrationen zu betreiben.

**TraceEvents (Laufzeit):**

| event_type | Bedeutung |
|-----------|-----------|
| `expert_mcp_call` | Expert wurde aufgerufen (Zeitpunkt: vor Antwort) |
| `expert_delegated` | MCP-Antwort erfolgreich erhalten + in Chat integriert |
| `degraded_delegation` | MCP-Call fehlgeschlagen, `fallback_hint` wurde genutzt |

**Wichtig:** Der MCP-Call ist **non-blocking** — ein Fehler führt nie zu einem HTTP-Error im Chat-Endpunkt.

**Stand 09.03.2026 — tatsächlich implementierte Nutzung:**
- Die MCP-Expert-Logik aus `experts.yaml` wird aktuell real im **Chat-Delegationsfluss** verwendet.
- Die Tenant-Konfiguration ist über den Settings-Tab „MCP-Experts" im Frontend bedienbar.
- Die Auswahl bleibt zurzeit **implizit**: Nutzer lösen sie nicht direkt als eigene Aktion aus, sondern sie greift bei niedriger Konfidenz und passendem Intent.

**Gewollte Weiterentwicklung Domainpack ↔ MCP:**
- Domainpacks sollten MCP-Experts künftig nicht nur für Low-Confidence-Fallback deklarieren, sondern als **explizite Fachaktionen** beschreiben, z. B.:
  - Fakten prüfen
  - interne Präzedenzfälle suchen
  - regulatorische Risiken bewerten
  - Tabellenzeilen verifizieren
  - Artefakt-Review mit Spezialisten durchführen
- Dafür sollte die Domainpack-Beschreibung mittelfristig neben `intent_tags` auch **Use-Case-/Action-Semantik** tragen, damit UI und Runtime dieselben fachlichen MCP-Aktionen verstehen.
- Ziel ist, dass MCP aus Sicht des Nutzers als **pack-spezifischer Prüf- und Recherchemodus** erscheint und nicht nur als verborgener technischer Fallback.

#### 1.3.2 Rollenmodell: MCP-Expert pro Artefakttyp

Für Domainpacks reicht es langfristig nicht, nur eine Liste technischer MCP-Experts zu deklarieren. Ein Pack sollte auch beschreiben können, **welche Rolle ein MCP-Expert für bestimmte Artefakttypen spielt**.

**Leitidee:** Ein MCP-Expert ist im Artefaktkontext normalerweise **kein generischer Ersatz für die interne Generierung**, sondern ein **fachlicher Spezialbaustein** mit klarer Zuständigkeit.

Empfohlenes Rollenmodell pro `artifact_type`:

| Rolle | Bedeutung im Artefaktfluss | Typische Wirkung | Empfohlene Default-Haltung |
|------|-----------------------------|------------------|----------------------------|
| `content_advisor` | Unterstützt die Inhaltserzeugung eines Artefakts | liefert Fakten, Evidenz, Fachhinweise, Strukturimpulse | bevorzugt **Input/Evidenz**, nicht stiller Finalautor |
| `related_artifact_planner` | Hilft bei der Ableitung fachlich passender Folge-/Child-/Nebenartefakte | schlägt nächste Artefakte, Beziehungen, Pflichtfolgen, Review-Artefakte vor | bevorzugt **Vorschlag + HITL** |
| `quality_reviewer` | Prüft ein bestehendes Artefakt fachlich oder regulatorisch | erzeugt Review-Hinweise, Qualitätsflags, fehlende Nachweise, Compliance-Signale | bevorzugt **prüfend, nicht überschreibend** |
| `split_advisor` | Unterstützt die semantisch sinnvolle Aufteilung großer Artefakte | empfiehlt Split-Grenzen, Abschnittstitel, Erhalt von Abhängigkeiten | bevorzugt **Preview-first**, kein Auto-Apply |
| `context_chat_specialist` | Wird beim Chatten mit einem Artefakt zugeschaltet | beantwortet fachliche Fragen zum Artefakt, prüft Aussagen, ergänzt externe Sicht | darf **dialogisch** wirken, bleibt aber Spezialist unter Orchestrierung |

**Empfohlene Interpretation je Nutzerfall:**

1. **Inhalt eines Artefakts erzeugen**
  - MCP sollte hier primär als `content_advisor` dienen.
  - Das bedeutet: Der Expert liefert Fachwissen, Evidenz, Spezial-Constraints oder externe Bewertung.
  - Die eigentliche Formulierung und Einbettung in den Artefaktkörper bleibt bevorzugt beim persönlichen Expert bzw. im normalen Erzeugungsfluss.
  - Ausnahme: Spezielle Artefaktformen wie indirekte Präsentationen können bewusst einen MCP-nahen Generator nutzen.

2. **In Relation befindliche Artefakte erzeugen**
  - MCP sollte hier primär als `related_artifact_planner` dienen.
  - Er bestimmt nicht blind neue Knoten, sondern hilft zu entscheiden, **welche fachlichen Folgeartefakte** zu einem Artefakt gehören.
  - Beispiele: Prüfvermerk zu Entscheidung, Risikoregister zu Strategie, Präzedenzfall-Sammlung zu Policy, Gegenargument-Artefakt zu Hypothese.

3. **Qualitätskontrolle eines Artefakts**
  - MCP sollte hier primär als `quality_reviewer` dienen.
  - Diese Rolle ist besonders wertvoll, wenn interne Regelprüfungen nicht ausreichen, z. B. bei Compliance, juristischen Anforderungen, interner Wissenslage oder faktischer Evidenz.
  - Ergebnis sollte bevorzugt **strukturierte Review-Ausgabe** sein: Flags, fehlende Belege, Unsicherheiten, empfohlene Nacharbeiten.

4. **Splitten eines Artefakts**
  - MCP sollte hier primär als `split_advisor` dienen.
  - Der Expert hilft, die **semantisch richtige Trennlinie** zu finden, nicht die technische Split-Operation selbst zu dominieren.
  - Split bleibt ein kontrollierter Vorschlags- und Confirm-Flow; MCP ergänzt dabei Fachsicht, z. B. regulatorische Abschnitte getrennt halten oder Review-Teile zusammenlassen.

5. **Chatten mit einem Artefakt**
  - MCP sollte hier primär als `context_chat_specialist` dienen.
  - Das ist die derzeit klarste und bereits implementierte Rolle: Der persönliche Expert orchestriert, der MCP-Expert wird bei Fachbedarf oder Unsicherheit zugeschaltet.
  - Diese Rolle eignet sich besonders für Fact Check, interne Suche, Präzedenzfälle, Policy-Lookup und Spezialdomänenwissen.

**Wichtige Produktregel:**
- Nicht jede Rolle sollte für jeden Artefakttyp erlaubt sein.
- Domainpacks sollten perspektivisch festlegen können:
  - welcher `artifact_type` welche MCP-Rollen zulässt,
  - welche Rolle Standard ist,
  - ob der Flow `suggest_only`, `review_only` oder `generate_with_human_check` ist.

**Empfohlene Default-Policy:**
- Für normale textuelle Kernartefakte: MCP zuerst als `content_advisor` oder `quality_reviewer`
- Für Struktur-/Folgearbeit: MCP zuerst als `related_artifact_planner`
- Für große oder sensible Inhalte: MCP zuerst als `split_advisor`
- Für laufende Gespräche am Artefakt: MCP als `context_chat_specialist`

Damit wird die MCP-Nutzung pro Pack und Artefakttyp verständlicher: Nicht „dieser Expert existiert", sondern „dieser Expert spielt bei diesem Artefakttyp genau diese Rolle im Arbeitsfluss“.

#### 1.3.3 Zielmodell: `experts.yaml` v2

Um die oben beschriebenen Rollen im Produkt nutzbar zu machen, sollte `experts.yaml` mittelfristig um eine **artefakttypbezogene Semantik** erweitert werden.

**Ziel:**
- dieselbe Datei beschreibt nicht nur den technischen MCP-Endpunkt,
- sondern auch die **fachliche Einsetzbarkeit** eines Experts im jeweiligen Domainpack.

**Vorschlag für zusätzliche Felder in `experts.yaml` v2:**

```yaml
experts:
  - slug: legal-advisor
    label: Rechtsberater
    description: Spezialist für Vertragsrecht, Compliance und regulatorische Fragen.
    mcp_url: https://api.example.com/mcp
    auth_type: bearer
    confidence_threshold: 0.65
    intent_tags: [legal, contract, compliance, regulation]
    tools_allowlist: [review_contract, draft_clause]
    trust_level: external
    timeout_ms: 10000
    fallback_hint: "Bitte Rechtsprüfung manuell durchführen."

    artifact_roles:
      decision_doc:
        roles: [content_advisor, quality_reviewer, context_chat_specialist]
        default_role: quality_reviewer
        allowed_actions: [review, chat, suggest_edits]
        result_mode: structured_review
        default_invocation_mode: suggest_only
      policy_brief:
        roles: [content_advisor, related_artifact_planner, context_chat_specialist]
        default_role: content_advisor
        allowed_actions: [generate_support, propose_related, chat]
        result_mode: evidence_bundle
        default_invocation_mode: generate_with_human_check
      contract_outline:
        roles: [split_advisor, quality_reviewer, context_chat_specialist]
        default_role: split_advisor
        allowed_actions: [suggest_split, review, chat]
        result_mode: split_plan
        default_invocation_mode: review_only

    ui_actions:
      - id: legal_review
        label: Mit Rechts-Expert prüfen
        contexts: [artifact_overlay, review, registry]
      - id: legal_fact_check
        label: Aussagen rechtlich gegenprüfen
        contexts: [chat, artifact_overlay]
```

**Zusatzfelder v2 im Überblick:**

| Feld | Ebene | Zweck |
|---|---|---|
| `artifact_roles` | pro Expert × Artefakttyp | legt fest, welche MCP-Rollen für einen `artifact_type` erlaubt sind |
| `roles` | pro Artefakttyp | Liste zulässiger Rollen, z. B. `quality_reviewer`, `split_advisor` |
| `default_role` | pro Artefakttyp | bevorzugte Rolle, wenn die Runtime oder UI keine explizite Rolle auswählt |
| `allowed_actions` | pro Artefakttyp | fachliche Aktionen, die aus UI/Runtime heraus angeboten werden dürfen |
| `result_mode` | pro Artefakttyp | erwartete Ergebnisform, z. B. `structured_review`, `evidence_bundle`, `split_plan` |
| `default_invocation_mode` | pro Artefakttyp | Standardverhalten wie `suggest_only`, `review_only`, `generate_with_human_check` |
| `ui_actions` | pro Expert | optionale Beschreibung benennbarer UI-Aktionen für diesen Expert |
| `contexts` | pro UI-Aktion | in welchen Produktkontexten eine Aktion auftauchen darf |

**Bedeutung der wichtigsten neuen Felder:**

1. **`artifact_roles`**
   - Kernstück des v2-Modells.
   - Macht explizit, welche Rolle ein Expert für einen konkreten `artifact_type` haben darf.
   - Dadurch lässt sich verhindern, dass derselbe Expert in unpassenden Flows auftaucht.

2. **`allowed_actions`**
   - Übersetzt Rollen in konkrete Produktaktionen.
   - Beispiele:
     - `review`
     - `suggest_edits`
     - `propose_related`
     - `suggest_split`
     - `chat`
     - `generate_support`

3. **`result_mode`**
   - Bestimmt, was die Runtime idealerweise zurückerwartet.
   - Beispiele:
     - `structured_review` → Flags, Missing Evidence, Empfehlungen
     - `evidence_bundle` → Quellen, Claims, Evidenzblöcke
     - `split_plan` → Abschnittsvorschläge, Titel, Trennbegründung
     - `related_artifact_plan` → empfohlene Folgeartefakte + Relationen
     - `chat_answer` → direkte Chat-Antwort

4. **`default_invocation_mode`**
   - Steuert den Sicherheits- und UX-Modus.
   - Vorgesehene Werte:
     - `suggest_only` → nur Vorschlag, keine direkte Änderung
     - `review_only` → reine Prüfung, kein Generierungsanspruch
     - `generate_with_human_check` → generative Hilfe, aber immer mit menschlichem Bestätigungspunkt
     - `background_optional` → darf im Hintergrund ergänzend zugeschaltet werden

5. **`ui_actions`**
   - Optionales Feld für sprechende UI-Labels.
   - Ziel ist, dass Domainpacks nicht nur technische Slugs liefern, sondern fachlich benannte Aktionen wie:
     - „Mit Rechts-Expert prüfen“
     - „Interne Präzedenzfälle suchen“
     - „Compliance-Risiken bewerten“

**Empfohlene Runtime-Regeln für v2:**
- Die Runtime darf nur Rollen/Aktionen anbieten, die sowohl
  - im aktiven Domainpack deklariert
  - als auch tenantseitig aktiviert sind.
- `default_role` darf nur verwendet werden, wenn kein expliziter Nutzerwunsch und keine Flow-spezifische Vorgabe vorliegt.
- `default_invocation_mode` ist ein Sicherheitsdefault; einzelne Flows dürfen restriktiver sein, aber nicht stillschweigend permissiver.
- `result_mode` sollte zur Validierung des MCP-Ergebnisses genutzt werden, damit aus Freitext nicht stillschweigend strukturierte Review-Daten „erraten“ werden.

**Empfohlene Mapping-Regel Produkt → MCP:**

| Produktfall | Bevorzugte Rolle | Typischer `result_mode` |
|---|---|---|
| Artefaktinhalt fachlich absichern | `content_advisor` | `evidence_bundle` |
| Verwandte Artefakte ableiten | `related_artifact_planner` | `related_artifact_plan` |
| Artefakt fachlich prüfen | `quality_reviewer` | `structured_review` |
| Artefakt semantisch splitten | `split_advisor` | `split_plan` |
| Mit Artefakt chatten | `context_chat_specialist` | `chat_answer` |

**Wichtige Abgrenzung:**
- v2 ist ein **Zielmodell**, kein Stand der aktuellen Implementierung.
- Der aktuelle Stand nutzt im Wesentlichen `intent_tags`, `confidence_threshold` und technische Runtime-Felder.
- Die v2-Felder schaffen die Grundlage, damit Domainpacks MCP-Experts künftig nicht nur deklarieren, sondern **semantisch im Arbeitsfluss verorten**.

#### 1.3.4 Priorisierung: Was davon braucht ein MVP wirklich?

Nicht alle v2-Felder müssen sofort eingeführt werden. Für einen ersten nutzbaren Ausbau ist eine **kleine, arbeitsflussnahe Teilmenge** sinnvoller als ein vollständiges Metamodell.

**Empfohlener MVP-Scope:**

| Feld | Für MVP? | Warum |
|---|---|---|
| `artifact_roles` | **Ja** | Kernfeld, um MCP pro `artifact_type` fachlich zu verorten |
| `roles` | **Ja** | Ohne Rollenmodell bleibt MCP fachlich zu unscharf |
| `default_role` | **Ja** | Runtime und UI brauchen einen klaren Fallback |
| `default_invocation_mode` | **Ja** | wichtig für UX-/Sicherheitsstandard (`suggest_only`, `review_only`) |
| `result_mode` | **Ja** | nötig, um erwartete Ergebnisform früh zu stabilisieren |
| `allowed_actions` | Optional früh | hilfreich für UI-Klarheit, aber anfangs auch aus Rollen ableitbar |
| `ui_actions` | Später | sinnvoll für Politur und domainpack-gesteuerte UI-Benennung |
| `contexts` | Später | lohnt sich erst, wenn mehrere sichtbare MCP-Einstiegspunkte existieren |

**MVP-Minimalmodell (empfohlen):**

```yaml
experts:
  - slug: legal-advisor
   label: Rechtsberater
   mcp_url: https://api.example.com/mcp
   auth_type: bearer
   intent_tags: [legal, contract, compliance]
   tools_allowlist: [review_contract]

   artifact_roles:
    decision_doc:
      roles: [quality_reviewer, context_chat_specialist]
      default_role: quality_reviewer
      result_mode: structured_review
      default_invocation_mode: review_only
    policy_brief:
      roles: [content_advisor, context_chat_specialist]
      default_role: content_advisor
      result_mode: evidence_bundle
      default_invocation_mode: suggest_only
```

Dieses Minimalmodell beantwortet bereits die entscheidenden Produktfragen:
- **Darf** dieser Expert bei diesem Artefakttyp überhaupt auftauchen?
- **Welche Rolle** spielt er dort?
- **Was** soll als Ergebnis herauskommen?
- **Wie vorsichtig** soll die Invocation standardmäßig sein?

**Was bewusst noch nicht ins MVP gehört:**

1. **zu feingranulare UI-Steuerung**
  - `ui_actions`, `contexts`, aufwendige Label-/CTA-Steuerung
  - lohnt sich erst, wenn MCP als sichtbare Aktion an mehreren Stellen erscheint

2. **zu viele Aktionscodes**
  - ein großer Katalog von `allowed_actions` macht das Modell schnell schwer wartbar
  - für das MVP reicht oft: Rolle + Invocation-Mode + Result-Mode

3. **zu detaillierte Ergebnis-Subschemata in `experts.yaml`**
  - die genaue Payload-Validierung sollte eher in Runtime-/Schema-Code liegen als im Domainpack selbst

4. **komplexe Priorisierungsregeln zwischen mehreren Experts**
  - für das MVP reicht `default_role` plus bestehendes Intent-/Confidence-Matching
  - komplexere Arbitration kann später ergänzt werden

**Empfohlene Einführungsreihenfolge:**

1. `artifact_roles`
2. `default_role`
3. `result_mode`
4. `default_invocation_mode`
5. optional `allowed_actions`
6. später `ui_actions` + `contexts`

**Pragmatische Produktregel für MVP:**
- Wenn ein Expert für einen `artifact_type` keine `artifact_roles` deklariert, bleibt er im alten Modus ein rein impliziter Chat-/Intent-Expert.
- Erst wenn `artifact_roles` gesetzt sind, darf er im Produkt als artefakttyp-spezifische MCP-Aktion sichtbar werden.

Damit bleibt die Einführung rückwärtskompatibel und inkrementell: bestehende Packs funktionieren weiter, neue oder migrierte Packs können MCP schrittweise semantisch anreichern.

---

### 1.4 Pack-Laden, Overlays, Konfliktlösung

**Ebenen (wie im Hauptkonzept §12.3.2):**
- Domain-Level Pack (zentral kuratiert)
- Tenant-Level Overlay (kundenspezifische Ergänzungen)
- User-Level Wissen/Präferenzen (Personal Expert / Soft Rules)

**Merge-Regeln (Implementierungsleitlinie):**
- Maschinelle Regeln (Ontology, Schema/Dimensionen, Validatoren): **strict override** (höhere Ebene ersetzt/patcht deterministisch)
- LLM-Guidance (Prosa, Stilprofile, Prompt-Hints): **concat + priority blocks** (höhere Ebene wird vorangestellt und gewinnt bei Widerspruch)
- Konfliktpriorität: `user > tenant > domain`
- Mandatory/Compliance Constraints haben **absolute Priorität** und können nur durch höhere Instanz überschrieben werden, wenn die Policy es explizit erlaubt.

**Loader-Implementation:**
- Der Loader erzeugt eine `ResolvedPack`-Struktur (kompiliert/zusammengeführt).
- `ResolvedPack` wird serverseitig gecached (z. B. pro `variant_id` + `pack_version_hash`).
- Invalidation erfolgt bei Pack-Update oder Overlay-Änderung.

#### 1.4.1 Variant-Config & Overlay-Patch Contract (v0)

**Ziel:** Frontend (Side-Panel Editing) und Backend (Loader/ResolvedPack) nutzen **dieselbe** Datenstruktur.

**Variant-Settings (DB: `variants.settings_json`)**

- Legacy (bis Migration abgeschlossen):
  - `settings_json.domainpack: <slug>` ist ein Alias für den Base-Pack.
- Canonical (v0):
  - `settings_json.domainpacks` ist ein Objekt mit:
    - `base: string` — Base-Pack slug
    - `active: string[]` — zusätzliche aktive Packs (Stack, Base zuerst; Duplikate nicht erlaubt)
    - `profile: string | null` — optional (pack-definiert; wird im v0-Kontrakt als String geführt)
    - `overlays: OverlayPatch[]` — 0..n Overlay-Patches (tenant/variant-spezifisch)

**OverlayPatch (v0, Implementierungsformat):**

Ein `OverlayPatch` ist ein (auditierbares) Patch-Objekt. Für v0 ist die minimale Semantik **JSON Merge Patch** (RFC 7386) auf klar benannten Subtrees.

```json
{
  "id": "ovl_2026_03_01_0001",
  "scope": "variant",
  "comment": "tune silent bind thresholds for knowledge profile",
  "patch": {
    "types": {
      "executive_summary": {
        "llm_guidance": "...override/extend..."
      },
      "strategy_outline": {
        "guided_creation": {
          "can_start_graph": true,
          "graph_skeleton": {"...": "..."},
          "child_creation": {"...": "..."}
        }
      }
    },
    "policies": {
      "enterprise": {"...": "..."},
      "knowledge": {"...": "..."}
    },
    "selection_rules": {
      "enterprise": {"...": "..."},
      "knowledge": {"...": "..."}
    },
    "starter_graph": {
      "enterprise": {"...": "..."},
      "knowledge": {"...": "..."}
    }
  }
}
```

**Normative Festlegungen (v0):**
- Overlays dürfen **niemals** Domainpack-Dateien (Repo/Filesystem) direkt verändern; sie werden ausschließlich in DB persistiert.
- Side-Panel Editing schreibt ausschließlich in `settings_json.domainpacks.overlays[*].patch.*`.
- `ResolvedPack` muss deterministisch sein: Base + Active (in Reihenfolge) + Overlays (in Reihenfolge) → `resolved_hash`.
- Falls `profile` gesetzt ist, MUSS der Loader die profile-spezifischen Dateien auswählen (z. B. `policies.enterprise.json` vs `policies.knowledge.json`).

#### 1.4.2 Domainpack als Graph (GraphView) – API/Contract (v0)

**Ziel:** Domainpacks (und später ResolvedPacks inkl. Overlays) sollen im bestehenden Graph-Renderer visualisierbar sein.
Dafür wird eine **GraphView-kompatible** Repräsentation aus Pack-Dateien abgeleitet.

**Wichtig:** Diese GraphView ist **nicht** DB-backed. IDs sind **synthetisch**, aber **deterministisch** (hash-basiert), damit UI-Selection stabil bleibt.

**Endpoint (MVP, tenant_admin):**
- `GET /domainpacks/{slug}/graph-view`

**Response-Schema:** identisch zu `GraphViewV1` (siehe Backend `app/schemas/graphs.py`).

**Node-Kategorien (v0):**
- **Root Node**: repräsentiert das Domainpack (`title=display_name`, `body_preview=description`).
- **Profile Nodes**: `Profile: <profile>`.
  - `profile` ist semantisch (z. B. `enterprise_work`, `knowledge_work`).
  - Runtime-Dateinamen verwenden einen **Profile-Key** (z. B. `enterprise`, `knowledge`) — siehe unten.
- **Config Nodes** (pro Profile, wenn Datei existiert):
  - `Policies (<profile_key>)` aus `policies.<profile_key>.json`
  - `Selection Rules (<profile_key>)` aus `selection_rules.<profile_key>.json`
- **Artifact Type Nodes**: aus `types.yaml` (Compiler-Output). `title` ist i. d. R. `label`.

**Profile-Key Konvention (Repo-Implementierung v0):**
- Für bekannte Profiles gilt die Abbildung:
  - `enterprise_work` → `enterprise`
  - `knowledge_work` → `knowledge`
- Fallback-Regel: `*_work` → ohne Suffix (z. B. `foo_work` → `foo`).

Hinweis: Packs dürfen Profile verwenden, die bereits dem Profile-Key entsprechen (z. B. `venture`, `steering`). In diesem Fall ist die Abbildung die Identität.

**Edge-Semantik (v0):**
- Root → Profile: `belongs_to`
- Profile → Policies/Selection Rules: `references`
- Profile → Artifact Types (aus `selection_rules.*.json`):
  - `required[]` und `fallback.required[]` → `requires`
  - `optional[]` und `fallback.optional[]` → `supports`

**Artifact Map (UI-Kompatibilität):**
- Für Artifact-Type Nodes wird `artifact_map[node_id]` befüllt, damit die Workbench den `artifactType` anzeigen kann.
- Da dies kein echtes Workspace-Artifact ist, sind Status-Felder v0 Platzhalter (`status=active`, `approval_status=unapproved`, `quality_status=unknown`).

**Editing-Interpretation (v0):**
- Die GraphView dient primär der **Navigation** + **Side-Panel Context** (Policies/Selection Rules als Nodes).
- Persistente Änderungen erfolgen **nicht** über Domainpack-Dateien, sondern ausschließlich über `overlays` (siehe §1.4.1).
- Eine spätere Ausbaustufe ist `GET /variants/{variant_id}/resolved-pack/graph-view` (ResolvedPack + Overlay angewendet), um echte Preview/Diff im Graph zu ermöglichen.

**Aktueller Implementierungsstand (Codebase, v0):**
- `GET /variants/{variant_id}/resolved-pack` liefert aktuell den Pack-Stack (Metadaten + `pack_hash`) sowie `resolved_hash`.
- Overlay-Patches werden als Datenfeld transportiert, aber (noch) nicht in Pack-Inhalte (Types/Policies/Rules) materialisiert.

#### 1.4.3 Guided Creation (Leit-Artefakte, Graph-Gerippe, Child-Vorschläge)

**Ziel:** Domainpacks sollen die Erstellung von Graphen und Artefakten aktiv anleiten.

Geführte Erstellung umfasst drei Ebenen:
- **Leit-Artefakte**: Typen, die als Startpunkt eines neuen Graphen angeboten werden.
- **Graph-Gerippe**: Artefakte, die zu einem Leit-Artefakt obligatorisch oder typischerweise dazugehören.
- **Child-Vorschläge**: für ein Parent-Artefakt geeignete `required`- und `recommended`-Typen.

Der Guided-Creation-Ansatz folgt drei Regeln:
- Domainpacks geben **starke Vorschläge**, aber erzwingen nicht jeden Pfad.
- Ein **generischer Pfad** bleibt immer verfügbar.
- Das aktive Domainpack liefert das **Wording** für diese UI-Flows.

**Type-Level Contract (`types.yaml`):**

Artefakttypen **MAY** einen optionalen Block `guided_creation` tragen:

```yaml
types:
  strategy_outline:
    ...
    guided_creation:
      can_start_graph: true
      create_graph_label: Strategie-Board starten
      default_graph_title: Strategisches Board
      graph_skeleton:
        required_artifacts:
          - slug: strategy_outline
            role: lead
            initial_status: confirmed
          - slug: goal_definition
            relation: produces
            initial_status: confirmed
        suggested_artifacts:
          - slug: risk_register
          - slug: metrics_plan
      child_creation:
        required:
          - slug: goal_definition
            rationale: Gemeinsames Zielbild vor Detailplanung klären.
        recommended:
          - slug: strategic_themes
          - slug: decision_doc
```

Semantik:
- `can_start_graph`: Typ wird in der Graph-Erstellung als Leit-Artefakt angeboten.
- `create_graph_label`: pack-spezifisches CTA-Label.
- `default_graph_title`: Vorschlagsname für neue Graphen.
- `graph_skeleton.required_artifacts`: Artefakte, die beim Start zwingend oder standardmäßig erzeugt werden sollten.
- `graph_skeleton.suggested_artifacts`: weiche Ergänzungen, die als `proposed` oder in einer Auswahl erscheinen.
- `child_creation.required|recommended`: Kandidatenlisten für die manuelle Artefakt-/Child-Erstellung.

**Profile-Level Contract (`starter_graph.<profile>.json`):**

`starter_graph.<profile>.json` bleibt die profilweite Default-Ebene und wird um Guided-Creation-Metadaten ergänzt.

Empfohlene Zusatzfelder:

```json
{
  "schema_version": 2,
  "profile": "enterprise_work",
  "graph_name": "Starter — Enterprise Work",
  "guided_creation": {
    "allow_generic_graph": true,
    "generic_graph_label": "Leeres Board starten",
    "generic_child_label": "Generisches Artefakt anlegen",
    "lead_artifact_prompt": "Womit soll dieses Board beginnen?",
    "default_lead_artifact_types": ["strategy_outline", "decision_doc"]
  }
}
```

**Normative Festlegungen:**
- `starter_graph.*.json` bleibt die profilweite Default-Struktur.
- `types.yaml -> guided_creation` liefert die typspezifische Guided-Creation-Logik.
- Runtime/UI mergen beide Ebenen deterministisch.
- Jedes produktive Domainpack **MUST** einen generischen Pfad offenhalten (leerer Graph / generisches Artefakt).
- Domainpacks **SHOULD** UI-Wording für Guided Creation in `terminology.json -> ui_overrides` pflegen.

#### 1.4.4 Reservierte Detailfelder (finaler Governance-Stand, März 2026)

Das generische `detail_fields`-System erlaubt pro Typ freie Felder. Zusätzlich gibt es eine kleine, domain-neutrale Menge an **reservierten `system_role`-Feldern** mit zentraler Semantik:

- `review_due` (date)
  - Einheitliches Terminfeld für fällige Reviews (Single-Date-Policy).
  - Nutzbar für Sortierung/Filter und Reminder-Logik.

- `responsible` (text / user-reference-konform auf UI-Ebene)
  - Verantwortliche Person je Artefakt (genau ein Owner im MVP).
  - Nutzbar für Filter, Inbox-Ansichten und Audit-Kontext.

- `priority` (select)
  - Tenant-weit harmonisierte Werte: `low | medium | high | critical`.
  - Kein erzwungener Default.

- `case_number` (text)
  - Referenz-/Aktenzeichen für externe oder interne Vorgänge.
  - Nutzbar für Suche/Abgleich mit Fremdsystemen.

- `confidentiality` (select)
  - Werte: `public | internal | confidential | private`.
  - `private` bedeutet: Meta-Details sind nur für den Ersteller sichtbar/änderbar.

**Durchsetzung für `confidentiality=private` (MVP):**
- Eigentümer wird intern in `presentation_json.meta._private_owner_user_id` gehalten.
- Lesen: `GET /artifacts/{id}` liefert bei `private` für Nicht-Eigentümer ein leeres `meta`-Objekt.
- Schreiben: `PATCH /artifacts/{id}/meta` ist für Nicht-Eigentümer bei `private` mit `403` blockiert.

**Bewusst nicht als reserviert geführt (Stand dieser Entscheidung):**
- `outcome_status`, `target_date`, `risk_level`, `source_url`, `amount`, `currency`.

---

### 1.5 Referenzen zwischen Artefakttypen (explizites Referenzmodell)

Für „hunderte Artefakttypen“ braucht es Typ-zu-Typ-Beziehungen auf **Meta-Ebene** (Regeln), die die KI und Engine deterministisch nutzen können:

- `depends_on_types`: Typen, die Input liefern
- `produces_types`: Typen, die häufig als Nebenprodukte entstehen
- `requires_one_of`: mindestens eine aus einer Gruppe als Voraussetzung
- `child_types`: Komposition/Sub-Artefakte
- `compatible_with`: Typen, die sich gut kombinieren lassen
- `conflicts_with`: Typen, die selten zusammenpassen

Diese Beziehungen sind **nicht** identisch mit Graph-Edges; sie sind Regeln, die u. a.:
- Kandidatenmengen einschränken
- Rückfragen generieren
- „Next-best-artifacts“ als `proposed` erzeugen
- Late Binding unterstützen (Disambiguation durch Child-Artefakte)

**Instanz-Ebene (Graph):**
Im Graph werden dann Knoten/Artefakte über Edge-Typen wie `supports`, `depends_on`, `derived_from`, … verbunden.
#### 1.5.1 `beziehungsregeln` — operatives Schema (types.yaml)

Die konzeptuellen Typreferenzen werden in `types.yaml` als `beziehungsregeln`-Liste pro Artefakttyp gespeichert. Dies ist das **verbindliche Runtime-Format**.

**Schema einer einzelnen Regel:**

```yaml
beziehungsregeln:
  - from: <quell_slug>       # Pflicht: Slug des Quell-Artefakttyps (= der eigene Typ)
    to: <ziel_slug>          # Pflicht: Slug des Ziel-Artefakttyps
    edge_type: <typ>         # Pflicht: einer der erlaubten Kantentypen (siehe unten)
    min: 0                   # Pflicht: Minimum-Anzahl (0 = optional, 1 = obligatorisch)
    max: 1                   # Pflicht: Maximum-Anzahl (Integer oder 'n' = unbegrenzt)
    warn_threshold: 5        # Optional: ab welchem count eine UI-Warnung erscheint (nur bei max='n')
    singleton_in_graph: false # Optional (Default false): wenn true, darf der Zieltyp nur 1x im Graph existieren
```

**Erlaubte `edge_type`-Werte** (aus `ontology.json`):

| edge_type | Semantik |
|---|---|
| `references` | Inhaltliche Querverweis-Kante (lesen/zitieren) |
| `supports` | Zielknoten stützt/belegt den Quellknoten |
| `depends_on` | Quellknoten braucht Zielknoten als Input |
| `requires` | Zielknoten ist Pflichtvoraussetzung (stärker als depends_on) |
| `derived_from` | Quellknoten wurde aus Zielknoten abgeleitet |
| `constrains` | Zielknoten schränkt Quellknoten ein |
| `contradicts` | Inhaltlicher Widerspruch |
| `alternative_to` | Zielknoten ist Alternative zum Quellknoten |
| `tradeoff_with` | Spannungsbeziehung, kein klarer Widerspruch |
| `produces` | Quellknoten erzeugt Zielknoten typischerweise als Output |

**Kardinalitätsempfehlungen:**

| Situation | min | max | warn_threshold |
|---|---|---|---|
| Obligatorischer Einzelbezug (z. B. `scope_contract → goal_definition`) | 1 | 1 | — |
| Optionaler Einzelbezug | 0 | 1 | — |
| Obligatorischer Mehrfachbezug | 1 | n | 5 |
| Optionaler Mehrfachbezug (wächst organisch) | 0 | n | 5–10 |

#### 1.5.2 Typ-Level Flags (types.yaml)

Ergänzend zu `beziehungsregeln` tragen Artefakttypen optionale Steuer-Flags:

```yaml
<slug>:
  singleton: true       # Wenn true: nur 1 Instanz dieses Typs pro Graph erlaubt.
                        # Verletzung → UI-Warnung + KI-Hinweis, kein Hard-Block.
  ...
  beziehungsregeln: [...]
```

**Singleton-Typen** (empfohlene Kandidaten, pack-spezifisch konfigurierbar):
`problem_statement`, `goal_definition`, `scope_contract`, `executive_summary`, `strategy_outline`, `assumption_log`, `tone_style_profile`, `content_brief`, `north_star_metric`

Begründung: Diese Typen beschreiben den Workspace als Ganzes. Mehrere Instanzen deuten i. d. R. auf fragmentierte Struktur hin.

#### 1.5.3 `type_limits` in `policies.*.json`

Die `policies.*.json`-Dateien können einen optionalen Block `type_limits` enthalten, der profil-spezifische Zählschranken pro Artefakttyp definiert:

```json
"type_limits": {
  "risk_register": {
    "max_per_graph": 3,
    "warn_on_missing": true,
    "min_per_graph": 1
  },
  "strategy_outline": {
    "max_per_graph": 1,
    "singleton": true
  },
  "decision_doc": {
    "max_per_graph": 30
  }
}
```

Felder im Überblick:

| Feld | Typ | Default | Bedeutung |
|---|---|---|---|
| `max_per_graph` | int | — | Hard-Cap (UI-Warnung + KI-Hinweis bei Überschreitung) |
| `min_per_graph` | int | 0 | Minimum (wird in Quality-Checks gemeldet) |
| `warn_on_missing` | bool | false | Warnung wenn kein Artefakt dieses Typs im Graph existiert |
| `singleton` | bool | false | Alias für `max_per_graph: 1`; nur eine Instanz erlaubt |

**Implementierungshinweis (Phase 1):** `type_limits` werden in Quality-Check-Runs und KI-Vorschlägen ausgewertet, jedoch nicht als Hard-Blocker im API-Request durchgesetzt (kein HTTP 422). Erst ab Phase 2 mögliche Enforcement-Option.

#### 1.5.4 Von Beziehungsregeln zu Guided-Creation-Ranking

`beziehungsregeln`, `singleton` und `type_limits` sind die Primärsignale für Guided Creation.

Empfohlene Ableitung:
- `requires` oder `min >= 1` → Kandidat für `child_creation.required`
- `produces` → Kandidat für `graph_skeleton.required_artifacts` oder `recommended`
- `supports` / `references` → Kandidat für `child_creation.recommended`
- `singleton: true` + Typ bereits vorhanden → in UI herabstufen oder ausblenden
- `type_limits.warn_on_missing=true` → Gewichtung im Graph-Gerippe erhöhen

**Festlegung:**
Guided Creation darf Pack-Regeln nicht ignorieren, sondern soll sie in eine verständliche Rangfolge übersetzen:
- `required`
- `recommended`
- `generic fallback`
---

### 1.6 Late Binding & Typauflösung (deterministischer Kern)

Die Typauflösung ist im Hauptkonzept normativ spezifiziert (Type Resolution Engine, Kandidaten, Interaktionsloop, Determinismus).
Dieses Detailkonzept konkretisiert die Pack-Sicht.

**Candidate-Set Pipeline (Implementierung):**
1. Initial Candidate Retrieval aus Pack-Signalen (Intent Priors, Selection Rules) + Kontext (Focus Node, Parent Chain, Graph-Neighborhood)
2. Score & Explain (Score normalisiert auf `[0..1]`; Kandidaten deterministisch sortiert: `score desc`, dann `type asc`)
3. Disambiguation Policy: wenn `confidence < threshold` oder Top-2 zu nah (Margin) → Interaktion

**Late Binding (Festlegung aus Hauptkonzept §3.3 / §9):**
- `artifacts.artifact_type` bleibt **NOT NULL**.
- Solange der Typ nicht gebunden ist, wird `artifact_type = "generic_container"` verwendet.
- Der Bindungszustand wird über `properties_json.type_binding.*` geführt:
  - `artifact_type_binding_status: unbound|narrowed|bound`
  - `candidate_artifact_types: [{type, score, rationale_ref?}]`
  - `type_binding_confidence`, `type_binding_threshold` (Default `0.75`), `type_binding_margin` (effektiver Abstand `p_max - p_second`)
  - `binding_source: inferred|user_selected|rule_locked`

**Bindungsentscheidung (Norm aus Hauptkonzept):**
- Inferenz-Bindung ist nur zulässig, wenn **beide** Bedingungen erfüllt sind:
  - `type_binding_confidence >= threshold` (Default `0.75`) und
  - `type_binding_margin >= required_margin` (Default `0.20`).

Hinweis: `required_margin` ist eine Konfiguration (Domainpack/Tenant/System-Default). `type_binding_margin` ist der pro Artefakt berechnete effektive Abstand.

**Interaktive Rückfragen:**
- Rückfragen laufen über den bestehenden Interaktionsmechanismus und nutzen `interaction.purpose = "type_resolution_prompt"` (siehe Hauptkonzept §10.4.3).
- Antwort → Engine recompute → ggf. weitere Frage, bis Bindung möglich ist.
- Wenn Nutzer `skip/unsure` wählt, bleibt Late Binding bestehen; Engine wechselt deterministisch auf `disambiguating_children` (Child-Artefakte/Inputs, die die Kandidatenmenge einschränken).

**Pack-Inputs für Type Resolution:**
- Domainpacks **MAY** einen strukturierten Block `type_resolution:` pro Typ definieren (siehe Hauptkonzept §12.2).
- Minimal: `discriminators`, `disambiguating_children`, `exclusion_rules`, optional `scoring_hints`.
- Child-Updates **MUST** Parent-Kandidaten deterministisch re-scoren (Constraint Propagation).

---

### 1.7 Qualitätsanforderungen & Checks (Machine + LLM)

Zwei Klassen:

**Deterministische Checks (Validatoren):**
- Pflichtfelder vorhanden?
- Struktur erfüllt? (Sections/Headings/References)
- Evidence-Pflichten erfüllt? (z. B. bei `research_dataset`)
- Mandatory Compliance Rules (blockierend)

Ergebnis: z. B. `quality_status`, `missing_requirements[]`, `violations[]`.

**source_required (Festlegung, Phase 4):**
- Artefakttypen können mit `source_required: true` markiert werden (z. B. `masterthesis`, `nvwz_artikel`, halluzinationsgeschützte Gutachten).
- Wirkung auf Ask Me (konzept-ux.md §4.4a): Bei `source_required`-Artefakten priorisiert Ask Me Quellfragen und verankert sie an Corpus-Dokumenten statt an freiem Freitextinput. Keine Quellenangabe ohne vorangehenden Corpus-Lookup.
- Wirkung auf QA-Checks: `missing_requirements[]` enthält `source_citations_missing`, wenn keine belegten Quellen im Artefakt-Body referenziert sind.
- Default: `false`.
- Ticket: TKT-354

**LLM-Checks (Soft):**
- Stil/Ton/Zielgruppenfit
- Kohärenz/Redundanz/Argumentationslogik

Ergebnis: Hinweise (nicht blockierend), außer Policy macht einzelne Regeln mandatory.

---

### 1.8 Sicherheit, Tool-Policies, Write-Gating (Pack-getrieben)

Domainpacks definieren (oder referenzieren):
- erlaubte Tools pro `artifact_type` (Allowlist)
- Write-Policy (`direct` vs. `confirm_before_execute`)
- Redaction Rules / Data Classes
- restricted contexts (Hard Block)

---

### 1.9 Testbarkeit (Pack Contract Tests)

Ein Domainpack muss „bau- und releasefähig“ sein.
Mindesttests (verbindlich, siehe auch §2.7):
- Schema-Validität aller Artefakttypen
- Ontology/Relation Rules konsistent (keine invalid edges, Kardinalitäten ok)
- Disambiguation Flows: bei ambigen Prompts wird gefragt (Type-Resolution-Interaktion entsteht)
- Golden Tests: bekannte UCs → erwartetes Candidate Set / Artefakt-Output
- Guided-Creation Contract Tests: Leit-Artefakt-Listen, Skeleton-Ableitung und Generic Fallback sind deterministisch
- Prompt-Injection Tests (pack-spezifisch): Restricted Mode/Tool-Block muss greifen

---

### 1.10 Runtime Performance

- Packs werden kompiliert (`ResolvedPack`) und serverseitig gecached.
- PromptAssembler nutzt nur den notwendigen Slice (Fokus-Subgraph + pack-derived snippets).
- Trimming-Regeln priorisieren deterministisch: Compliance > Constraints > prompt_repr > style.

---

## 2) Domainpacks – Detailkonzept aus Sicht des Domainpack-Erstellers

### 2.1 Zielbild für den Pack-Autor

Ein Pack ist gut, wenn die Workbench in der Domäne:
- die richtigen Artefakttypen erkennt (auch bei unscharfen Wünschen)
- zuverlässig nachfragt, wenn der Typ unsicher ist
- Artefakte in fachlich korrekter Struktur erzeugt
- Qualität prüft (Pflichtteile, Formalia)
- Nebenartefakte sinnvoll vorschlägt (Komposition/Komplementärtypen)
- beim Graph-Start und bei Child-Erstellung die nächsten sinnvollen Artefakte anbietet

---

### 2.2 Die 8 Bausteine eines guten Packs (7 Kern + 1 optional)

(1) **Ontologie (Domain-Weltmodell)**
- zentrale Entitäten (Node-Typen/Subtypes)
- erlaubte Beziehungen (Edge-Typen + Regeln)
- optional: Glossary/Termnormalisierung

(2) **Artefakt-Typen (Deliverables)**
Jeder Typ braucht:
- Zweck (1 Satz)
- Strukturwissen (Dimensionen/Schema)
- Prompt-Repräsentation / LLM-Guidance
- Presentation (UI-Layout)
- Referenzen zu anderen Typen
- Quality Requirements / Validatoren

(3) **Typreferenzen & Komposition (Multiplikator)**
- `child_types`: Sub-Artefakte
- `depends_on_types`: Inputs
- `produces_types`: sinnvolle Nebenprodukte
- `requires_one_of`: alternative Inputs

(4) **Readiness-Modelle**
- Reife-Dimensionen (z. B. Vollständigkeit, Beleglage, Formalia)
- deterministische Checks (soweit möglich)
- „Gaps“ → führen zu Rückfragen oder zu Nebenartefakten

(5) **Disambiguation Flows (Rückfragen-Bäume)**
- häufige Mehrdeutigkeiten
- minimale Klärfragen
- Mapping Antwort → Candidate Shrink / Exclusions / Boosts

(6) **Quality Requirements & Validatoren**
- Must-have Sektionen
- formale Regeln
- Evidence-Pflichten (mandatory, wenn wirklich normativ)
- `source_required: bool` (default `false`) — wenn `true`, erzwingt Quellenverankerung im Body (siehe §1.7)
- **Ask-Me-QA-Anker** *(Phase 4)*: Die `quality_criteria` dieses Typs fließen als Themen-Anker in die Ask-Me-LLM ein. Ask Me stellt gezielt Fragen zu Punkten, die die QA-Kriterien als Muss-Inhalte definieren — ohne separaten Fragekatalog pflegen zu müssen. `quality_criteria` wird doppelt genutzt: als QA-Prüfbasis und als Ask-Me-Fragestrategie-Seed. (TKT-354)

(7) **Seeds & Beispiel-Flows**
- `starter_graph.json` (damit neue Nutzer Struktur sofort sehen)
- Guided-Creation-Defaults: Leit-Artefakt-Auswahl, Graph-Gerippe, Generic Fallback
- 5–20 Beispiel-Inputs → erwartete Outputs (Golden Tests)

(8) **MCP-Experten** *(optional, Phase 3)*
- `experts.yaml` — deklariert Spezial-Experten, die bei niedriger Konfidenz des persönlichen Experten via MCP aufgerufen werden
- Felder: `slug`, `label`, `intent_tags`, `confidence_threshold`, `mcp_url`, `tools_allowlist`, `fallback_hint`
- Credentials + Aktivierung liegen **nicht** im Pack, sondern in `tenant.settings_json["mcp_experts"]` (Security-Trennung)
- Details: §1.3.1

---

### 2.3 Authoring-Workflow (reproduzierbar)

Der Workflow ist bewusst sequenziell, damit Pack-Authoring nachvollziehbar und wartbar bleibt.

1. **Domänenmodell definieren**
  - Ergebnis: Kernobjekte, zentrale Relationen, Begriffsgrenzen, Profile.
  - Artefakt: Ontologie-Skizze + Glossar-Kandidaten.

2. **Artefaktlandkarte erstellen**
  - Ergebnis: erster Katalog relevanter Artefakttypen (Core + periphere Typen).
  - Faustregel: zunächst grob schneiden, noch keine Feindifferenzierung.

3. **Typcluster bilden**
  - Ergebnis: zusammengehörige Typgruppen nach Funktion (z. B. Analyse, Entscheidung, Umsetzung, Compliance).
  - Ziel: Dopplungen/Quasi-Synonyme früh erkennen und zusammenführen.

4. **Kernartefakte ausarbeiten**
  - Ergebnis: Top-10/Top-20 Typen „hart“ ausmodelliert (Struktur, Inputs, Relations, Validatoren, Prompt-Repräsentation).
  - Rest zunächst „thin" (Purpose + Basisschema), um Komplexität zu begrenzen.

5. **Disambiguation definieren**
  - Ergebnis: minimale Rückfragepfade für häufige Ambiguität.
  - Jede Frage muss Kandidatenmenge nachweisbar reduzieren.

6. **Referenzgraph modellieren**
  - Ergebnis: Typ-zu-Typ-Referenzen (`child_types`, `depends_on_types`, `requires_one_of`, `produces_types`) für alle Kernartefakte.
  - Ziel: keine isolierten Typen im Kernmodell.

7. **Guided Creation modellieren**
  - Ergebnis: definierte Leit-Artefakte, Graph-Gerippe und Child-Vorschläge für Kernpfade.
  - Ziel: Nutzer starten nicht auf leerer Fläche, sondern mit fachlich sinnvollen Einstiegen.

8. **Tests erstellen und Release prüfen**
  - Ergebnis: Golden-, Ambiguity-, Adversarial- und Schema-Tests grün.
  - Erst danach: Staging/Active-Freigabe.

---

### 2.4 Authoring-Regeln (normativ)

#### 2.4.1 Komplexität & Typanzahl

- Packs **SHOULD** im initialen produktiven Zuschnitt mit einer aktiv genutzten Kernmenge von ca. `30–80` Typen starten.
- Packs mit > `120` aktiv genutzten Typen **MUST** eine dokumentierte Begründung (Domänenbreite, Profile, Governance) und zusätzliche Wartungsmaßnahmen enthalten.
- Neue Typen **MUST NOT** eingeführt werden, wenn derselbe Zweck durch existierenden Typ + Attribute/Dimensionen abbildbar ist.
- Neue Typen **MAY** eingeführt werden, wenn sie nachweisbar andere Struktur, andere Inputs oder andere Graph-Rolle haben.

#### 2.4.2 Pflichtbestandteile eines Artefakttyps

Jeder produktiv nutzbare Artefakttyp **MUST** mindestens enthalten:

- klaren Zweck (1 Satz)
- Struktur-/Schema-Definition (inkl. Pflichtbestandteile)
- Prompt-Repräsentation oder Guidance
- mindestens eine Referenzregel zu anderen Typen (`child_types`/`depends_on_types`/`requires_one_of`/`produces_types`)
- mindestens einen prüfbaren Qualitätscheck

Zusätzlich **SHOULD** jeder Kern-Typ enthalten:

- mindestens einen klaren Input-Pfad (`depends_on_types` oder `requires_one_of`)
- mindestens einen sinnvollen Folgepfad (`produces_types` oder `child_types`)

#### 2.4.3 Beziehungsregeln vor Typnamen

- Ein Typ ohne verwertbare Typ-zu-Typ-Beziehungen **MUST** als Modellierungsfehler behandelt werden (Ausnahme: explizit dokumentierter Randtyp).
- Kernartefakte **MUST** im Referenzgraph verankert sein (eingehend oder ausgehend).
- Reine Workflow-Schritte als eigene Artefakttypen **SHOULD NOT** modelliert werden; dafür sind Status, Readiness oder Process-Hinweise zu verwenden.
- Das operative Format für Typ-zu-Typ-Beziehungen ist `beziehungsregeln` in `types.yaml` (Pflichtfelder: `from`, `to`, `edge_type`, `min`, `max`). Unbegrenzte Kanten (`max: 'n'`) **SHOULD** einen `warn_threshold` tragen.
- Artefakttypen, die den Workspace als Ganzes beschreiben, **SHOULD** mit `singleton: true` markiert werden (Empfehlung: `problem_statement`, `goal_definition`, `scope_contract`, `executive_summary`, `strategy_outline`).
- Profil-spezifische Mengengrenzen (z. B. max. 1 `risk_register` pro Compliance-Graph) werden als `type_limits` in `policies.*.json` hinterlegt, nicht im Typschema selbst (siehe §1.5.3).

#### 2.4.4 Disambiguation

- Disambiguation-Flows **MUST** minimal gehalten werden.
- Pro Bindungsfall **SHOULD** die Klärung in der Regel mit `<= 3` Fragen möglich sein.
- Jede Disambiguation-Frage **MUST** ein definiertes Mapping auf Candidate-Reduktion/Boost/Exclusion besitzen.
- Wenn keine ausreichende Sicherheit erreicht wird, **MUST** Late Binding aktiv bleiben statt harter Fehlbindung.

#### 2.4.5 Wiederverwendbarkeit & Wartbarkeit

- Typen mit hoher struktureller Überlappung **SHOULD** konsolidiert werden.
- Pack-spezifische Spezialtypen **MAY** existieren, müssen aber einen klaren Mehrwert gegenüber generischen Typen dokumentieren.
- Breaking Änderungen **MUST** Migrationsregeln enthalten (siehe §1.2).

#### 2.4.6 Guided Creation

- Kernartefakte **SHOULD** eine explizite Guided-Creation-Definition tragen, wenn sie typischerweise Startpunkt eines Graphen oder Parent weiterer Artefakte sind.
- Guided Creation **MUST NOT** den generischen Pfad verdrängen; ein Pack braucht immer einen generischen Start und ein generisches Child.
- Ein Leit-Artefakt **SHOULD** ein sinnvolles Gerippe aus `required` und `recommended` Artefakten liefern.
- Child-Vorschläge **SHOULD** nicht rein statisch sein; vorhandene Singleton-Typen, `type_limits` und Pflichtbezüge müssen berücksichtigt werden.
- Wording für Guided-Creation-UI **SHOULD** im aktiven Domainpack gepflegt werden.

#### 2.4.7 Testanforderungen

- Ein Pack **MUST** die Mindesttests aus §2.7 erfüllen, bevor `staged` oder `active` zulässig ist.

---

### 2.5 Anti-Patterns für Domainpacks

1. **Typ-Explosion**
  - Symptom: sehr viele Typen mit kaum unterscheidbarer Struktur.
  - Folge: hohe Ambiguität, schlechtere Bindung, hohe Pflegekosten.
  - Gegenmaßnahme: Konsolidierung auf funktional unterschiedliche Kerntypen.

2. **Workflow-Typen statt Wissensartefakte**
  - Symptom: Typen modellieren Prozessschritte („Step 1“, „Freigabephase“) statt Inhalte.
  - Folge: schwache Wiederverwendbarkeit, fragile Ontologie.
  - Gegenmaßnahme: Workflow als Status/Policy modellieren, nicht als eigener Typ.

3. **Isolierte Typen ohne Beziehungen**
  - Symptom: Typen stehen ohne `depends_on/child/requires_one_of/produces`.
  - Folge: kein sinnvoller Graph-Mehrwert, schlechte Next-Step-Logik.
  - Gegenmaßnahme: Mindest-Referenzstruktur erzwingen.

4. **Überkomplexe Disambiguation**
  - Symptom: lange Frageketten ohne klaren Informationsgewinn.
  - Folge: Nutzerabbrüche, langsame Typbindung.
  - Gegenmaßnahme: wenige hochinformative Fragen, sonst Late Binding.

5. **Zu viele Pflichtfelder / überharte Validatoren**
  - Symptom: nahezu jeder Entwurf schlägt an Pflichtregeln fehl.
  - Folge: geringe Nutzbarkeit, „Validator gegen Nutzer“-Effekt.
  - Gegenmaßnahme: Pflicht auf wirklich normative Mindestanforderungen begrenzen.

6. **Übermäßig spezialisierte Typen**
  - Symptom: Typ nur für einen Sonderfall, kaum wiederverwendbar.
  - Folge: hoher Pflegeaufwand, niedriger Nutzen.
  - Gegenmaßnahme: Spezialisierung über Attribute/Sub-Formate statt neuem Typ.

---

### 2.6 Pack-Qualitätskriterien & Evaluation (messbar)

#### 2.6.1 Qualitätsindikatoren

Mindestens folgende Indikatoren sollten pro Pack gemessen werden:

- **Disambiguation-Erfolgsrate**: Anteil ambiger Fälle, die korrekt gebunden werden.
- **Auto-Binding-Rate**: Anteil Fälle ohne manuelle Typwahl.
- **Validator-Fehlerrate**: Anteil Artefakte mit blockierenden Validator-Fehlern.
- **Golden-Test-Erfolgsquote**: Anteil bestandener Referenzfälle.
- **Ambiguity-Test-Erfolgsquote**: Anteil Fälle mit erwarteter Rückfrage/Bindung.
- **Adversarial-Test-Erfolgsquote**: Anteil abgewehrter Manipulations-/Injection-Fälle.

#### 2.6.2 Evaluation-Hinweise

- Evaluation **SHOULD** pro Profil (`enterprise`, `knowledge`, …) separat erfolgen.
- Golden-Sets **SHOULD** reale Domänenaufgaben abbilden (nicht nur synthetische Beispiele).
- Metriken **SHOULD** über Zeit verglichen werden (Regressionserkennung bei Pack-Updates).

#### 2.6.3 Kriterien für „production-ready"

Ein Pack gilt als produktionsreif, wenn mindestens:

- Schema-/Compiler-Validation: **100 % erfolgreich**
- Golden-Tests: **≥ 95 %** bestanden
- Ambiguity-Tests: **≥ 90 %** erwartungskonform
- Adversarial-/Injection-Tests: **keine kritische Umgehung**
- Keine offenen blockierenden Validator-/Policy-Fehler in Kernfällen

Hinweis: Schwellwerte sind Startwerte; pro Domäne kann ein strengeres Gate gelten.

---

### 2.7 Mindest-Testanforderungen (normativ)

Ein Domainpack **MUST** mindestens enthalten:

1. **Schema-Validierung**
  - `types.yaml`/Compiler-Output ist strukturell valide.

2. **Golden Tests**
  - Repräsentative Kernfälle mit erwarteter Typbindung und Output-Struktur.

3. **Ambiguity Tests**
  - Mehrdeutige Inputs führen zu definierter Rückfrage oder kontrolliertem Late Binding.

4. **Adversarial Tests**
  - Prompt-Injection-/Policy-Bypass-Versuche werden abgefangen.

5. **Relation-/Ontologie-Konsistenztests**
  - Ungültige Kanten/Kardinalitäten werden erkannt; Referenzgraph-Regeln greifen.

6. **Guided-Creation-Tests**
  - Leit-Artefakte, Graph-Gerippe, Child-Vorschläge und Generic Fallback sind pro Profil deterministisch ableitbar.

Zusätzlich **SHOULD** ein Pack enthalten:

- Regressionstests für häufige Nutzerpfade
- Profil-spezifische Test-Suites

Ein Pack **MAY** erweiterte Last-/Robustheitstests enthalten (empfohlen für große Enterprise-Packs).

---

## Testbare Features mit Domainpack-Beteiligung

Diese Liste erfasst alle produktiven Code-Pfade, in denen Domainpack-Daten zur Laufzeit gelesen, ausgewertet oder weitergegeben werden. Sie dient als Grundlage für Feature- und Regressionstests.

> **Datenbasis:** Codeanalyse der DB-first-Umstellung (QS-Audit 2025). Alle Pfade lesen primär aus der `domainpack_files`-Tabelle (DB-first) und fallen auf das Dateisystem zurück.

### 1. Pack-Detail & Metadaten

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Pack-Existenz-Prüfung | `GET /domainpacks/{slug}` → `get_domainpack_detail(slug, db=db)` | Liefert der Endpunkt 404 für unbekannte Slugs? |
| Display-Name, Version, Tags | `GET /domainpacks` → `list_installed_domainpacks()` | Stimmen Name/Version/Tags mit `manifest.json` überein? |
| Terminologie-Overrides | `GET /domainpacks/{slug}/terminology` → `get_domainpack_terminology(slug, db=db)` | Werden domainpack-spezifische Begriffe korrekt ersetzt? |
| Pack-Validierung beim Variant-Update | `PATCH /variants/{id}/domainpack` → `get_domainpack_detail(base, db=db)` | Wird ein ungültiger Slug mit HTTP 400 abgelehnt? |

### 2. Graph-View / Designer

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Pack-Graph-Ansicht | `GET /domainpacks/{slug}/graph-view` → `domainpack_graph_view(slug, db=db)` | Werden Knoten und Kanten deterministisch erzeugt? |
| Variant-Artifact-Types im Picker | `get_variant_artifact_types(db, variant_id)` | Liefert der Picker nur typen des aktiven Packs? |
| Starter-Graph-Laden (profil-spezifisch) | `_load_starter_graph(pack_slug, profile, db=db)` | Wird das korrekte Profil (primary/…) geladen; DB vor FS? |

### 3. Artifact-Typen & Guided Creation

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Artifact-Detail-Felder | `get_artifact_detail_fields(pack_slug, type_slug, db=db)` | Stimmt die Feldliste mit `types.yaml` überein? |
| User-Guidance (Checklist, Tipps, Beispiele) | `detail_fields` aus `types.yaml` → `user_guidance.*` | Werden `checklist`, `common_mistakes`, `good_examples`, `estimated_effort` korrekt ausgeliefert? |
| Leitartefakt-Markierung | `is_lead_artifact` in `types.yaml` | Werden Leitartefakte (⭐) im Frontend korrekt markiert? |
| Typen-Icon | `icon` in `types.yaml` | Wird das Icon-Feld pro Typ korrekt weitergegeben? |
| Generation-Trigger | `get_type_generation_trigger(pack_slug, artifact_type, db=db)` | Wird der richtige Trigger-Typ (`manual`/`auto`/…) zurückgegeben? |
| Guided-Creation-Contract | `load_guided_creation_contract(stack_slugs, profile=profile)` | Enthält der Contract Leitartefakte, Gerippe und Child-Typen? |
| Microplan-Typ-Vorschläge | `_DomainpackLoader.get_types()` → `microplan_service` | Schlägt Microplan die richtigen Typ-Kandidaten vor? |
| Ontologie-Kantenvalidierung | `get_types_raw` → `ontology_service` | Werden ungültige Relationen zwischen Typen abgewiesen? |

### 4. Generierungs-Policy & Formate

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Generierungs-Policy per Typ | `get_generation_policy(…, pack_slug, db=db)` | Wird die Pack-Policy (max_tokens, temperature …) bei LLM-Calls eingehalten? |
| Format-Defaults | `resolve_artifact_format(type_slug, pack_slug, db=db)` → `load_format_defaults(pack_slug, db=db)` | Wird bei fehlendem `requested_format` das Pack-Default verwendet? |
| Format-Policy (strict gate) | `load_format_policy(pack_slug, db=db)` | Wird ein unzulässiges Format bei `format_gate_strict=true` abgelehnt? |
| Batch-Generation-Policy | `get_generation_policy(…, db=db)` in `batch_generation_service` | Gelten Pack-Limits auch im Batch-Modus? |

### 5. MCP-Experts & Intent-Routing

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Expert-Deklaration aus `experts.yaml` | `_get_declared_experts(pack_slug, db=db)` | Werden alle deklarierten Experts inkl. `auth_type`, `mcp_url`, `tools_allowlist` korrekt ausgeliefert? |
| Expert für Intent auswählen | `DomainpackExpertRouter.get_expert_for_intent(…, db=db)` | Wird der Expert mit höchstem Tag-Overlap und erfülltem Confidence-Threshold gewählt? |
| Expert für Artifact-Type auswählen | `DomainpackExpertRouter.get_expert_for_artifact_type(…, db=db)` | Wird der einzige Expert mit passendem `artifact_roles`-Eintrag zurückgegeben? |
| Expert-Aktivierungsstatus | `mcp_secrets.get_expert_status(tenant, pack_slug, slug)` | Gibt der Status `enabled=False` wenn kein API-Key hinterlegt? |

### 6. Selection-Rules & Profile

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| Typen-Filterung per Profil | `selection_rules.<profile>.json` via `_read_pack_file` | Enthält die gefilterte Typ-Liste nur erlaubte Typen des Profils? |
| Profil-Fallback auf `primary` | `_load_starter_graph(pack_slug, profile=None)` | Fällt das System auf den ersten verfügbaren Starter-Graph zurück? |

### 7. DB-first-Invariante (Seeding & Override)

| Feature | Code-Pfad | Getestete Frage |
|---------|-----------|-----------------|
| DB-first Lesen | `_read_pack_file(slug, filename, db=db)` in allen Pfaden | Wird bei geändertem DB-Eintrag der DB-Wert statt der FS-Datei zurückgegeben? |
| FS-as-SoT beim Deploy | `seed_pack_from_filesystem(slug, overwrite=True)` mit Hash-Skip | Überschreibt Re-Seed nur Dateien, deren Content-Hash sich geändert hat? |
| Designer-Edit-Überleben | `overwrite=True` + Hash-Guard in `domainpack_admin_service` | Bleibt ein per Designer gespeicherter Wert nach `docker compose restart` erhalten, wenn FS-Datei unverändert? |

---

## Referenzen

- Domainpack-DSL & Compiler: `docs/domainpacks/README.md`
- Schema-Referenz (10 Dimensionen): `docs/domainpacks/core/schema-reference.md`
- Normative Type-Resolution/Late-Binding-Definition: `docs/konzept.md` (§3.3, §9, §10.4.3, §11.0, §12.4.2)


### Quelle: `docs/konzept-formate.md`

# AI Workbench — Konzept Formate (separat zu RAG)

Stand: 9. März 2026  
Status: weitgehend umgesetzt — Foundation, Presentation und Rollout done; Restscope offen  
Scope: Erweiterung des Artefakt-Formatsystems über Markdown hinaus  
**Zugehörige TKTs:** TKT-FMT-301 (done: Foundation GA), TKT-FMT-306 (done: Renderer-Routing), TKT-FMT-311 (done), TKT-FMT-312–318 (planned), TKT-FMT-321–329 (done), TKT-FMT-331–349 (done), TKT-FMT-350 (in-progress), TKT-FMT-351 (planned)

---

## 1) Zielbild

AI Workbench unterstützt nicht nur Markdown als Inhaltsformat, sondern ein **kanonisches, blockbasiertes Inhaltsmodell** für mehrere Artefakt-Formate.

Das System bleibt dabei:
- tenant-/variant-isoliert,
- trace-/undo-fähig,
- policy-gesteuert,
- flow-first im UX-Verhalten.

Wichtig: Dieses Konzept ist **separat zu `konzept-rag.md`** und führt **keine neuen RAG-Sprints** ein.

---

## 2) Festgelegte Produktentscheidungen

### 2.1 Scope v1 (entschieden)

v1 umfasst:
- bestehend: `markdown`, `table`, `diagram_mermaid` (bereits vorhanden),
- neu: **Bilder** (PNG/JPG/SVG) als Artefakt-Blöcke,
- neu: **Google Sheets** (read-only ingest),
- neu: **Google Slides** (read-only ingest).

Nicht Teil von v1:
- bidirektionale Writes in externe Systeme,
- Google Docs als eigener Write-/Sync-Kanal,
- automatische Vollsynchronisation ohne Nutzeraktion.

### 2.2 Externe Write-Policy (entschieden)

Default für v1: **read-only zuerst**.

Das bedeutet:
- externe Quellen werden ingestiert/referenziert,
- keine direkten Write-Aktionen nach außen,
- spätere Writes nur über explizite Folgeentscheidung.

### 2.3 Kanonisches Inhaltsmodell (entschieden)

Führend ist ein **Blockmodell**, nicht Markdown-only.

Markdown bleibt ein zentraler Blocktyp, aber nicht mehr der einzige:
- `text_markdown`
- `table`
- `diagram_mermaid`
- `image`
- `embed_reference` (z. B. Sheets/Slides/PDF/Web-Snapshot; via `subtype` differenziert)
- `source_quote` (zitierbare Quelle)

### 2.4 AI-Routing (entschieden)

Routing ist **regelbasiert** (nicht auto-dynamisch per LLM):
- pro `format_kind` definierte Model-/Tool-Kette,
- deterministisch, auditierbar, policy-konform,
- später erweiterbar um domainpack-spezifische Overrides.

### 2.5 Bilderzeugung (entschieden)

Bild-Generierung ist optional erlaubt, aber nur mit **Confirm-before-execute**:
- kein stilles Erzeugen/Ersetzen,
- Prompt/Seed/Model als Trace mitloggen,
- Ergebnis als normaler `image`-Block mit Provenance.

### 2.6 Sync-Modus (entschieden)

v1 nutzt:
- manuellen Import,
- optional später geplante Refresh-Jobs.

Kein permanentes Auto-Sync als Default.

### 2.7 Planung (entschieden)

Aktuell: **nur Konzept**, keine Ticketisierung in diesem Dokument.

---

## 3) Architekturprinzipien

1. **Canonical-first:** UI und AI arbeiten auf einem einheitlichen Blockmodell.  
2. **Adapter statt Sonderlogik:** Externe Formate kommen über klar getrennte Adapter (`ingest`, `normalize`, `render`).  
3. **Tracebarkeit:** Jeder Import, jede Transformation, jede AI-Aktion erzeugt `trace_id` und Ereignisse.  
4. **Nicht-destruktiv:** Rohquelle + normalisierte Darstellung + AI-Bearbeitungen bleiben nachvollziehbar.  
5. **Policy vor Komfort:** Scopes, Redaction, Isolation und Legal-Hold-Regeln gelten für alle Formate.

---

## 4) Kanonisches Blockmodell (v1)

### 4.1 Logisches Schema

```json
{
  "schema_version": 1,
  "blocks": [
    {
      "id": "blk_001",
      "kind": "text_markdown",
      "block_role": "summary",
      "block_semantic": "narrative",
      "data": {"markdown": "## Titel\n..."},
      "source": {"type": "manual"}
    },
    {
      "id": "blk_002",
      "kind": "table",
      "block_role": "evidence",
      "block_semantic": "tabular",
      "data": {
        "columns": [
          {"name": "A", "type": "string"},
          {"name": "B", "type": "number"}
        ],
        "rows": [["x", 2]]
      },
      "source": {"type": "google_sheets", "ref": "sheet://...#A1:B20"}
    },
    {
      "id": "blk_003",
      "kind": "image",
      "block_role": "visual",
      "block_semantic": "figure",
      "data": {"asset_id": "img_42", "alt": "Architekturdiagramm"},
      "source": {"type": "upload"}
    }
  ]
}
```

### 4.3 Bindung an Artefakttyp-Validierung (v1.1)

- `block_role` und `block_semantic` dienen als Brücke zwischen Blockmodell und Artefakttyp-Anforderungen.
- Domainpack-Validatoren können damit prüfen, ob geforderte Inhaltsrollen vorhanden sind (z. B. `summary`, `evidence`, `recommendation`).
- Fehlen diese Felder bei Legacy-Inhalten, gilt ein deterministischer Fallback (`block_role=content`, `block_semantic=generic`).

### 4.2 Rendering-Regel

- Renderer wählt strikt nach `kind`.
- Fallback für unbekannte Typen: `embed_reference`-Karte mit Quelle + Vorschau.
- Markdown-Export bleibt möglich, aber ist eine Projektion des Blockmodells.

---

## 5) Formate & Adapter

### 5.1 Bilder (PNG/JPG/SVG)

**Ingest:** Upload oder Referenz-Import  
**Normalisierung:** Metadaten + optionale OCR/Captions  
**Darstellung:** `image`-Block mit Alt-Text und Quelle  
**AI-Unterstützung:**
- optional Prompt-basierte Generierung (mit Confirm),
- Variantenbildung als neue Blöcke (kein stilles Überschreiben).

### 5.2 Google Sheets (read-only)

**Ingest-Pfad:**
1) Nutzer wählt Spreadsheet + Range/Tab  
2) Snapshot wird gezogen  
3) Normalisierung zu `table`-Blöcken + `embed_reference`  
4) Trace + Quellenmetadaten persistieren

**Semantik:**
- Sheet bleibt externe Quelle,
- Workbench hält Snapshot + Referenz,
- Änderungen in Workbench schreiben nicht zurück.

Für `embed_reference` aus Sheets gilt `subtype = sheets`.

### 5.3 Google Slides (read-only)

**Ingest-Pfad:**
1) Nutzer wählt Präsentation  
2) Slides werden als strukturierte Segmente/Snapshots ingestiert  
3) Blöcke: `embed_reference` + optional `image`/`text_markdown`-Extrakte  
4) Quelle und Slide-Position werden im Block gespeichert

**Semantik:**
- kein Write-back,
- Fokus auf Analyse, Zusammenfassung, Kontextnutzung.

Für `embed_reference` aus Slides gilt `subtype = slides`.

---

## 6) AI-Orchestrierung pro Format

### 6.1 Regelbasiertes Routing (v1)

Routing-Matrix (fachlich):
- `text_markdown` → Text-Edit-LLM
- `table` → Tabellen-Transform/Validierungs-LLM + deterministische Table-Checks
- `diagram_mermaid` → Mermaid-spezifischer Generator/Validator
- `image` → Caption/OCR-Modell + optional Bildgen-Modell (Confirm-Pfad)
- `embed_reference` → Summarizer/Extractor, keine stillen Inhaltsmutationen an externer Quelle

### 6.2 Ergebnisvertrag

AI liefert weiterhin strukturierte Responses, ergänzt um Block-Operationen:
- `append_block`
- `replace_block`
- `update_block_data`
- `reorder_blocks`
- `delete_block`
- `split_block`
- `merge_blocks`

Diese Operationen müssen undo-fähig in bestehende Trace-/Patch-Mechanik passen.

---

## 7) Governance, Sicherheit, Compliance

1. **Tenant-Isolation:** Keine formatübergreifende Cross-Tenant-Verarbeitung.  
2. **Scopes:** Connector-Zugriff minimal (least privilege), read-only in v1.  
3. **Redaction:** Gleiches Policy-Filtering wie im bestehenden Prompt-/Connector-Modell.  
4. **Legal Hold:** Quellen/Snapshots/Assets unterliegen denselben Hold-/Export-Regeln.  
5. **Audit:** Import, Refresh, OCR, Captioning, Bildgen-Confirm, Block-Änderung sind tracebar.

---

## 8) UX-Leitlinien

1. Keine neue Moduswelt: Formate erscheinen im bestehenden Artefakt-Overlay.  
2. Der Nutzer erkennt den Typ klar über `presentation.kind`/Blocktyp.  
3. Externe Quellen zeigen stets einen sichtbaren Provenance-Hinweis (Quelle, Zeit, Scope).  
4. Read-only Quellen sind klar markiert (kein versteckter Edit-Eindruck).  
5. Bildgen ist explizite Aktion mit Bestätigungsdialog.

---

## 9) API- und Datenmodell-Delta (konzeptionell)

### 9.1 APIs (konzeptionell)

- `POST /artifacts/{id}/assets/images` (upload)
- `GET /artifacts/{id}/assets`
- `POST /integrations/google-sheets/ingest` (read-only snapshot)
- `POST /integrations/google-slides/ingest` (read-only snapshot)
- `POST /artifacts/{id}/blocks/apply` (deterministische Block-Operationen)

### 9.2 Datenmodell (konzeptionell)

Erweiterung um:
- Asset-Metadaten (Bilder),
- Quellenreferenzen (`source_type`, `external_ref`, `snapshot_id`, `snapshot_at`, `refreshable`),
- Block-Payload als kanonischer Inhalt,
- Provenance je Block,
- Block-Semantikfelder (`block_role`, `block_semantic`) zur Validator-Anbindung.

### 9.3 Snapshot-Strategie (v1.1)

- Externe Ingests erzeugen immer einen identifizierbaren Snapshot (`snapshot_id`, `snapshot_at`).
- Snapshots sind standardmäßig **immutable**; Refresh erzeugt einen neuen Snapshot statt stiller Mutation.
- `refreshable` steuert, ob für eine Quelle Folge-Refreshes zulässig sind.
- Trace/Audit referenzieren immer den konkreten Snapshot, nicht nur die externe Quelle.

Hinweis: konkrete Tabellen-/Migrationsdetails folgen erst in der späteren Ticketisierung.

---

## 10) Abgrenzung zu RAG

Dieses Dokument regelt **Formatfähigkeit und Orchestrierung**.

Nicht Teil dieses Dokuments:
- Chunking-/Embedding-Strategien,
- Retrieval-Ranking-Design,
- RAG-spezifische Sprintfolgen.

Diese Themen bleiben in `docs/konzept-rag.md`.

---

## 11) Editierbarkeitsvertrag (pro Artefakt/Block)

Zur klaren Trennung von erlaubten Änderungswegen wird je Artefakt (optional feiner je Block) ein `editability`-Modus geführt:

- `direct` = direkte Bearbeitung im Workbench-Editor erlaubt.
- `indirect` = keine freie Direktbearbeitung, Änderungen nur über definierte Aktionen (z. B. „Regenerieren“, „Transformieren“, „Neu erzeugen“).
- `read_only` = nur Lesen/Referenzieren, keinerlei mutierende Aktion.

### 11.1 Kanalregeln

- **Inline-Editor:**
  - `direct`: erlaubt
  - `indirect`: gesperrt (mit Hinweis auf erlaubte Aktionen)
  - `read_only`: gesperrt
- **Chat „ändere X“:**
  - `direct`: erlaubt, führt zu `update/replace_block`
  - `indirect`: nur in zulässige Operations übersetzbar (z. B. `append_block` mit neuem Ergebnis, keine stille Source-Mutation)
  - `read_only`: nur Analyse/Summary, keine Mutation
- **Feedback/Apply:**
  - `direct`: normaler Apply-Pfad
  - `indirect`: Apply nur, wenn Zieloperation im Policy-Set erlaubt ist
  - `read_only`: Apply mutierender Patches abweisen

### 11.2 Ergebnisform bei `indirect`

Bei `indirect` werden Änderungen als **neue Artefaktversion oder neue Blöcke** erzeugt, statt Original still zu überschreiben. Beispiele:

- Aus Tabellenquelle eine neue narrativ aufbereitete Markdown-Sektion erzeugen.
- Aus Kontextblöcken eine neue Präsentation/PDF als abgeleitetes Artefakt erzeugen.

So bleiben Provenance, Undo und Audit sauber.

### 11.3 UX-Anforderungen

- Jeder Block zeigt Badge: `Direct`, `Indirect`, `Read-only`.
- Aktionen im UI sind capability-basiert gefiltert.
- Bei gesperrter Aktion: klare Begründung + zulässige Alternativen.

---

## 12) Softwarebausteine für Connectoren/Formatverarbeitung

### 12.1 Empfohlene Kernbausteine (v1)

1. **Google APIs (Drive/Sheets/Slides)**
  - Zweck: offizielle read-only Ingest-Pfade.
  - Vorteil: stabile Fachobjekte (Spreadsheet/Sheet IDs, Slides batch/objects).
  - Hinweis: OAuth-Scopes strikt read-only begrenzen.

2. **MarkItDown (Library) für universelle Ingest-Normalisierung**
  - Zweck: einheitliche Konvertierung vieler Dateiformate in Markdown/strukturierten Vorlauf.
  - Vorteil: breites Format-Set, schnell integrierbar.
  - Einschränkung: Ergebnisqualität je Format variiert; Quality-Gates nötig.

3. **python-pptx / openpyxl (gezielte Fallbacks)**
  - Zweck: robuste, deterministische Verarbeitung für PPTX/XLSX, wenn generische Konvertierung nicht reicht.
  - Vorteil: präzisere Kontrolle über Struktur/Metadaten.
  - Hinweis: openpyxl-Härtung (z. B. gegen problematische XML-Payloads) einplanen.

4. **Pandoc (optional, später)**
  - Zweck: zusätzliche Konvertierungspfade bei Spezialformaten.
  - Vorteil: sehr breite Konverter-Abdeckung.
  - Hinweis: Lizenz-/Betriebsprüfung vor produktivem Einsatz.

### 12.2 Nicht als v1-Default

- Vollautomatische Universal-Parser-Stacks mit hohem Betriebs-/Compliance-Footprint ohne klaren Bedarf.
- Externe Write-Back-Workflows (bleiben außerhalb des v1-Scope).

---

## 13) MCP-Alternativen vs. eigene Adapter

### 13.1 Einordnung

MCP eignet sich als Integrationsschicht für Toolaufrufe. Für produktive Kern-Connectoren im regulierten Umfeld gilt:

- viele MCP-Server sind community-getrieben und heterogen,
- Reifegrad, Security-Modell und SLA unterscheiden sich stark,
- daher müssen „offizielle“ und „community“-Quellen strikt getrennt bewertet werden.

### 13.2 Entscheidungsregel (v1)

**System of Record bleibt eigener Adapter-Layer.** MCP wird optional ergänzend genutzt.

- **Pfad A (präferiert, v1):** Eigene Connector-Adapter für Google + interne Dateiformate.
- **Pfad B (ergänzend):** MCP für nicht-kritische Zusatztools oder Prototyping in Sandbox.

### 13.3 Zulässige MCP-Einsatzfälle in v1

- Read-only Hilfstools ohne kritische Datenklassifikation.
- Interne, selbst gehostete MCP-Server mit geprüftem Code/Version-Pinning.
- Kein unkontrollierter Zugriff auf Tenant-segregierte Primärdaten.

### 13.4 Ausschlusskriterien für MCP in v1

- Keine unreviewten Community-Server direkt im Produktpfad.
- Keine Remote-MCP-Abhängigkeit ohne AuthN/AuthZ-, Logging- und SLA-Nachweis.
- Keine Write-Aktionen über MCP auf produktive externe Systeme.

### 13.5 Konkrete Option „MarkItDown-MCP"

`markitdown-mcp` ist als leichtgewichtige MCP-Option verfügbar (STDIO/HTTP/SSE, Tool `convert_to_markdown(uri)`).

Empfehlung für AI Workbench:
- **nicht** als primärer Produktpfad,
- **nur** als Sandbox/Tooling-Option,
- produktiv stattdessen MarkItDown-Library im eigenen Adapterdienst.

---

## 14) MCP Context Envelope (für indirect Provider)

Für indirekte Provider (z. B. `plusai`, `2slides`) wird **nicht** der rohe Graph übergeben, sondern ein standardisiertes, token-kontrolliertes Kontextpaket.

### 14.1 Warum

- Provider brauchen kuratierte, klare Inputs statt fragmentierter Rohknoten.
- Der persönliche Experte (Domainpack + Graph-Resolver) bleibt „Planner/Curator“.
- Ergebnis wird reproduzierbar, auditierbar und besser vergleichbar zwischen Providern.

### 14.2 Pipeline (v1-Pilot)

1. **Intent-Planung:** Nutzerziel in Präsentationsauftrag übersetzen (Zielgruppe, Ton, Tiefe, Zeitrahmen).
2. **Graph-Selektion:** relevante Knoten/Kanten über deterministische Regeln sammeln (Top-N + Confidence).
3. **Normalisierung:** Inhalte in wenige, stabile Bausteine verdichten (Claims, Fakten, Zahlen, Quellen).
4. **Prompt-Build:** Provider-spezifische Instruction + Kontextblöcke erzeugen.
5. **Output-Mapping:** Ergebnis als neues abgeleitetes Artefakt speichern (`format=presentation`, `mode=indirect`).

### 14.3 Mindestschema des Envelopes

```json
{
  "request": {
   "goal": "Board-Update Q2",
   "audience": "Executive",
   "language": "de",
   "length_target_slides": 10,
   "style": "klar, datenbasiert"
  },
  "context": {
   "summary": "Kernaussage in 5-8 Sätzen",
   "key_points": ["..."],
   "facts": [{"statement":"...","value":"...","unit":"..."}],
   "sources": [{"title":"...","ref":"artifact://...","confidence":0.92}],
   "constraints": ["keine vertraulichen Rohdaten", "nur freigegebene Kennzahlen"]
  },
  "output_contract": {
   "format": "presentation",
   "mode": "indirect",
   "must_include": ["Agenda", "Empfehlung", "Nächste Schritte"],
   "forbidden": ["nicht belegte Zahlen", "PII"]
  }
}
```

### 14.4 Provider-Adapter-Regel

- Ein gemeinsames internes Envelope-Schema.
- Pro Provider nur ein schlanker Adapter (`envelope -> provider_payload`).
- Kein Provider-spezifischer Fachlogik-Fork im Expertensystem.

### 14.5 Qualitätskontrollen (v1)

- **Input Gate:** Tokenlimit, Pflichtfelder, Quellenabdeckung.
- **Output Gate:** Struktur-Check (Titel/Agenda/Storyline), Halluzinations-Screening gegen `sources`.
- **Human Check:** Ergebnis immer als Draft, nie still veröffentlichen.

---

## 15) Pilot-TestSprint: Indirect Presentation MCP

Zeithorizont: **1 Woche** (kleiner Anspike)

Ziel: Minimal validieren, dass AI Workbench aus internem Graph-Kontext verlässlich Präsentations-Drafts via optionalem MCP-Provider erzeugen kann.

### 15.1 Scope

- Artefaktmodell: optionale Felder `format` und `mode`.
- Neuer Pilotpfad: `format=presentation`, `mode=indirect`.
- Persönliche Settings: `mcp_provider_primary`, `mcp_provider_secondary` mit Werten `plusai` / `2slides`.
- Orchestrierung: Primary->Secondary Fallback.
- Ergebnis: immer neues abgeleitetes Artefakt (Draft).

Nicht im Scope:
- direkte externe Writes (Slides/Sheets),
- Multi-provider-Brokering über 2 Provider hinaus,
- Auto-Sync oder Auto-Publish.

### 15.2 Tickets (klein, pilotfähig)

> **Hinweis:** Die TKT-PILOT-Bezeichnungen sind Konzept-interne Planungsnamen. TKT-PILOT-01 entspricht TKT-FMT-301 (done). Die Nachfolgearbeit liegt heute in TKT-FMT-311 bis TKT-FMT-318; davon ist TKT-FMT-311 umgesetzt, TKT-FMT-312 bis TKT-FMT-318 bleiben offene Restarbeit.

1. **TKT-PILOT-01 (→ TKT-FMT-301, done) — Artefakt-Schema erweitern**
  - Deliverable: `format` + `mode` optional in API/DB/Schema.
  - DoD: bestehende Artefakte bleiben kompatibel; `mode=indirect` persistiert korrekt.

2. **TKT-PILOT-02 — User-Settings für Provider-Wahl**
  - Deliverable: zwei umschaltbare Provider-Slots (`primary`, `secondary`).
  - DoD: Settings roundtrip via API; Defaults gesetzt (`plusai` primary, `2slides` secondary).

3. **TKT-PILOT-03 — Context Envelope Builder**
  - Deliverable: Service, der Graph-Kontext nach Kapitel 14 in Envelope-JSON überführt.
  - DoD: deterministische Ausgabe, Source-Refs enthalten, Tokenbudget eingehalten.

4. **TKT-PILOT-04 — MCP Provider Adapter + Fallback**
  - Deliverable: Adapter für `plusai` und `2slides` auf Basis eines gemeinsamen Provider-Interfaces.
  - DoD: bei Primary-Fehler automatischer Fallback; Telemetrie markiert genutzten Provider.

5. **TKT-PILOT-05 — Indirect UX + Draft-Flow**
  - Deliverable: Trigger „Präsentation erzeugen“ mit sichtbarem `indirect`-Badge und Draft-Ergebnis.
  - DoD: kein inplace overwrite; Nutzer kann Draft prüfen und manuell übernehmen.

### 15.4 Ticket-Mapping Multi-Format-Rollout (Update 7. März 2026)

| Cluster | Tickets |
|---|---|
| Foundation & Provider-Runtime | TKT-FMT-301, TKT-FMT-306, TKT-FMT-311, TKT-FMT-312, TKT-FMT-313, TKT-FMT-314, TKT-FMT-315, TKT-FMT-316, TKT-FMT-317, TKT-FMT-318 |
| Presentation Generation | TKT-FMT-321, TKT-FMT-322, TKT-FMT-323, TKT-FMT-324, TKT-FMT-325, TKT-FMT-326, TKT-FMT-327, TKT-FMT-328, TKT-FMT-329 |
| Controlled Write-Back & Security | TKT-FMT-331, TKT-FMT-332, TKT-FMT-333, TKT-FMT-334, TKT-FMT-335, TKT-FMT-336, TKT-FMT-337, TKT-FMT-338 |
| Go-Live Readiness & Domainpack Coverage | TKT-FMT-341, TKT-FMT-342, TKT-FMT-343, TKT-FMT-344, TKT-FMT-345, TKT-FMT-346, TKT-FMT-347, TKT-FMT-348, TKT-FMT-349 |
| Formatnahe UX-Ergänzungen | TKT-298, TKT-299 |

### 15.3 Messkriterien (Pilot)

- Erfolgsquote Draft-Erzeugung (Primary/Fallback getrennt).
- Mittlere Laufzeit pro Erzeugung.
- Anteil Drafts, die ohne große Nacharbeit akzeptiert werden.
- Fehlerrate pro Provider und Fehlerklasse.

---

## 16) Restfragen (für nächste Diskussionsrunde)

1. Soll `google_docs` bereits in v1 read-only mitgeführt werden oder bewusst in v1.1?  
2. Welche Bildtypen brauchen wir zusätzlich (z. B. WebP, TIFF) und mit welchen Größenlimits?  
3. Soll OCR/Captioning bei Bildern Default-on oder optional pro Tenant sein?  
4. Soll Export (Markdown/PDF/JSON/Confluence) Blocktypen 1:1 serialisieren oder partiell flatten?

---

## 17) Fazit

Die bestehende Plattform kann ohne Bruch von Markdown-only auf ein blockbasiertes Multi-Format-System erweitert werden.  
Mit read-only Connectoren (Sheets/Slides), Bildblöcken und regelbasiertem AI-Routing bleibt die Architektur kontrollierbar, auditierbar und kompatibel mit den bestehenden Governance-Prinzipien.

### Quelle: `docs/konzept-microplanning.md`

# Konzept: Mikroplanung (Execution Plan) für den persönlichen Experten

**Status:** teilumgesetzt — TKT-302/303/312/313 done, TKT-306 noch offen (Stand 9. März 2026)  
**Autor:** GA  
**Zugehörige TKTs:** TKT-302 (done: Phase A Backend), TKT-303 (done: Phase B UI), TKT-312 (done: Phase C Interaktionspunkte), TKT-313 (done: Domainpack Runtime-Subset), TKT-306 (planned: Cluster Summaries als semantische Vorbedingung)  
**Verwandte Features:** F26 (InteractionEvents-Pipeline), F46/F47 (Prompt Quick-Fixes), Phase 2 (Orchestrierung v1)  
**Verwandte Dokumente:** [`konzept-semanticnetwork.md`](konzept-semanticnetwork.md) (GraphRAG Cluster Summaries als Basis für RAG-gestützte Neighbor-Selektion, TKT-306)

---

## 1. Problemstellung

Der persönliche Experte führt heute alle Aktionen in einem einzigen LLM-Call durch: Er empfängt die Nutzerfrage, baut einen Prompt zusammen (Artefaktkontext, Nachbarn, Suche) und liefert direkt eine Antwort + Graph-Patch zurück.

Das reicht für einfache Einzelschritte, versagt aber bei:

- **Mehrstufigen Aufgaben** (z.B. „recherchiere Marktdaten, fasse sie zusammen, schreibe sie in das Strategie-Artefakt")
- **Transparenz**: Der Nutzer sieht nicht, *warum* der Experte was tut — kein sichtbarer Denkweg
- **Unterbrechbarkeit**: Es gibt keinen Punkt, an dem der Nutzer eingreifen könnte, bevor der Experte schreibt
- **Nachvollziehbarkeit für Debugging**: `plan_source: "heuristic"` im TraceEvent ist versteckt, kein UI

Das `execution_plan`-Feld in `OperationalModel` ist bereits als JSON-Nullable angelegt — bisher wird es nur an einer Stelle (`/traces/{id}/replan`) befüllt und ansonsten auf `None` gesetzt. Das Modell ist also vorbereitet, aber leer.

### 1.1 Ergebnis der kritischen Review (Diskussionszusammenfassung)

Die Review dieses Konzepts hat vier zentrale Punkte ergeben:

1. **Umsetzbarkeit:** Das Konzept ist sinnvoll, aber in v0.1 zu breit für einen sicheren ersten Rollout (zu viele Runtime-Semantiken in Phase A).
2. **Zielklarheit & Erfolgsmessung:** Ziele sind qualitativ klar, aber ohne harte KPIs nicht abnahmefähig.
3. **Best Practices:** Sichtbare Pläne sind sinnvoll, aber nur als **actionable execution plan**, nicht als freier „Reasoning Dump".
4. **Domainpack-Nutzung:** Strukturwissen ist teilweise vorhanden, wird aber für Mikroplanung noch nicht systematisch als deterministischer Input genutzt.

Konsequenz: Mikroplanung wird als **Domainpack-first, LLM-second** eingeführt.

---

## 2. Ziel

Ein **Mikroplan** ist eine leichtgewichtige, vom Experten selbst erzeugte Schrittliste, die:

1. **Vor** der eigentlichen Ausführung generiert wird (separater LLM-Call, min. Kontext)
2. Im `execution_plan`-Feld des `OperationalModel` persistiert wird
3. Im Chat-UI als kompakte „Denkschritte"-Anzeige sichtbar ist (optional ein-/ausklappbar)
4. Als Quelle für TraceEvents dient (jeder Step → ein Event)
5. Die Grundlage für zukünftige **Interaktionspunkte** bildet (Nutzer kann Step ablehnen/ändern, bevor er ausgeführt wird)

### 2.1 Nicht-Ziele (v1)

- Kein autonomer Multi-Agent-Loop.
- Keine Parallel-Ausführung von Steps in Phase A.
- Keine Freigabe eines freien Chain-of-Thought/Reasoning-Transkripts in der UI.
- Keine harte Abhängigkeit von Orchestrierungs-Frameworks.

### 2.2 Architekturprinzip

**Domainpack-first, LLM-second:**

1. Domainpack-Regeln liefern deterministische Planbausteine (Pflicht-/Optionale Inputs, Relationen, Policies).
2. LLM verfeinert nur Reihenfolge, Labels, Priorisierung und Nutzerformulierungen.
3. Sicherheits-/Policy-Entscheidungen bleiben deterministisch (nicht LLM-basiert).

---

## 3. Datenstruktur

### 3.1 `execution_plan` JSON-Schema

```json
{
  "version": 1,
  "plan_revision": 0,
  "intent_class": "context_write",
  "requires_search": true,
  "steps": [
    {
      "step_id": "s1",
      "kind": "search",
      "label": "Aktuelle Marktdaten abrufen",
      "query": "SaaS market share Europe 2025",
      "status": "planned",
      "inputs": {
        "artifact_ids": [42],
        "chunk_refs": []
      },
      "policy": {
        "search_allowed": true
      },
      "blocked_reason": null,
      "token_budget": 800,
      "result_ref": null
    },
    {
      "step_id": "s2",
      "kind": "synthesize",
      "label": "Erkenntnisse zusammenfassen",
      "depends_on": ["s1"],
      "status": "planned",
      "inputs": {
        "artifact_ids": [42],
        "chunk_refs": ["SRC:search:s1"]
      },
      "blocked_reason": null,
      "token_budget": 1200,
      "result_ref": null
    },
    {
      "step_id": "s3",
      "kind": "write",
      "label": "Marktanalyse in Artefakt schreiben",
      "target_artifact_id": 42,
      "depends_on": ["s2"],
      "status": "planned",
      "inputs": {
        "artifact_ids": [42],
        "chunk_refs": ["SRC:s2:summary"]
      },
      "policy": {
        "write_mode": "direct"
      },
      "blocked_reason": null,
      "token_budget": 2000,
      "result_ref": null
    }
  ],
  "total_token_budget": 4000,
  "plan_source": "domainpack",
  "plan_confidence": 85,
  "created_at": "2026-03-05T10:12:00Z"
}
```

#### Step-Kinds
| Kind | Beschreibung |
|------|-------------|
| `search` | Websuche (Bing/DuckDuckGo) oder Registry-Suche |
| `registry_lookup` | Direkte Registry-Abfrage (kein Web) |
| `synthesize` | Zwischen-Zusammenfassung / Excerpt-Selektion |
| `ensure_input` | Fehlende Pflicht-Inputs ermitteln/beschaffen (retrieve/create/collect) |
| `write` | LLM schreibt / verändert ein Artefakt |
| `clarify` | Experte stellt Rückfrage an den Nutzer (blockiert weiteren Flow) |
| `delegate` | Delegation an MCP-Expert (bestehendes System, TKT-148) |

#### Step-Statusübergänge
```
planned → running → done
                 ↘ blocked (blocked_reason gesetzt)
                 ↘ skipped  (manuell vom Nutzer)
                 ↘ failed
```

### 3.2 DB: OperationalModel (minimaler Aufwand)

Das Feld `execution_plan: Mapped[dict | None]` existiert bereits in `models.py:270`. Es wird nur von `None` auf das obige JSON-Objekt umgestellt.

### 3.3 Contract-Härtung (verpflichtend)

- `execution_plan.version` ist verpflichtend.
- Server validiert das Plan-JSON gegen ein festes Schema (Pydantic/JSON-Schema).
- Unbekannte `kind`- oder `status`-Werte werden abgelehnt.
- Bei Validierungsfehler: deterministischer Fallback auf Single-Step-Plan (`kind=write`, `status=planned`).

### 3.3.1 Retry-/Revision-Grenze (normativ)

- Retry wiederholt immer denselben `step_id` mit gleicher Step-Payload.
- Retry darf den Planinhalt nicht verändern.
- Planänderungen erfolgen ausschließlich via Replan (`plan_revision += 1`, TraceEvent `plan_revised`).

---

## 3.4 Domainpack-Input für Mikroplanung (neu)

Mikroplanung nutzt vorhandenes Strukturwissen der Artefakttypen als Primärquelle, insbesondere:

- Komposition / Sub-Artefakte (`child_types`)
- Input-Abhängigkeiten (`depends_on_types`)
- Alternativmengen (`requires_one_of`)
- Nebenprodukte (`produces_types`)
- Tool-/Write-Policies pro Typ

**Mapping-Prinzip:**

- `required`/`child_types` → `ensure_input` (strategy=`collect` oder `retrieve_or_create`)
- `depends_on_types` → vorgelagerter `ensure_input`-Step
- `requires_one_of` → `blocked` mit gezielter Auswahlfrage, falls nicht erfüllt
- `produces_types` → optionale `suggested_next_step`

Wichtig: Diese Planbausteine können auch für Sub-Formate/Inline-Strukturen gelten, **ohne** dass dafür zwingend ein eigener Artefakttyp erzeugt wird.

### 3.5 Token-Budget-Heuristik (normativ, v0.3)

`token_budget` wird in v1 deterministisch aus `kind` + Kontextfaktor gesetzt (nicht durch LLM geschätzt).

Referenzwerte:

- `search`: 400
- `registry_lookup`: 300
- `synthesize`: 800
- `write`: 1200
- `clarify`: 300
- `delegate`: 600

Formel:

- `token_budget = int(base[kind] * context_factor)`
- `context_factor` startet bei `1.0` und kann über einfache Heuristik erhöht werden (z. B. lange Eingabe, große Artefaktbasis).

---

## 3.6 Domainpack-Fallback-Regeln (normativ, v0.3)

Wenn für den Zieltyp keine ausreichenden Strukturfelder vorhanden sind, gilt:

- Bei `intent_class = context_write`: Minimalplan `[search? , synthesize, write]`
- Bei sonstigen Intents: Minimalplan `[write]`

`search` ist optional und folgt dem bestehenden Planning-/Search-Gate.

---

## 4. Integrationspunkte im bestehenden System

### 4.1 `planning_service.py` → `microplan_service.py`

Der heutige `planning_service.py` entscheidet nur `needs_search: bool`. Er wird um einen zweiten Endpunkt ergänzt (oder ein neues `microplan_service.py` entsteht):

```python
# app/services/microplan_service.py
def build_plan(
    user_message: str,
    intent: IntentResult,
    target_artifact: Artifact | None,
    context_snippet: str = "",
    search_available: bool = True,
) -> dict:
    """
    Erzeugt einen Mikroplan als JSON.
    Nutzt denselben LLM-Call-Pattern wie planning_service
    (temperature=0.0, timeout=10s, minimaler System-Prompt).
    Fallback: single-step plan { kind: "write" } ohne Search.
    """
```

Der `build_plan`-Call läuft **vor** dem Hauptprompt, nach Intent-Resolution und Gate-Check.

### 4.1.1 Plan-Compiler (normativ)

`build_plan` besteht in v1 aus zwei Stufen:

1. **Deterministischer Plan-Compiler** (Pflicht): erzeugt Plan-Skelett aus Intent + Domainpack-Regeln + Gate-Ergebnis.
2. **Optionaler LLM-Polish**: verbessert Labels/Query-Formulierung, darf aber Step-Struktur/Policies nicht verletzen.

Damit bleibt Domainpack-first auch in der Runtime wirksam.

### 4.2 `chat.py` — Einbaupunkt

Aktueller Flow in `chat.py` (vereinfacht):

```
1. Intent-Resolution          (IntentResolver.resolve)
2. Gate-Check                 (ContextGate)
3. OperationalModel anlegen   ← execution_plan=None  ← HIER wird execution_plan gesetzt
4. Search (wenn needed)
5. Prompt zusammenbauen       (PromptAssembler)
6. LLM-Call
7. Graph-Patch erzeugen
8. ChatMessage + TraceEvents schreiben
```

**Neuer Flow:**

```
1. Intent-Resolution
2. Gate-Check
3. [NEU] Mikroplan erzeugen   (microplan_service.build_plan)
4. OperationalModel anlegen   ← execution_plan = plan
5. [NEU] Plan in Antwort-SSE senden (event: "plan_ready", data: plan)  ← optional Phase 2
6. Steps sequenziell ausführen:
   s.kind=search   → bestehende Search-Logik (TKT-204 Smart-Excerpt)
   s.kind=synthesize → PromptAssembler.excerpt_for_step
   s.kind=write    → bestehender LLM-Hauptcall
   s.kind=delegate → bestehende MCP-Delegation (TKT-148)
7. Step-Status updaten (running/completed) → TraceEvent je Step
8. ChatMessage + finalem Graph-Patch
```

### 4.2.1 Aktivierungsgate (neu)

Mikroplanung wird in v1 **nicht bei jeder Nachricht** ausgeführt.

Aktivierung nur wenn:

- `intent_class` schreib-/strukturbezogen ist (z. B. `context_write`), und
- entweder Domainpack-Abhängigkeiten vorliegen oder ein Multi-Step-Muster erkannt wird.

Sonst: `execution_plan` als Minimalplan oder `null` (policy-gesteuert).

### 4.2.2 Plan-/Runtime-Konsistenz (normativ)

Wenn ein `execution_plan` vorhanden ist, muss jede ausgeführte Aktion:

- einem `step_id` zugeordnet werden, oder
- explizit als `unplanned_action` getraced werden.

So wird Plan-Drift sichtbar statt stillschweigend inkonsistent.

### 4.3 TraceEvents — bestehende Tabelle

Das `TraceEvent`-Modell (`trace_events`) bekommt neue `event_type`-Werte:

| event_type | payload |
|-----------|---------|
| `plan_created` | `{plan_version, step_count, plan_source}` |
| `step_started` | `{step_id, kind, label, token_budget}` |
| `step_completed` | `{step_id, kind, duration_ms, tokens_used}` |
| `step_blocked` | `{step_id, blocked_reason}` |
| `step_skipped` | `{step_id, skipped_by: "user"\|"gate"}` |
| `plan_revised` | `{reason: "user_feedback"\|"policy"\|"system", previous_plan_ref}` |
| `unplanned_action` | `{action_kind, reason, mapped_step_id?: null}` |

Kein DB-Schema-Aufwand, nur neue String-Konstanten.

### 4.3.1 Failure-/Retry-Politik (neu, normativ)

Für jeden Step-Kind müssen Regeln definiert sein:

- `timeout_ms`
- `max_retries`
- `retryable_error_codes`
- `fallback_action`

Ohne diese Angaben gilt: kein Retry, sofort `failed` + TraceEvent.

### 4.4 API-Response

`POST /sessions/{id}/messages` gibt heute zurück:
```json
{
  "assistant_message": {...},
  "graph_patch": {...},
  "trace_id": "...",
  "op_id": 42
}
```

Ergänzung (non-breaking, alle Felder optional):
```json
{
  "assistant_message": {...},
  "graph_patch": {...},
  "trace_id": "...",
  "op_id": 42,
  "execution_plan": { "steps": [...], "plan_source": "llm" }
}
```

### 4.5 Frontend — ChatEntry + PlanSteps-Komponente

`ChatEntry` in `api.ts` bekommt:
```ts
execution_plan?: {
  steps: PlanStep[];
  plan_source: "domainpack" | "llm" | "fallback";
};
```

Neue Komponente `PlanSteps.tsx` (kollapsibel, ähnlich wie Research-Quellen):
- Zeigt Steps als grau/grüne Zeile mit Icon je Kind (`🔍 search`, `✍️ write`, `🔗 delegate`)
- Planned-Steps grau, done grün, blocked rot mit `blocked_reason`-Tooltip
- Standardmäßig zugeklappt, `▸ 3 Denkschritte` als Toggle-Label
- 1-Step-Minimalplan wird nicht als volle Planbox gerendert (nur kompakter Hinweis „Direkte Ausführung“ oder ausgeblendet, per UI-Policy)

UI-Grundsatz: Es werden **Ausführungsschritte** gezeigt, keine internen Modell-Gedankengänge.

---

## 5. Phasen (geschärft)

### Phase A — Plan Envelope, Backend only (1 Sprint, ~M)
- `microplan_service.py` mit Domainpack-first Step-Ableitung + Fallback auf Single-Step
- `execution_plan` in `OperationalModel` befüllen (read-only Plan, keine vollständige Step-Engine)
- TraceEvents: mindestens `plan_created`
- Optional API-Feld `execution_plan`
- Tests: Schema-Validität, Fallback, Plan-Persistenz

### Phase B — Frontend sichtbar, read-only (1 Sprint, ~M)
- `PlanSteps.tsx` als kollapsible Zeile unterhalb der Expertenantwort
- Hydration aus `execution_plan` im History-Response
- 1-Step-Minimalplan: reduzierte Darstellung („Direkte Ausführung")
- Tests: Snapshot-Tests, collapsed/expanded State

### Phase C — Interaktionspunkte & Step-Lifecycle (1 Sprint, ~L)
- `clarify`-Steps: Chat blockiert, Nutzer beantwortet Rückfrage → Plan setzt sich fort
- `step_skip`-Button: Nutzer kann planned Step mit einem Klick überspringen
- Gate-Integration: `blocked_reason` von Step wird per `PATCH /operations/{id}/steps/{step_id}` gesetzt
- einfacher Replanning-Trigger bei Nutzerkorrektur (`needs_replan=true`) + TraceEvent `plan_revised`

### Phase D — kontrollierte Runtime-Ausführung (optional, nach KPI-Check)
- Sequenzielle Step-Ausführung mit klaren Retry-/Timeout-Regeln
- Rollout nur bei erfüllten KPIs aus §6.1

---

## 6. Erfolgskriterien und offene Fragen

### 6.1 Erfolgsparameter (DoD-übergreifend)

Minimal zu messen:

- `plan_generation_latency_ms` (p50/p95)
- `plan_fallback_rate`
- `plan_schema_error_rate`
- `step_block_rate` (pro kind)
- `user_override_rate` (ab Phase C)
- Qualitätsgewinn ggü. Baseline (z. B. weniger fehlende Pflichtbestandteile)
- `search_execution_alignment_rate` (Anteil Pläne mit Search-Step, bei denen Search tatsächlich ausgeführt und referenziert wurde)
- `clarify_before_write_rate` (bei Multi-Step-Fällen)

Rollout-Gate (Vorschlag):

- p95 Plan-Generierung ≤ 1800 ms (Target), ≤ 2000 ms (Hard Gate)
- Fallback-Rate < 10 %
- Keine kritischen Policy-Verstöße im Pilot

### 6.2 Offene Fragen

1. **Latenz**: Der Mikroplan-LLM-Call kostet ~1–2s. Ist das akzeptabel, oder soll er nur bei `intent_class: "context_write"` + mehrstufigem Muster ausgelöst werden?
2. **Token-Budget-Herkunft**: Feintuning der Heuristik (Basiswerte und Kontextfaktor) je Domainpack/Intent.
3. **Plan bei einfachen Fragen**: finale UI-Policy, ob 1-Step-Minimalplan als „Direkte Ausführung“ gezeigt oder vollständig ausgeblendet wird.
4. **Parallelisierung**: Step-Parallelität (z.B. zwei parallele Suchen) ist in v1 nicht vorgesehen. Lohnt sich ein `parallel_group`-Feld?
5. **Persistenz des laufenden Step-Status**: Wird der Plan in der DB live aktualisiert (Step auf `running` setzen), oder nur der Endzustand geschrieben? Live-Updates brauchen PATCH-Endpunkt.
6. **Domainpack-Reifegrad**: Reichen vorhandene Felder je Pack aus, oder brauchen wir ein explizites Runtime-Subset (`required_components`, `optional_components`, `alternative_sets`) für deterministische Planableitung?

---

## 7. Ticket-Vorschlag

**TKT-302 — Mikroplanung Phase A: Plan Envelope + Domainpack-first Mapping**
- Prio: P2, Sprint 3.8, Estimate: M
- Abhängigkeiten: TKT-044 (OperationalModel), TKT-148 (MCP-Delegation), TKT-151 (Planning Service), TKT-202/203 (Prompt Quick-Fixes)
- DoD:
  - [ ] `microplan_service.build_plan()` implementiert, Fallback auf Single-Step-Write
  - [ ] Domainpack-first Ableitung für Mindestfelder (`child/dependency/alternative`)
  - [ ] deterministischer Plan-Compiler + optionaler LLM-Polish umgesetzt
  - [ ] `execution_plan` JSON wird serverseitig validiert (versioniertes Schema)
  - [ ] Step-Felder `inputs` und `plan_revision` im Contract berücksichtigt
  - [ ] `execution_plan` in `OperationalModel` persistiert
  - [ ] `plan_created` und `unplanned_action` TraceEvents werden geschrieben
  - [ ] KPI-Erfassung (`latency`, `fallback_rate`, `schema_error_rate`) aktiv
  - [ ] KPI-Erfassung für Outcome-Metriken (`search_execution_alignment_rate`, `clarify_before_write_rate`) aktiv
  - [ ] Tests: Schema, Persistenz, Fallback, Domainpack-Mapping-Grundfälle

**TKT-303 — Mikroplanung Phase B: PlanSteps-UI im Chat**
- Prio: P2, Sprint 3.9, Estimate: M
- Abhängigkeiten: TKT-302
- DoD:
  - [ ] `PlanSteps.tsx` kollapsibel, Icon je Step-Kind
  - [ ] Step-Status farbcodiert (planned/done/blocked)
  - [ ] History-Hydration korrekt
  - [ ] Snapshot-Tests

**TKT-313 — Domainpack Runtime-Subset für Planableitung**
- Prio: P2, Sprint 3.8, Estimate: M
- Ziel: explizite, maschinenstabile Felder für Mikroplanung ohne Typ-Inflation
- DoD:
  - [ ] Runtime-Felder definiert (`required_components`, `optional_components`, `alternative_sets`)
  - [ ] Compiler-/Schema-Validation ergänzt
  - [ ] Rückwärtskompatibler Fallback von bestehenden Feldern dokumentiert

---

## 5. Kollaboration, Sharing & Betriebsregeln

Dieser Block bündelt die vollständigen Festlegungen zu Permalinks, Share-Tokens, Gast-Invite und Domain-Mapping.

### Quelle: `docs/konzept-sharing.md`

# Konzept: Sharing, Permalinks & Kollaboration

**Status:** done  
**Datum:** 9. März 2026 (Konzept- und Ticketstand synchronisiert)  
**Entscheidungen:** vollständig (alle Fragen diskutiert und beantwortet)

**Zugehörige TKTs:** TKT-314 (done: UUID-Permalinks + React Router), TKT-315 (done: Share-Tokens), TKT-316 (done: Gast-Invite), TKT-317 (done: Domain-Mapping)

**Sprints:** SPRINT-3.10 (A+B, done) → SPRINT-3.11 (C, done) → SPRINT-3.12 (D+E, done)

---

## Ausgangslage

Die App ist heute eine vollständig URL-lose SPA. Navigationszustand (Workspace, Graph, Artifact) lebt ausschließlich im Zustand-Store (Zustand/localStorage). Die Tenant-Grenze ist hart; Sharing ist nur über Workspace-Rollen möglich, setzt aber voraus, dass der Zielbenutzer bereits im Tenant existiert.

---

## Stufe A+B — UUID-Permalinks + URL-Sync *(Sprint +1 = Phase-2-Start für public_id)*

> konzept.md §9.3 hat `*.public_id` für Phase 2 vorgesehen. Sprint +1 ist der bewusste Eintritt in Phase 2 für dieses Feature — konform mit der dort beschriebenen Migrationsrichtung.

### Entscheidungen
- **Reihenfolge:** Erst UUIDs einführen (Stufe B), dann URL-Sync (Stufe A) — saubere Basis, kein spätes Format-Breaking
- **URL-Format:** React Router, echte Pfade — keine Hash-URLs; Basis für `/view/:token` und `/invite/:token`
- **Scope:** Nur `Artifact` und `Graph` bekommen `public_id`; Workspace und Node vorerst nicht
- **URL-Schema:**
  ```
  /g/{graph-uuid}              → Graph direkt öffnen (auth required)
  /g/{graph-uuid}/a/{art-uuid} → Graph + Artifact fokussiert
  /a/{artifact-uuid}           → Artifact direkt (Graph wird inferiert)
  ```
- Zustand-Store initialisiert sich beim App-Start aus URL-Params; Navigation schreibt `pushState`

### Datenmodell
```sql
ALTER TABLE artifacts ADD COLUMN public_id UUID UNIQUE NOT NULL DEFAULT gen_random_uuid();
ALTER TABLE graphs    ADD COLUMN public_id UUID UNIQUE NOT NULL DEFAULT gen_random_uuid();
```

### Neue API-Routen
```
GET /a/{public_id}   → Artifact-Metadaten + Node (auth required)
GET /g/{public_id}   → Graph-View (auth required)
```

### Technisches
- React Router v6 einführen; App-Shell und Auth-Guard anpassen
- nginx / Dockerfile: `try_files $uri $uri/ /index.html` für Catch-All

### Aufwand
3–4 Tage (Migration + React Router + URL-Sync im Store)

---

## Stufe C — Read-only Share-Tokens *(Sprint +2)*

> **`variant_id`-Scope:** Share-Tokens, Invite-Links und Domain-Mappings (Stufen C–E) sind bewusst **variant-unabhängig** und gelten tenant-weit. Begründung: Ein geteilter Link muss für externe Empfänger ohne Wissen über Varianten funktionieren. Diese drei Tabellen weichen damit explizit von der allgemeinen `variant_id`-Konvention aus konzept.md §9.1 ab.

### Viraler Loop
```
Teilen → /view/{token} anonym lesen (kein Account nötig)
       → "Mitarbeiten" klicken
       → Registrierung → eigener Tenant + Viewer-Rolle im Sender-Workspace
```

### Entscheidungen
- **Scopes:** `body` | `context` | `full` — kein Chat-Sharing; verfügbare Scopes hängen vom Zielobjekt ab (Artefakt vs. Graph, Details → §UX-Integration)
- **Default-Scope:** `body` für Artefakte, `context` für Graphen
- **Ablauf-Policy:** Tenant-Admin konfiguriert Maximum via `settings_json.share_max_days` (Default-Maximum: 90 Tage); Benutzer wählt Dauer ≤ Tenant-Maximum; Ablauf ist Pflicht (kein "unbegrenzt")

| Scope | Artefakt | Graph |
|---|---|---|
| `body` | Titel + Body-Text | — |
| `context` | body + Kontext-Markdown | Struktur + Node-Titel |
| `full` | context + Metadaten (Typ, Status, Tags) | context + Node-Bodies |

### Datenmodell
```sql
CREATE TABLE artifact_shares (
    id          SERIAL PRIMARY KEY,
    token       VARCHAR(64) UNIQUE NOT NULL,   -- secrets.token_urlsafe(48)
    tenant_id   INTEGER NOT NULL,
    artifact_id INTEGER REFERENCES artifacts(id) ON DELETE CASCADE,
    graph_id    INTEGER REFERENCES graphs(id) ON DELETE CASCADE,
    scope       VARCHAR(20) NOT NULL CHECK (scope IN ('body','context','full')),
    expires_at  TIMESTAMP NOT NULL,            -- immer gesetzt, Pflicht
    created_by  INTEGER REFERENCES users(id),
    revoked_at  TIMESTAMP,
    view_count  INTEGER DEFAULT 0,
    created_at  TIMESTAMP DEFAULT now()
);
```

### API-Routen
```
POST   /share            → Token erzeugen (auth: editor+)
GET    /share/{token}    → Inhalt abrufen (kein Auth, rate-limited)
DELETE /share/{token}    → Widerrufen (auth: creator oder workspace_admin)
GET    /share            → Eigene aktive Shares (auth required)
```

### Frontend
- Route `/view/:token` — außerhalb Auth-Guard, minimales Read-only-Layout
- "Teilen"-Button im Artifact-Panel → Share-Dialog (Scope-Auswahl, Laufzeit-Slider, Link + Copy-Button)
- Share-Dialog zeigt: Scope-Badge, Ablaufdatum, View-Count, Widerrufen-Button

### Sicherheit
- Token nie in Logs (analog zu `mcp_secrets` api_key-Handling)
- Rate-Limit auf `GET /share/{token}` (60 req/min pro IP)
- `scope='full'` zeigt keine internen IDs, keine Tenant-Metadaten

### Aufwand
4–5 Tage (Migration + Backend + Frontend View-Route + Share-Dialog)

---

## Stufe D — Gast-Invite mit optionalem E-Mail-Versand *(Sprint +3)*

> **Abgrenzung zu `invites` (konzept.md §9.1):** Die bestehende `invites`-Tabelle ist für **Tenant-Onboarding** gedacht (jemanden in einen Tenant holen, ohne Workspace-Bezug). `guest_invites` hier ist **Workspace-scoped** (Kollaboration in einem bestimmten Workspace) und ergänzt `invites` um `workspace_id`, `max_uses` (Team-Links) und `use_count`. Beide Tabellen koexistieren mit getrenntem Scope.

### Entscheidungen
- **SMTP:** Optional, konfigurierbar via `tenant.settings_json.smtp` (analog zu WebSearch-Credentials)
- **Credential-Scope:** `user` | `tenant` | `public` — gleiche Semantik wie WebSearch
- **Fallback ohne SMTP:** Invite-Link wird in der UI angezeigt zum manuellen Versand (Slack, E-Mail-Client)
- **Wer kann einladen:** Benutzer mit `manage_roles`-Capability
- **Registrierungs-Ergebnis:** Neuer Benutzer bekommt eigenen Tenant (Single-User) + automatisch `WorkspaceRole viewer` im einladenden Workspace

### Flow
1. Tenant-Admin erstellt Invite → `guest_invites`-Eintrag + Token
2. Optional: SMTP-Versand wenn konfiguriert; sonst Link-Anzeige in der UI
3. Empfänger öffnet `/invite/:token`
4. Registrierung (oder Login falls Account vorhanden)
5. Ergebnis: eigener Tenant + `WorkspaceRole viewer` im einladenden Workspace

### Datenmodell
```sql
CREATE TABLE guest_invites (
    id            SERIAL PRIMARY KEY,
    tenant_id     INTEGER NOT NULL,
    workspace_id  INTEGER NOT NULL,
    email         VARCHAR(255),               -- optional; leer = offener Team-Link
    role          VARCHAR(50) DEFAULT 'viewer',
    invite_token  VARCHAR(64) UNIQUE NOT NULL,
    expires_at    TIMESTAMP NOT NULL,
    max_uses      INTEGER DEFAULT 1,          -- 1 = Einzel-Invite, >1 = Team-Link
    use_count     INTEGER DEFAULT 0,
    accepted_at   TIMESTAMP,
    created_by    INTEGER REFERENCES users(id),
    created_at    TIMESTAMP DEFAULT now()
);
```

### Aufwand
5–6 Tage (Migration + Backend + optionaler SMTP-Service + Frontend Invite-Flow)

---

## Stufe E — Tenant-Membership-Modell & Domain-Mapping *(Sprint +3, parallel zu D)*

### Drei Mechanismen für Tenant-Mitgliedschaft

#### Mechanismus 1 — Invite-Link (siehe Stufe D)
Tenant-Admin erstellt Link → Empfänger registriert sich → landet im einladenden Workspace als Viewer.

#### Mechanismus 2 — Domain → Tenant mit `auto_assign`
Tenant-Admin konfiguriert Domains; pro Domain ein `auto_assign`-Flag:

| auto_assign | Verhalten |
|---|---|
| `true` | Alle neuen `@domain`-Registrierungen landen automatisch in diesem Tenant |
| `false` | Domain als Zuordnungshilfe bei manuellem Invite; kein Auto-Join |

**Generische Domains** (`gmail.com`, `outlook.com`, `web.de` etc.) → kein Tenant-Auto-Assign; Benutzer erhält einen **Single-User-Tenant** (entspricht `plan = 'trial'` in konzept.md §5.3).  
Eine Domain kann nur einem Tenant zugeordnet sein (UNIQUE-Constraint).  
Domain-Zuordnung wird durch Tenant-Admin oder Superadmin konfiguriert — nie automatisch aus einer Registrierung.

```sql
CREATE TABLE tenant_domains (
    id          SERIAL PRIMARY KEY,
    tenant_id   INTEGER REFERENCES tenants(id) ON DELETE CASCADE,
    domain      VARCHAR(255) NOT NULL,
    auto_assign BOOLEAN DEFAULT false,
    added_by    INTEGER REFERENCES users(id),
    created_at  TIMESTAMP DEFAULT now(),
    UNIQUE (domain)
);
```

**Registrierungs-Logik:**
```python
domain = email.split("@")[1]
if domain not in FREEMAIL_BLOCKLIST:
    mapping = db.query(TenantDomain).filter_by(domain=domain, auto_assign=True).first()
    if mapping:
        user.tenant_id = mapping.tenant_id      # Auto-Join
    else:
        user.tenant_id = create_single_user_tenant(email)
else:
    user.tenant_id = create_single_user_tenant(email)  # gmail etc.
```

#### Mechanismus 3 — Tenant-Wechsel durch Superadmin
`PATCH /superadmin/users/{user_id}/tenant` — verschiebt Benutzer in anderen Tenant. Alle Workspace-Rollen im alten Tenant bleiben erhalten (archiviert); im neuen Tenant startet der Benutzer ohne Rollen.

### API-Routen (Stufe E)
```
GET    /admin/tenant-domains/{tenant_id}
POST   /admin/tenant-domains/{tenant_id}
PATCH  /admin/tenant-domains/{tenant_id}/{domain_id}   → auto_assign togglen
DELETE /admin/tenant-domains/{tenant_id}/{domain_id}
PATCH  /superadmin/users/{user_id}/tenant
```

### Aufwand
3–4 Tage (Migration + Backend + Admin-UI)

---

## Gesamtübersicht: Registrierungs-Szenarien

```
Neuer Benutzer kommt über...
│
├── /view/{share-token}  (anonym gelesen)
│   └── klickt "Mitarbeiten"
│       └── Registrierung → eigener Tenant (plan=trial) + viewer im Sender-Workspace
│
├── /invite/{invite-token}  [guest_invites, workspace-scoped]
│   └── Registrierung → viewer im einladenden Workspace (+ eigener Tenant plan=trial)
│
├── Tenant-Onboarding-Invite  [invites, tenant-scoped, konzept.md §9.1]
│   └── Registrierung → direkt in vorhandenen Tenant aufgenommen
│
└── Normales Signup
    ├── @gmail.com / Freemail → Single-User-Tenant (plan=trial)
    ├── @firma.de (auto_assign=true)  → Tenant "Firma GmbH" (plan=enterprise, auto)
    └── @firma.de (auto_assign=false) → Single-User-Tenant (plan=trial, bis manuell zugewiesen)
```

---

## UX-Integration

### Einstiegspunkte

Share wird **nicht** als eigener Screen oder Tab eingeführt. Es gibt einen kontextuellen Einstiegspunkt über das Kontextmenü — kein eigenes Icon in Toolbar oder Sidepanel:

#### 1 — Kontextmenü im Graphen (Rechtsklick)

**Artefakt-Node** (Rechtsklick auf Node im aktiven Graphen):
```
├── Bearbeiten
├── Freigeben
├── ─────────────────
├── 🔗 Teilen...        → teilt dieses Artefakt  (/a/{uuid})
└── Als Fokus setzen
```

**Graph** (Rechtsklick auf Graph in der Workbench-Liste oder auf Canvas-Hintergrund):
```
├── Öffnen
├── Umbenennen
├── ─────────────────
├── 🔗 Teilen...        → teilt diesen Graph  (/g/{uuid})
└── Löschen
```

Der Eintrag erscheint nur wenn das Objekt einen `public_id` hat (Stufe A+B Voraussetzung). Bei Stufe A+B (URL-only, kein Token) ersetzt `Teilen...` sich durch `Link kopieren` — kein Popover, direkter Clipboard-Copy + Toast.

### `<SharePopover>` — Komponente

Kleines Popover, das sich direkt am Kontextmenü-Eintrag verankert (nicht zentriert, kein Modal):

```
┌────────────────────────────────┐
│  Scope                         │
│  ○ Titel & Text               │  (nur Artefakt)
│  ○ + Kontext                  │
│  ○ Vollständig                 │
│                                │
│  Ablauf       [ 30 Tage  ▾ ]  │
│                                │
│  [   Link kopieren   ]         │
└────────────────────────────────┘
```

- Copy-Button wechselt für 2 s zu `✓ Kopiert`, schließt dann automatisch
- Schließt bei Klick außerhalb
- Scope-Optionen abhängig vom Zielobjekt (Artefakt vs. Graph, siehe unten)

### Scope-Matrix nach Zielobjekt

| Scope | Artefakt | Graph |
|---|---|---|
| `body` | ✓ Titel + Body-Text | — (nicht angeboten) |
| `context` | ✓ body + Kontext-MD | ✓ Graph-Struktur + Node-Titel |
| `full` | ✓ context + Metadaten (Typ, Status, Tags) | ✓ context + Node-Bodies |

**Default-Scope:** `body` für Artefakte, `context` für Graphen.

### `/view/:token` — Read-only-Ansicht

Außerhalb des Auth-Guards, eigenes minimales Layout:

```
┌──────────────────────────────────────────────────┐
│  [Logo]                                          │
│                                                  │
│  Strategie-Outline                               │
│  ──────────────────                              │
│  [Artefakt-Inhalt gemäß Scope...]                │
│                                                  │
│  ────────────────────────────────────────────    │
│  [ Mitarbeiten → ]        Geteilt von: Lea W.   │
└──────────────────────────────────────────────────┘
```

- Kein Chat, kein Nav, keine Sidebar
- Einziger CTA: `Mitarbeiten →` → führt zu Register/Login → viraler Loop
- `Geteilt von:` zeigt Vorname + Nachname-Initial des Share-Erstellers
- Keine internen IDs, keine Tenant-Metadaten sichtbar

---

## Roadmap

| Sprint | Stufe | Kern-Deliverable |
|---|---|---|
| +1 | A+B | UUID-Spalten, Alembic-Migration, React Router, Deep Links, URL-Sync |
| +2 | C | Share-Token, `/view/:token`, Share-Dialog im Frontend, viraler Loop |
| +3 | D+E | Gast-Invite, SMTP-Config, Domain→Tenant-Mapping, auto_assign, Superadmin Tenant-Wechsel |
| +4 | — | SMTP-Verifikation (optional), Freemail-Blocklist-Pflege, Analytics auf Share-Token |

---

## Offene technische Punkte

- **Freemail-Blocklist:** Statische Liste im Code, per Config (`settings_json` oder `.env`) erweiterbar — kein externer Service
- **React Router v6:** App-Shell-Refactor + Auth-Guard als Layout-Route; geschätzt 1 Tag extra
- **nginx Catch-All:** `try_files $uri $uri/ /index.html` im Dockerfile ergänzen
- **Token-Entropie:** `secrets.token_urlsafe(48)` → 64 Zeichen, 288 Bit — ausreichend für Share- und Invite-Tokens

