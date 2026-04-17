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

