# Konzept — Dynamisches, gesteuertes LLM-Routing

Stand: 16. März 2026

## 1) Zielbild

AI Workbench erhält ein tenantfähiges LLM-Routing-System, das die Auswahl des konkret genutzten Modells zur Laufzeit dynamisch trifft, aber innerhalb klarer, administrierbarer Regeln.

Ziel ist nicht freie oder zufällige Modellwahl, sondern eine kontrollierte Auswahl aus erlaubten Kandidaten entlang von vier Kernkriterien:

- Kosten
- Qualität
- Größe des Requests und der erwarteten Antwort
- Vertraulichkeit

Zusätzlich müssen Tenant-spezifische Vorgaben, verfügbare Provider, Budgets, technische Eignung und Ausfallsicherheit berücksichtigt werden.

Das Zielsystem soll drei Eigenschaften gleichzeitig erfüllen:

1. dynamisch genug für gute Kosten-, Qualitäts- und Lastentscheidungen
2. strikt genug für Compliance, Vertraulichkeit und Tenant-Governance
3. transparent genug, damit Entscheidungen nachvollziehbar, auditierbar und administrierbar sind

## 2) Problem des aktuellen Stands

Der aktuelle Stand in AI Workbench ist funktional, aber konzeptionell begrenzt:

- Es gibt nur wenige bekannte LLM-Provider.
- Routingregeln liegen überwiegend im Backend-Code.
- Benutzer können nur sehr begrenzt Einfluss nehmen.
- Tenant-spezifische LLM-Policies sind noch nicht als echtes Policy-Modell ausgebaut.
- Es gibt keine frei pflegbare Zuordnung von Aufgabe, Vertraulichkeit, Budget und Modellfamilie.

Dadurch entstehen vier Nachteile:

1. geringe Tenant-Konfigurierbarkeit
2. hohe Abhängigkeit von Entwicklerregeln
3. eingeschränkte Nachvollziehbarkeit für Admins
4. erschwerte Erweiterung auf neue Modelle, Provider und Betriebsformen

## 3) Leitprinzipien

### 3.1 Policy vor Score

Harte Sicherheits-, Budget- und Eignungsregeln filtern Kandidaten zuerst.

Erst danach darf eine dynamische Auswahl oder Gewichtung stattfinden.

Begründung:

- Vertraulichkeit ist kein weicher Optimierungsfaktor.
- Ein Modell ohne ausreichendes Kontextfenster ist nicht nur schlechter, sondern unzulässig.
- Ein Modell außerhalb des Tenant-Budgets darf nicht über Score-Optimierung doch gewählt werden.

### 3.2 Task-Fit statt globalem Qualitätswert

Qualität muss aufgabenbezogen betrachtet werden, nicht als universeller Score.

Ein Modell kann stark sein für:

- Umformulieren und Überarbeiten
- strukturierte Extraktion
- komplexes Reasoning
- Recherche-Zusammenfassung
- Long-Context-Drafting

Es soll deshalb keine globale Kennzahl geben wie "bestes Modell", sondern Qualitätsprofile pro Task-Typ.

### 3.3 Tenant-Governance vor Benutzerfreiheit

Benutzer dürfen Wünsche äußern, aber nicht gegen Tenant-Regeln, Datenschutz oder Kostenkontrolle arbeiten.

Die Override-Reihenfolge ist:

1. Sicherheits- und Compliance-Regeln
2. Tenant-Allowlist und Tenant-Budget
3. Task-Profil-Regeln
4. Benutzerwunsch
5. dynamische Auswahl innerhalb der zulässigen Kandidaten

### 3.4 Erklärbarkeit ist Pflicht

Jede Routingentscheidung muss für Admin und Betrieb erklärbar sein.

Das System muss nicht nur speichern, welches Modell gewählt wurde, sondern auch:

- welche Kandidaten ausgeschlossen wurden
- nach welchen Regeln ausgeschlossen wurde
- welche Kandidaten verblieben
- warum der Gewinner gewählt wurde
- ob und warum degradiert oder blockiert wurde

### 3.5 Fallbacks sind Teil des Designs

Fallbacks sind keine Ausnahmebehandlung am Rand, sondern ein expliziter Teil des Routing-Modells.

Fallbacks müssen:

- tenantkonform bleiben
- vertraulichkeitskonform bleiben
- größenkonform bleiben
- klar vom Primärpfad getrennt dokumentiert sein

## 4) Vergleichbare Best-Practice-Muster

Aus vergleichbaren Systemen lassen sich folgende Muster ableiten:

### 4.1 Gateway-/Router-Systeme

Systeme wie LiteLLM zeigen als Best Practice:

- Modellgruppen statt starrer Einzelmodellbindung
- Routing-Strategien für Kosten, Latenz, Auslastung und Durchsatz
- Health-Checks, Cooldowns und Retries auf Deployment-Ebene
- Pre-Call-Checks für Kontextfenster, Region und Features
- zentrale Observability und Kostenmessung

### 4.2 Provider-Routing-Systeme

Systeme wie OpenRouter zeigen:

- harte Filter wie Datenpolicy, ZDR, Allowlist, Preisobergrenzen, Parameter-Support
- weiche Präferenzen wie bevorzugte Latenz oder Durchsatz
- Provider-Reihenfolge und Fallbacks als explizite Request- oder Account-Policies
- Trennung zwischen Ausschluss und Priorisierung

### 4.3 Multitenant-Betrieb

Leitfäden wie Microsofts Multitenancy-Ansatz für Azure OpenAI zeigen:

- tenantbezogene Isolation darf nicht allein dem Provider überlassen werden
- gemeinsame und dedizierte Deployments müssen bewusst kombiniert werden
- Kosten, Quoten und Tenant-Zugriff müssen in der Anwendung selbst kontrolliert werden
- Tenant-spezifische Modell- und Residency-Anforderungen brauchen ein explizites Zuordnungsmodell

## 5) Zielarchitektur

Das Zielbild besteht aus fünf Bausteinen:

1. Modellkatalog
2. Task-Profile
3. Tenant-Policies
4. Routing-Engine
5. Observability und Audit

## 6) Modellkatalog

Der Modellkatalog ist die zentrale, plattformweite Beschreibung aller nutzbaren LLM-Kandidaten.

Ein Katalogeintrag beschreibt nicht nur einen Provider, sondern eine tatsächlich routbare Modellinstanz oder Modellgruppe.

### 6.1 Mindestfelder pro Modellkandidat

- model_id
- provider_id
- provider_type
- model_family
- model_version
- deployment_scope
- enabled
- health_state
- supported_regions
- confidentiality_class
- input_context_tokens_max
- output_tokens_max
- supports_tools
- supports_json_mode
- supports_structured_output
- supports_streaming
- estimated_cost_input_per_million
- estimated_cost_output_per_million
- latency_profile
- throughput_profile
- quality_profile_by_task
- availability_profile

### 6.2 Vertraulichkeitsklassen

Jeder Kandidat erhält eine klar definierte Vertraulichkeitsklasse, zum Beispiel:

- public_allowed
- internal_allowed
- confidential_allowed
- private_allowed

Ein lokal oder tenantdediziert betriebenes Modell kann `private_allowed` sein.
Ein externer Provider mit Zero-Data-Retention kann `confidential_allowed` sein.
Ein normaler externer Shared-Provider kann eventuell nur `internal_allowed` sein.

### 6.3 Qualitätsprofil statt Einheitswert

Qualität wird pro Task-Typ bewertet, zum Beispiel auf einer normierten Skala von 0 bis 100:

- rewrite
- reasoning
- long_context_drafting
- summarization
- extraction
- research_synthesis
- coding

Diese Werte sind zunächst kuratierte Plattformwerte und können später mit empirischer Evaluation angereichert werden.

## 7) Task-Profile

Ein Task-Profil beschreibt eine fachliche oder technische Klasse von Anfragen.

Es ist die zentrale Brücke zwischen Produkt-Use-Case und Routing.

### 7.1 Beispielhafte Task-Profile

- chat_default
- rewrite
- artifact_draft
- long_context_rewrite
- structured_extraction
- research_synthesis
- legal_sensitive
- hr_sensitive
- bulk_analysis

### 7.2 Inhalte eines Task-Profils

- gewünschtes Qualitätsniveau
- erwartete typische Input-Größe
- erwartete typische Output-Größe
- benötigte Features
- Standardgewichte für Kosten, Qualität und Geschwindigkeit
- erlaubte oder bevorzugte Modellfamilien
- Default-Fallback-Klasse

### 7.3 Warum Task-Profile wichtig sind

Sie verhindern, dass Routing nur zwischen allgemeinen Modellen stattfindet.

Stattdessen wählt das System Modelle passend zur konkreten Aufgabe.

Beispiel:

- `rewrite` darf auf hohe Schreibqualität optimieren
- `structured_extraction` darf JSON-Fähigkeit und Verlässlichkeit priorisieren
- `long_context_drafting` darf Kontextfenster als harte Zulassung verlangen

## 8) Tenant-Policy-Modell

Tenant-Policies definieren den steuerbaren Rahmen, innerhalb dessen Routing stattfinden darf.

Das ist die zentrale Erweiterung gegenüber dem heutigen Stand.

### 8.1 Tenant-Policy-Ebenen

Ein Tenant kann Policies auf mehreren Ebenen erhalten:

- Tenant-weit
- optional varianten- oder workspacebezogen
- optional pro Task-Profil

### 8.2 Inhalte einer Tenant-Policy

- erlaubte Provider
- erlaubte Modelle oder Modellgruppen
- ausgeschlossene Provider oder Modelle
- Vertraulichkeitsregeln
- bevorzugte Regionen oder Residency-Anforderungen
- Budgetgrenzen pro Tag, Monat oder Request
- Standard-Service-Tier
- Premium-Freigaben
- bevorzugte Kosten- oder Qualitätsstrategie
- Fallback-Erlaubnis
- Prioritäten pro Task-Profil

### 8.3 Beispielhafte Tenant-Regeln

- Für `private` nur lokale oder tenantdedizierte Modelle
- Für `research_synthesis` sind externe Modelle mit hoher Qualität erlaubt
- Für `rewrite` maximal mittlere Kosten pro Request
- Für Trial-Tenants kein Premium und keine High-Cost-Modelle
- Für Enterprise-Tenant A nur EU-Region
- Für Tenant B ist Claude für `legal_sensitive` erlaubt, für andere Tasks aber nicht notwendig

## 9) Die vier Kernkriterien im Zielsystem

### 9.1 Kosten

Kosten dürfen nicht nur beobachtet, sondern als Policy und Routingkriterium verarbeitet werden.

Unterschieden werden:

- geschätzte Kosten pro Request
- harte Kostenobergrenze pro Request
- Tagesbudget
- Monatsbudget
- bevorzugte Kostenschiene

Kosten können als:

- harter Filter
- Score-Abzug
- Degradierungsgrund

wirken.

### 9.2 Qualität

Qualität wird taskbezogen modelliert und in Zielklassen ausgedrückt.

Beispiel:

- minimal
- standard
- high
- premium

Ein Tenant kann pro Task-Profil definieren, welches Qualitätsniveau mindestens oder bevorzugt erreicht werden soll.

### 9.3 Größe

Größe meint:

- geschätzte Input-Token
- erwartete Output-Token
- Kontextfensterbedarf inklusive System-, Tool- und Retrieval-Kontext

Größe ist primär ein Eignungskriterium und kein weicher Optimierungswert.

Ein Modell mit zu kleinem Kontextfenster wird ausgeschlossen.

### 9.4 Vertraulichkeit

Vertraulichkeit ist ein Guardrail und übersteuert Kosten- oder Qualitätswünsche.

Beispielhafte Regel:

- `private` darf niemals an Modelle geroutet werden, die nur `internal_allowed` sind
- `confidential` darf an externe Modelle nur bei expliziter Tenant-Freigabe und passender Datenpolicy

## 10) Routing-Ablauf

Das Routing erfolgt als mehrstufiger Prozess.

### 10.1 Schritt 1: Request klassifizieren

Der Request wird in einen Routing-Kontext übersetzt:

- tenant_id
- workspace_id
- task_profile
- confidentiality
- estimated_input_tokens
- expected_output_tokens
- required_features
- requested_service_tier
- user_role
- artifact_type
- region_requirement

### 10.2 Schritt 2: Kandidatenbasis bilden

Aus dem Modellkatalog werden nur Kandidaten berücksichtigt, die:

- global aktiviert
- technisch erreichbar
- im Tenant erlaubt
- für die Region zulässig

sind.

### 10.3 Schritt 3: Harte Filter anwenden

Ausgeschlossen werden Kandidaten, die:

- nicht zur Vertraulichkeit passen
- das Kontextfenster nicht erfüllen
- benötigte Features nicht unterstützen
- Budgetobergrenzen verletzen
- durch Tenant-Policy ausgeschlossen sind

### 10.4 Schritt 4: Dynamisch ranken

Die verbleibenden Kandidaten werden gewichtet bewertet.

Beispielhafte Faktoren:

- quality_score_for_task
- cost_score
- size_fit_score
- latency_score
- throughput_score
- tenant_preference_score
- recent_health_score

Eine beispielhafte Score-Logik kann konzeptionell so aussehen:

Score = Qualitätsgewicht + Kostengewicht + Größenfit + Latenzfit + Tenant-Präferenz + Health-Fit

Die genaue Formel ist austauschbar. Wichtig ist die Struktur, nicht eine starre Mathematik in der ersten Ausbaustufe.

### 10.5 Schritt 5: Primärkandidat und Fallback-Kette bilden

Das Routing erzeugt:

- genau einen Primärkandidaten
- eine geordnete Fallback-Kette

Die Fallback-Kette muss dieselben harten Regeln weiterhin einhalten.

### 10.6 Schritt 6: Entscheidung erklären und speichern

Das System protokolliert:

- Primärmodell
- Fallbacks
- ausgeschlossene Kandidaten
- Ausschlussgründe
- Score-Begründung
- Budget- und Tierentscheidung

## 11) Policy-Typen: hart vs. weich

Ein zentrales Designprinzip ist die Trennung zwischen harten und weichen Regeln.

### 11.1 Harte Policies

Harte Policies schließen Kandidaten aus.

Beispiele:

- nur EU
- nur ZDR
- nur private-taugliche Modelle
- Kontextfenster mindestens 128k
- Kosten pro Request maximal X
- Tools oder JSON zwingend erforderlich

### 11.2 Weiche Policies

Weiche Policies ordnen verbleibende Kandidaten.

Beispiele:

- Kosten stärker gewichten als Qualität
- Qualität stärker gewichten als Latenz
- lokales Modell bevorzugen, wenn Qualität ausreichend ist
- externes Premium-Modell bevorzugen bei Research-Aufgaben

## 12) Zuständigkeiten im Zielbild

### 12.1 Plattformbetreiber / Superadmin

Zuständig für:

- Modellkatalog
- globale Provider-Definitionen
- Betriebszustand und Aktivierung
- globale Default-Task-Profile
- Referenzwerte für Kosten, Fähigkeiten und Qualität

### 12.2 Tenant-Admin

Zuständig für:

- freigegebene Modelle und Provider
- Budgetgrenzen
- Vertraulichkeitsregeln innerhalb des Tenant-Rahmens
- Task-Profil-spezifische Präferenzen
- Premium-Freigaben

### 12.3 Benutzer

Zuständig für:

- den konkreten Request
- optionalen Premium-Wunsch
- indirekt die Sensitivität und Größe über den gewählten Kontext

Benutzer steuern nicht direkt einzelne Modellnamen.

## 13) Admin-UI im Zielbild

Die Admin-UI sollte nicht mit Modell-IDs beginnen, sondern mit Policies.

### 13.1 Bereich 1: Modellkatalog

Anzeige und Pflege von:

- verfügbaren Providern
- verfügbaren Modellen
- Fähigkeiten
- Kostenannahmen
- Vertraulichkeitsklasse
- Health und aktuelle Erreichbarkeit

### 13.2 Bereich 2: Tenant-LLM-Policies

Pflege von:

- Allowlist / Denylist
- Budgetgrenzen
- Residency- oder Confidentiality-Regeln
- Standardstrategie pro Task-Profil
- Fallback-Regeln

### 13.3 Bereich 3: Task-Profile

Pflege von:

- Qualitätsziel
- Kostenpriorität
- Größenanforderungen
- Feature-Anforderungen
- Default-Fallbacks

### 13.4 Bereich 4: Entscheidungstransparenz

Ein Admin muss pro Lauf sehen können:

- was angefragt wurde
- welches Policy-Set angewendet wurde
- welche Kandidaten ausgeschlossen wurden
- welches Modell gewählt wurde
- warum

## 14) Benutzer-UX im Zielbild

Die Benutzeroberfläche sollte bewusst reduziert bleiben.

Empfehlung:

- kein direkter Modellname im Standardfall
- optional nur einfache Qualitäts- oder Kostenmodi, wenn überhaupt
- Premium-Wunsch als Option für den nächsten Lauf bleibt sinnvoll
- für sensible oder gesperrte Kontexte klare Rückmeldungen bei Degradierung oder Blockierung

Benutzer sollen das System als intelligent und verlässlich erleben, nicht als technischen Provider-Konfigurator.

## 15) Observability und Audit

Ohne Observability wird dynamisches Routing unbeherrschbar.

Erforderlich sind mindestens:

- Entscheidungspfad pro Request
- ausgewählter Provider und Modellkandidat
- Fallback-Nutzung
- Kosten pro Request
- Tokenverbrauch
- Latenz
- Fehlerraten
- Ausschlussgründe
- Tenant-Verbrauch nach Tag und Monat
- Qualitätsauswertung pro Task-Profil

Zusätzlich wertvoll:

- Traffic-Mirroring für stille Vergleiche
- A/B-Vergleiche von Modellgruppen
- Routing-Simulation im Admin-Bereich

## 16) Datenmodell — konzeptionelle Entitäten

### 16.1 ModelCatalogEntry

- id
- provider_id
- model_key
- display_name
- confidentiality_class
- context_window_max
- output_tokens_max
- features_json
- costs_json
- quality_profile_json
- health_state
- enabled

### 16.2 TaskProfile

- id
- key
- label
- required_features_json
- default_weights_json
- default_quality_target
- default_confidentiality_behavior
- default_fallback_policy

### 16.3 TenantLlmPolicy

- tenant_id
- default_service_tier
- allowed_models_json
- denied_models_json
- allowed_regions_json
- confidentiality_rules_json
- budgets_json
- routing_defaults_json

### 16.4 TenantTaskRoutingPolicy

- tenant_id
- task_profile_key
- min_quality_class
- max_cost_per_request
- preferred_models_json
- preferred_providers_json
- fallback_policy_json
- override_weights_json

### 16.5 RoutingDecisionLog

- request_id
- tenant_id
- task_profile_key
- selected_model_id
- selected_provider_id
- fallback_chain_json
- excluded_candidates_json
- scoring_summary_json
- confidentiality_level
- estimated_tokens_json
- actual_tokens_json
- cost_estimate
- actual_cost
- decision_reason

## 17) Einführungsphasen

### Phase 1: Policy-Grundlage

Ziel:

- Modellkatalog einführen
- Task-Profile einführen
- harte Filter und erklärbare Auswahl etablieren
- bestehende Routinglogik aus dem Code in Datenstrukturen überführen

Noch nicht nötig:

- komplexe ML-gestützte Score-Anpassung
- Benutzerwahl von Modellen

### Phase 2: Tenant-Konfiguration

Ziel:

- Tenant-Policies in Admin-UI pflegbar machen
- Budget- und Confidentiality-Regeln tenantbezogen steuern
- Task-Profil-spezifische Routing-Präferenzen erlauben

### Phase 3: Dynamische Optimierung

Ziel:

- Nutzung realer Latenz-, Kosten- und Qualitätsdaten
- Health-basierte und performanzbasierte Re-Rankings
- A/B-Tests und Mirroring
- automatische Qualitätskalibrierung je Task-Profil

## 18) Nicht-Ziele der ersten Ausbaustufe

Folgende Punkte sollten bewusst nicht Teil von Phase 1 sein:

- freie Endnutzerwahl beliebiger Modellnamen
- vollautomatische Qualitätsbewertung ohne kuratierte Startwerte
- globale Optimierung nur über Black-Box-Scoring
- vollständige Provider-Neuentwicklung als Voraussetzung

## 19) Entscheidungsempfehlung

Empfohlen wird ein policy-gesteuertes Routing mit dieser Grundstruktur:

1. Modellkatalog aufbauen
2. Task-Profile definieren
3. Tenant-Allowlist, Budget und Confidentiality-Regeln als Datenmodell einführen
4. Routing-Engine als `filter -> rank -> fallback -> explain` aufbauen
5. Admin-UI auf Policy-Ebene statt auf Rohmodell-Ebene entwerfen

Damit wird aus dem heutigen, teilweise hart codierten Routing ein belastbares, tenantfähiges und auditierbares LLM-Orchestrierungssystem.

## 20) Offene Designfragen

Diese Punkte sollten in der nächsten Konzeptionsrunde konkret entschieden werden:

1. Welche Task-Profile sollen in Phase 1 offiziell unterstützt werden?
2. Welche Vertraulichkeitsklassen gelten normativ im Produkt?
3. Welche Provider- oder Modellmetadaten werden kuratiert, welche gemessen?
4. Welche Tenant-Admin-Rechte sind zulässig, ohne die Plattform-Governance zu unterlaufen?
5. Auf welcher Ebene gelten Overrides: Tenant, Variante, Workspace oder Artefakt?
6. Welche Kosten- und Qualitätsmetriken sind für MVP ausreichend?
7. Wie wird erklärt, warum ein Lauf degradiert oder blockiert wurde?

## 21) Festlegungen für Phase 1

Die folgenden Punkte werden für die erste Ausbaustufe bewusst entschieden, um aus dem Konzept einen umsetzbaren MVP-Schnitt zu machen.

### 21.1 Unterstützte Task-Profile in Phase 1

Für Phase 1 werden genau sechs offizielle Task-Profile eingeführt:

- `chat_default`
- `rewrite`
- `artifact_draft`
- `long_context_drafting`
- `structured_extraction`
- `research_synthesis`

Nicht in Phase 1 als eigene Routing-Klasse:

- `legal_sensitive`
- `hr_sensitive`
- `bulk_analysis`

Diese Fälle werden in Phase 1 über Vertraulichkeit, Artefakttyp und Tenant-Policy abgedeckt, nicht über separate Task-Profile.

Begründung:

- Sechs Profile sind fachlich ausreichend differenziert.
- Mehr Profile würden den Admin-Bereich zu früh überfrachten.
- Sensible Fälle sollen in Phase 1 primär über Guardrails und nicht über Spezialprofile abgesichert werden.

### 21.2 Normative Vertraulichkeitsklassen

Für Phase 1 gelten vier produktweite Vertraulichkeitsklassen:

- `public`
- `internal`
- `confidential`
- `private`

Normative Bedeutung:

- `public`: externe und interne Modelle sind zulässig, soweit Tenant-Regeln nichts anderes sagen
- `internal`: externe Modelle sind zulässig, wenn der Tenant sie erlaubt
- `confidential`: nur Modelle mit ausdrücklicher Tenant-Freigabe für vertrauliche Daten
- `private`: nur lokale, tenantdedizierte oder gleichwertig abgesicherte Modelle

Zusatzregel für Phase 1:

- `private` ist immer eine harte Sperrklasse gegen normale Shared-Provider
- `confidential` ist standardmäßig restriktiv und muss aktiv durch Tenant-Policy freigegeben werden

### 21.3 Kuratierte vs. gemessene Modellmetadaten

Für Phase 1 werden die Modellmetadaten in zwei Gruppen getrennt.

Kuratierte Plattformwerte:

- Vertraulichkeitsklasse
- unterstützte Features
- Kontextfenster
- Output-Limits
- grobe Qualitätsprofile pro Task
- Standardkostenannahmen je Modell oder Deployment

Gemessene Laufzeitwerte:

- Latenz
- Fehlerrate
- Health-State
- tatsächliche Request-Kosten
- tatsächlicher Tokenverbrauch

Bewusste Phase-1-Entscheidung:

- Qualität wird zunächst nicht automatisiert gemessen, sondern kuratiert hinterlegt
- Kosten werden initial mit Referenzwerten modelliert und später mit realen Kosten überschrieben oder kalibriert

### 21.4 Zulässige Tenant-Admin-Rechte in Phase 1

Tenant-Admins dürfen in Phase 1 steuern:

- erlaubte Modellgruppen aus einer Plattform-Allowlist
- ausgeschlossene Modellgruppen
- Standard-Service-Tier des Tenants
- Premium-Freigabe des Tenants
- Budgetgrenzen pro Tag und pro Request
- Task-Profil-spezifische Präferenz zwischen Kosten und Qualität
- Nutzung externer Modelle für `confidential`

Tenant-Admins dürfen in Phase 1 nicht steuern:

- Einführung neuer Provider oder Rohmodelle außerhalb des Plattformkatalogs
- Aufweichung der `private`-Regel
- direkte Änderung globaler Qualitätsprofile
- Ausschaltung globaler Sicherheitsregeln

Begründung:

- Tenant-Admins sollen businessnah konfigurieren können
- Plattform-Governance und Sicherheitsgarantien müssen zentral erhalten bleiben

### 21.5 Ebene der Overrides in Phase 1

Für Phase 1 gelten Overrides auf genau zwei Ebenen:

- Plattform-Default
- Tenant-Override

Nicht in Phase 1:

- Varianten-Overrides
- Workspace-Overrides
- Artefakt-Overrides als frei editierbare Routing-Konfiguration

Artefakte beeinflussen das Routing in Phase 1 nur indirekt über:

- Vertraulichkeit
- Artefakttyp
- Kontextgröße

Begründung:

- Mehrstufige Override-Hierarchien erhöhen Komplexität und Intransparenz stark
- Tenant-Ebene ist für MVP der richtige Governance-Schnitt

### 21.6 Ausreichende Kosten- und Qualitätsmetriken für MVP

Für Phase 1 werden bewusst einfache, robuste Metriken verwendet.

Kostenmetriken:

- geschätzte Input-Kosten pro Million Tokens
- geschätzte Output-Kosten pro Million Tokens
- geschätzte Kosten pro Request
- Tagesbudget pro Tenant
- Maximalbudget pro Request

Qualitätsmetriken:

- Task-spezifischer Qualitätswert von 1 bis 5
- Qualitätsziel pro Task-Profil: `standard`, `high`, `premium`

Mapping-Regel Phase 1:

- Ein Tenant gibt nicht numerisch ein, sondern wählt Qualitätsziel und Strategie
- Die Plattform mappt dies intern auf kuratierte Scores

Nicht in Phase 1:

- automatische Benchmark-Auswertung im Produkt
- Nutzer- oder Tenant-eigene Qualitätsmetriken
- komplexe Multi-Objective-Optimierung mit lernender Gewichtung

### 21.7 Erklärung für Degradierung oder Blockierung

Für Phase 1 wird ein fester Satz normierter Entscheidungsgründe eingeführt.

Pflichtgründe für Degradierung:

- `budget_exhausted`
- `premium_not_allowed`
- `context_too_large_for_preferred_models`
- `confidentiality_restricted`
- `feature_requirement_unmet`
- `provider_unavailable`

Pflichtgründe für Blockierung:

- `no_model_allowed_for_confidentiality`
- `request_budget_exceeded`
- `no_model_supports_required_features`
- `no_model_supports_required_context_window`
- `tenant_policy_excludes_all_candidates`

UX-Regel für Phase 1:

- Benutzer sehen eine verständliche Kurzbegründung
- Admins sehen zusätzlich den normierten technischen Grund und die ausgeschlossenen Kandidaten

### 21.8 Primäre Routing-Strategie für Phase 1

Phase 1 nutzt keine frei konfigurierbare mathematische Score-Engine, sondern eine kontrollierte Auswahl mit Prioritätslogik.

Reihenfolge:

1. harte Filter
2. Auswahl nach Task-Profil-Eignung
3. Auswahl nach Tenant-Strategie
4. Auswahl nach Kosten- oder Qualitätspriorität
5. Health- und Fallback-Prüfung

Erlaubte Tenant-Strategien in Phase 1:

- `balanced`
- `cost_first`
- `quality_first`

Interpretation:

- `balanced`: Kosten und Qualität gleichrangig innerhalb zulässiger Kandidaten
- `cost_first`: günstigster ausreichend guter Kandidat gewinnt
- `quality_first`: bester zulässiger Kandidat innerhalb Budgetrahmen gewinnt

### 21.9 Phase-1-MVP-Schnitt in einem Satz

Phase 1 liefert ein tenantfähiges Routing mit sechs Task-Profilen, vier Vertraulichkeitsklassen, Plattform-kuratiertem Modellkatalog, Tenant-Policies auf einer Ebene und erklärbarer Auswahl entlang von Kosten, Qualität, Größe und Vertraulichkeit.

## 22) Konkretes Datenmodell und Systemschnitt

Die folgende Ausprägung beschreibt den Phase-1-Zielschnitt für Backend, Admin-UI und Laufzeit.

### 22.1 Modellierungsprinzip

Phase 1 verwendet vier fachliche Kernentitäten:

- Modellkatalog-Eintrag
- Task-Profil
- Tenant-LLM-Policy
- Routing-Entscheidungslog

Zusätzlich gibt es zwei technische Hilfskonzepte:

- Modellgruppe als administrierbare Einheit statt blanker Rohmodellnamen
- Laufzeitkontext als normalisierte Request-Beschreibung

### 22.2 Warum Modellgruppen statt Rohmodellnamen

Tenant-Admins sollen nicht mit instabilen Provider-Modell-IDs arbeiten müssen.

Deshalb führt Phase 1 eine Modellgruppen-Abstraktion ein.

Beispiele:

- `local_general`
- `local_private_long_context`
- `external_balanced_general`
- `external_premium_reasoning`
- `external_research_fast`

Eine Modellgruppe verweist intern auf einen oder mehrere konkrete Modellkandidaten aus dem Katalog.

Vorteile:

- stabilere Admin-UX
- einfacherer Modellwechsel ohne Tenant-Migration
- klarere Governance
- bessere Fallback-Modellierung

### 22.3 Backend-Entitäten für Phase 1

#### A. `llm_model_catalog`

Zweck:

- plattformweiter Katalog technischer Modellkandidaten

Felder:

- `id`
- `provider_key`
- `model_key`
- `model_group_key`
- `display_name`
- `deployment_scope` (`shared`, `tenant_dedicated`, `local`, `gateway`)
- `enabled`
- `health_state`
- `confidentiality_class`
- `region_scope_json`
- `input_context_tokens_max`
- `output_tokens_max`
- `supports_tools`
- `supports_json_mode`
- `supports_structured_output`
- `supports_streaming`
- `estimated_cost_input_per_million`
- `estimated_cost_output_per_million`
- `quality_profile_json`
- `capabilities_json`
- `runtime_meta_json`
- `created_at`
- `updated_at`

Bemerkung:

- `quality_profile_json` ist in Phase 1 kuratiert.
- `runtime_meta_json` kann Health, Latenz- oder Throughput-Snapshots aufnehmen.

#### B. `llm_task_profiles`

Zweck:

- zentrale Beschreibung der unterstützten Routing-Aufgabentypen

Felder:

- `id`
- `task_profile_key`
- `label`
- `description`
- `default_quality_target`
- `default_strategy`
- `required_features_json`
- `size_profile_json`
- `default_weights_json`
- `default_allowed_model_groups_json`
- `default_fallback_policy_json`
- `created_at`
- `updated_at`

#### C. `tenant_llm_policies`

Zweck:

- tenantweite LLM-Governance

Felder:

- `id`
- `tenant_id`
- `default_service_tier`
- `premium_enabled`
- `routing_strategy_default`
- `allow_external_for_confidential`
- `allowed_model_groups_json`
- `denied_model_groups_json`
- `allowed_regions_json`
- `max_cost_per_request`
- `daily_budget_limit`
- `monthly_budget_limit`
- `policy_version`
- `created_by_user_id`
- `updated_by_user_id`
- `created_at`
- `updated_at`

#### D. `tenant_llm_task_policies`

Zweck:

- optionale Verfeinerung je Task-Profil innerhalb eines Tenants

Felder:

- `id`
- `tenant_id`
- `task_profile_key`
- `enabled`
- `strategy_override`
- `quality_target_override`
- `allowed_model_groups_json`
- `denied_model_groups_json`
- `max_cost_per_request_override`
- `required_features_override_json`
- `notes`
- `created_at`
- `updated_at`

#### E. `llm_routing_decisions`

Zweck:

- Auditierbarkeit und Observability pro Lauf

Felder:

- `id`
- `tenant_id`
- `workspace_id`
- `user_id`
- `request_scope` (`chat`, `artifact`, `graph`, `research`, `bulk`)
- `task_profile_key`
- `confidentiality`
- `requested_service_tier`
- `resolved_service_tier`
- `selected_model_catalog_id`
- `selected_model_group_key`
- `selected_provider_key`
- `fallback_chain_json`
- `estimated_input_tokens`
- `expected_output_tokens`
- `actual_input_tokens`
- `actual_output_tokens`
- `estimated_cost`
- `actual_cost`
- `decision_reason_code`
- `decision_summary_json`
- `excluded_candidates_json`
- `degraded`
- `blocked`
- `created_at`

### 22.4 Ableitung statt manueller Doppelpflege

Nicht jede Routinginformation soll persistiert werden.

In Phase 1 gilt:

- Modellkatalog und Tenant-Policies sind Stammdaten
- Laufzeitkontext und Kandidatenlisten werden zur Request-Zeit berechnet
- Routing-Entscheidungslog speichert nur die entscheidungsrelevanten Ergebnisse und Erklärungen

### 22.5 Laufzeitkontext als internes Objekt

Vor dem eigentlichen Routing wird jeder Request in einen normalisierten Laufzeitkontext überführt.

Pflichtfelder:

- `tenant_id`
- `workspace_id`
- `task_profile_key`
- `request_scope`
- `confidentiality`
- `artifact_type`
- `estimated_input_tokens`
- `expected_output_tokens`
- `required_features`
- `requested_service_tier`
- `user_role`
- `region_requirement`

Quellen für diese Felder:

- Request selbst
- Artefakt-Metadaten
- Workspace- und Tenant-Kontext
- Produktlogik des auslösenden Features

### 22.6 APIs für Phase 1

#### Superadmin / Plattform

- `GET /ops/llm-model-catalog`
- `PATCH /ops/llm-model-catalog/{id}`
- `GET /ops/llm-task-profiles`
- `PATCH /ops/llm-task-profiles/{task_profile_key}`
- `GET /ops/llm-routing-decisions?tenant_id=&task_profile=&limit=`

#### Tenant-Admin

- `GET /tenants/me/llm-policy`
- `PATCH /tenants/me/llm-policy`
- `GET /tenants/me/llm-task-policies`
- `PATCH /tenants/me/llm-task-policies/{task_profile_key}`
- `POST /tenants/me/llm-routing/simulate`

#### Laufzeit / Debug / Transparenz

- `GET /ops/llm-status`
- `GET /ops/llm-providers`
- `GET /ops/llm-usage`
- `GET /ops/llm-routing-decisions/{id}`

Die bestehenden Runtime-Endpunkte bleiben bestehen; das neue Modell erweitert sie um tenantfähige Routing-Information.

### 22.7 Admin-UI-Schnitt für Phase 1

#### A. Superadmin-Bereich: Modellkatalog

Ziel:

- technische Modelle, Modellgruppen und Fähigkeiten pflegen

Primäre Ansicht:

- Tabelle oder Kartenliste der Modellkatalog-Einträge

Wichtige Spalten:

- Modellgruppe
- Provider
- Anzeigename
- Vertraulichkeitsklasse
- Kontextfenster
- Features
- geschätzte Kosten
- Health-State
- aktiviert / deaktiviert

#### B. Tenant-Admin-Bereich: LLM-Policy

Ziel:

- Governance ohne Rohmodell-Overload

UI-Bausteine:

- Standardstrategie: `balanced`, `cost_first`, `quality_first`
- Default-Service-Tier
- Premium erlaubt ja/nein
- externe Modelle für `confidential` erlaubt ja/nein
- Budget pro Request / Tag / Monat
- erlaubte Modellgruppen
- ausgeschlossene Modellgruppen

#### C. Tenant-Admin-Bereich: Task-Profile

Pro Task-Profil editierbar:

- aktiv ja/nein
- Strategie-Override
- Qualitätsziel
- Kostenobergrenze
- erlaubte Modellgruppen
- ausgeschlossene Modellgruppen

#### D. Routing-Simulation

Pflichtfunktion für Phase 1:

- Admin gibt Task-Profil, Vertraulichkeit, Größe und gewünschtes Tier ein
- System zeigt Primärkandidat, Fallbacks und ausgeschlossene Kandidaten mit Gründen

Begründung:

- Ohne Simulation bleiben Policies abstrakt und schwer prüfbar

### 22.8 Backend-Implementierungsreihenfolge

Empfohlene Reihenfolge:

1. Modellkatalog als neue Backend-Entität
2. Task-Profile als Stammdaten
3. Tenant-Policy-Entitäten
4. Runtime-Kontext-Ableitung
5. Routing-Resolver
6. Entscheidungslog
7. Admin-UI und Simulation

## 23) Mapping der sechs Task-Profile auf bestehende Use Cases

Die sechs Phase-1-Task-Profile werden nicht abstrakt eingeführt, sondern direkt an bestehende Produktpfade gebunden.

### 23.1 `chat_default`

Zweck:

- normaler Chat ohne Spezialmodus, ohne explizite Struktur- oder Research-Aktion

Typische Produktpfade:

- erster Wunsch im Chat
- allgemeine Rückfragen
- einfache inhaltliche Unterstützung
- normale AskMe-Fortsetzungen ohne dedizierte Struktur- oder Research-Semantik

Bezug zu bestehenden Use Cases:

- UC-003 — Erster Chat-Wunsch → Operational Model + Spiegelung
- UC-007 — Natürlicher Wunsch → korrekte Interpretation
- UC-008 — Mehrdeutiger Wunsch → adaptive Nachfrage

Routing-Charakter:

- Standardprofil für alltägliche Interaktionen
- Qualität und Kosten balanciert
- keine überzogenen Kontextfenster-Annahmen
- Default-Profil für alle Requests, die nicht sauber einem spezialisierten Task-Profil zugeordnet werden können

### 23.2 `rewrite`

Zweck:

- Überarbeiten, Weiterentwickeln oder textnahe Verbesserung eines bestehenden Artefakts

Typische Produktpfade:

- einheitliche Aktion `Überarbeiten`
- textnahe Weiterentwicklung eines bestehenden Drafts
- inhaltliche Verbesserungen mit Typed Context und Domainpack-Terminologie

Bezug zu bestehenden Use Cases:

- UC-185 — Artefakt überarbeiten: Erstentwurf, Weiterentwicklung oder Feedback-Vorschläge je nach Zustand
- Featuregruppe Overlay & Freigabe / Lesen und Überarbeiten aus `docs/features.md`

Routing-Charakter:

- hohe Schreib- und Transformationsqualität
- mittlere bis hohe Kontextanforderung
- Kosten sensibel, aber nicht maximal billig
- sensible Artefakte werden über Vertraulichkeit und Artefakttyp zusätzlich geschützt

### 23.3 `artifact_draft`

Zweck:

- Erzeugung oder Erstbefüllung eines konkreten Artefakts aus Struktur, Kontext und Domainpack-Hinweisen

Typische Produktpfade:

- leeres oder noch kaum befülltes Artefakt erzeugen
- Guided-Graph-Start mit brauchbarem Erstinhalt
- direkte Draft-Erzeugung statt bloßer Verbesserung

Bezug zu bestehenden Use Cases:

- UC-184 — Board-Start aus Leitartefakt + Ask Me + Auto-Begleiter
- UC-185 — direkter Erstentwurf für leere oder unapproved Artefakte
- Produktfluss aus Guided Creation und Content Bootstrap

Routing-Charakter:

- stärkere Struktur- und Domänenpassung als im `chat_default`
- Qualität höher gewichten als reine Kosten
- typischerweise mittlere Output-Länge

### 23.4 `long_context_drafting`

Zweck:

- Drafting oder Umschreiben mit großem Input-Kontext, großen Dokumentblöcken oder umfangreicher Artefaktbasis

Typische Produktpfade:

- große Kontext-Drafts
- längere Dokumente oder umfangreiche Artefaktkontexte
- Übergang von großem Inputmaterial in einen brauchbaren Draft

Bezug zu bestehenden Use Cases und Features:

- Text/Context-Phase und Context-first-Drafts aus der jüngeren Produktentwicklung
- große Artefakt- oder Kontextkörper, die nicht in normales Rewrite fallen
- Bulk-nahe Vorstufen, sofern das Ziel ein einzelner kohärenter Draft bleibt

Routing-Charakter:

- Kontextfenster ist harter Filter
- Qualität für Kohärenz und Strukturierung ist wichtiger als niedrige Latenz
- Kandidaten ohne ausreichendes Fenster sind sofort ausgeschlossen

### 23.5 `structured_extraction`

Zweck:

- strukturierte Ableitung aus Input mit klaren Feldern, Blöcken oder JSON-artigen Ergebnissen

Typische Produktpfade:

- strukturierte Extraktion aus Dokumenten
- CV- oder Formular-nahe Extraktionen
- Artefakt- oder Kontextanalyse mit deterministischerem Ausgabeziel

Bezug zu bestehenden Produktpfaden:

- strukturierte Editor- und Extraktionspfade wie CV-/Review- oder andere schemaorientierte Resultate
- Teile von AskMe oder Analysepfaden, wenn das Ziel klar strukturierte Felder statt Freitext ist

Routing-Charakter:

- Feature-Support für JSON/strukturierten Output ist Pflicht
- Verlässlichkeit und Formatstabilität wichtiger als kreative Qualität
- Kosten dürfen eher steigen, wenn dadurch Extraktionsrobustheit deutlich besser wird

### 23.6 `research_synthesis`

Zweck:

- Rechercheläufe, Synthese externer Quellen und kuratierte Research-Ergebnisse

Typische Produktpfade:

- Deep Research starten
- Research Dataset erzeugen
- Research anwenden und in den Graph integrieren

Bezug zu bestehenden Use Cases:

- UC-043 — Deep Research starten
- UC-044 — Research Dataset als Artefakt
- UC-045 — Apply Research → GraphPatch
- UC-046 — Approve Dataset
- UC-047 — Evidence-Pflicht

Routing-Charakter:

- hohe Qualität für Synthese und Quellenkonsolidierung
- längere Outputs und strukturierte Evidenz möglich
- höhere Kosten akzeptabel, solange Tenant-Budget und Policy dies erlauben
- bei `confidential` oder `private` greifen dennoch die gleichen Guardrails wie in allen anderen Profilen

## 24) Produktzuordnung der Phase-1-Profile in einer Tabelle

| Task-Profil | Primärer Produktfluss | Typische Auslöser | Zentrale Anforderungen |
| --- | --- | --- | --- |
| `chat_default` | normaler Chat | freie Chat-Nachricht, Wish-Interpreter, Standard-AskMe | balanciert, alltagsrobust |
| `rewrite` | bestehendes Artefakt überarbeiten | Aktion `Überarbeiten` | hohe Schreibqualität, Kontextnutzung |
| `artifact_draft` | Erstentwurf für Artefakt | Guided Creation, leeres/unapproved Artefakt | Domänenfit, strukturierter Erstinhalt |
| `long_context_drafting` | Draft aus großem Kontext | große Dokumente, umfangreicher Kontext, große Bodies | hartes Kontextfenster, Kohärenz |
| `structured_extraction` | strukturierte Ableitung | Extraktions- oder Analysepfade mit schemaorientiertem Ziel | JSON-/Struktur-Support, Verlässlichkeit |
| `research_synthesis` | Deep Research und Dataset-Synthese | `deep_research`, Research Apply | Qualität, Evidence, längere Synthese |

## 25) Abgrenzung: Was in Phase 1 noch kein eigenes Task-Profil wird

Die folgenden Produktpfade sind wichtig, erhalten in Phase 1 aber noch kein eigenes Task-Profil:

- AskMe als Interviewmechanik
- Bulk Mode als eigener großer Import- und Review-Flow
- spezielle Legal- oder HR-Flows
- Registry-Review- und Bulk-Aktionen

Begründung:

- AskMe ist zunächst ein Interaktionsmodus, kein eigenständiges Qualitätsziel für Modellrouting
- Bulk Mode benötigt vermutlich später ein eigenes Profil, ist aber aktuell noch nicht produktiv final eingehängt
- Legal- und HR-Sensitivität soll in Phase 1 über Guardrails laufen, nicht über Profilvermehrung

## 26) Konkrete Folgearbeiten aus diesen Festlegungen

Aus dem jetzt festgelegten Phase-1-Schnitt folgen direkt umsetzbare Arbeitspakete:

1. Datenmodell-Entitäten für Modellkatalog, Tenant-Policies und Routing-Entscheidungslog anlegen
2. Task-Profile als Stammdaten definieren und initial befüllen
3. bestehende Produktpfade auf `task_profile_key` abbilden
4. Routing-Simulation für Admins umsetzen
5. normierte Degradierungs- und Blockierungsgründe im Frontend anzeigen

## 27) Backend-Datenmodell und Migrationsvorschlag

Dieser Abschnitt übersetzt den Phase-1-Schnitt in eine umsetzbare Backend-Struktur, die zum bestehenden Datenmodell von AI Workbench passt.

### 27.1 Anschluss an die bestehende Modellierungslogik

Der aktuelle Backend-Stand nutzt bereits:

- klassische relationale Kernentitäten
- ergänzende JSON-Felder für flexible Policies und Metadaten
- tenant- und variantenbezogene Stammdaten
- Request- und Telemetrie-nahe Logtabellen

Für das LLM-Routing soll Phase 1 denselben Stil fortführen.

Bewusste Designentscheidung:

- Stammdaten und referenzierbare Policies als eigene Tabellen
- flexible Detailstrukturen in `*_json`-Feldern
- kein übermäßig normalisiertes Mikro-Schema in Phase 1

### 27.2 Neue Tabellen in Phase 1

#### A. `llm_model_catalog_entries`

Zweck:

- technische Katalogtabelle aller routbaren Modellkandidaten

Empfohlene Felder:

- `id` bigint pk
- `provider_key` varchar(100)
- `model_key` varchar(200)
- `model_group_key` varchar(100)
- `display_name` varchar(255)
- `deployment_scope` varchar(40)
- `enabled` boolean
- `health_state` varchar(30)
- `confidentiality_class` varchar(30)
- `input_context_tokens_max` integer
- `output_tokens_max` integer
- `estimated_cost_input_per_million` numeric(18,6)
- `estimated_cost_output_per_million` numeric(18,6)
- `features_json` json
- `quality_profile_json` json
- `region_scope_json` json
- `runtime_meta_json` json
- `created_at` datetime
- `updated_at` datetime

Constraints:

- unique auf `(provider_key, model_key, deployment_scope)`
- Index auf `model_group_key`
- Index auf `enabled, health_state`

#### B. `llm_task_profiles`

Zweck:

- definierte Routing-Aufgabentypen als Stammdaten

Empfohlene Felder:

- `id` bigint pk
- `task_profile_key` varchar(100) unique
- `label` varchar(255)
- `description` text
- `default_quality_target` varchar(30)
- `default_strategy` varchar(30)
- `required_features_json` json
- `size_profile_json` json
- `default_weights_json` json
- `default_allowed_model_groups_json` json
- `default_fallback_policy_json` json
- `created_at` datetime
- `updated_at` datetime

#### C. `tenant_llm_policies`

Zweck:

- tenantweite Governance

Empfohlene Felder:

- `id` bigint pk
- `tenant_id` fk → `tenants.id`
- `default_service_tier` varchar(30)
- `premium_enabled` boolean
- `routing_strategy_default` varchar(30)
- `allow_external_for_confidential` boolean
- `allowed_model_groups_json` json
- `denied_model_groups_json` json
- `allowed_regions_json` json
- `budgets_json` json
- `notes` text
- `policy_version` integer
- `created_by_user_id` fk → `users.id`
- `updated_by_user_id` fk → `users.id`
- `created_at` datetime
- `updated_at` datetime

Constraints:

- unique auf `tenant_id`

`budgets_json` Phase-1-Struktur:

- `max_cost_per_request`
- `daily_budget_limit`
- `monthly_budget_limit`
- `daily_spend_soft_limit`
- `daily_spend_hard_limit`

#### D. `tenant_llm_task_policies`

Zweck:

- tenantbezogene Verfeinerung pro Task-Profil

Empfohlene Felder:

- `id` bigint pk
- `tenant_id` fk → `tenants.id`
- `task_profile_key` fk-artig auf `llm_task_profiles.task_profile_key`
- `enabled` boolean
- `strategy_override` varchar(30)
- `quality_target_override` varchar(30)
- `allowed_model_groups_json` json
- `denied_model_groups_json` json
- `required_features_override_json` json
- `max_cost_per_request_override` numeric(18,6)
- `notes` text
- `created_at` datetime
- `updated_at` datetime

Constraints:

- unique auf `(tenant_id, task_profile_key)`

#### E. `llm_routing_decisions`

Zweck:

- historisierte Audit- und Telemetrietabelle pro Lauf

Empfohlene Felder:

- `id` bigint pk
- `tenant_id` fk → `tenants.id`
- `workspace_id` fk → `workspaces.id`, nullable
- `user_id` fk → `users.id`, nullable
- `session_id` fk → `chat_sessions.id`, nullable
- `artifact_id` fk → `artifacts.id`, nullable
- `request_scope` varchar(30)
- `task_profile_key` varchar(100)
- `confidentiality` varchar(30)
- `requested_service_tier` varchar(30)
- `resolved_service_tier` varchar(30)
- `selected_model_catalog_entry_id` fk → `llm_model_catalog_entries.id`, nullable
- `selected_model_group_key` varchar(100), nullable
- `selected_provider_key` varchar(100), nullable
- `decision_reason_code` varchar(100), nullable
- `degraded` boolean
- `blocked` boolean
- `estimated_input_tokens` integer, nullable
- `expected_output_tokens` integer, nullable
- `actual_input_tokens` integer, nullable
- `actual_output_tokens` integer, nullable
- `estimated_cost` numeric(18,6), nullable
- `actual_cost` numeric(18,6), nullable
- `decision_summary_json` json
- `excluded_candidates_json` json
- `fallback_chain_json` json
- `created_at` datetime

Indexes:

- `(tenant_id, created_at)`
- `(task_profile_key, created_at)`
- `(selected_model_group_key, created_at)`
- `(decision_reason_code, created_at)`

### 27.3 Was bewusst nicht als eigene Tabelle kommt

Nicht in Phase 1 als separate Relationen:

- einzelne Allowed-Model-Row pro Tenant
- eigene Budgetevent-Tabelle pro Request
- komplexe Quality-Benchmark-Historie
- Workspace- oder Varianten-Policy-Tabellen

Begründung:

- Phase 1 soll erklärbar und migrierbar bleiben
- JSON-Felder genügen für den ersten Governance-Schnitt
- feinere Normalisierung kann in Phase 2 folgen, wenn echte Änderungs- und Analysebedarfe sichtbar werden

### 27.4 Seed-Daten für Phase 1

Bei Einführung müssen initiale Seeds angelegt werden für:

- die 6 Task-Profile
- die initialen Modellgruppen
- mindestens einen Katalogeintrag pro routbarem Modellkandidaten

Empfohlene initiale Modellgruppen:

- `local_general`
- `local_private`
- `external_balanced_general`
- `external_premium_reasoning`
- `external_research_quality`

Hinweis:

- diese Gruppen sind Admin-Namen, nicht zwingend 1:1 technische Provider
- die technische Zuordnung bleibt im Modellkatalog

### 27.5 Migration bestehender Daten

Phase 1 braucht keine harte Migration bestehender Chat- oder Artefaktdaten.

Migrationsstrategie:

1. neue Tabellen anlegen
2. Task-Profile und initialen Modellkatalog seeden
3. für bestehende Tenants Default-Einträge in `tenant_llm_policies` anlegen
4. bestehende Routinglogik schrittweise so umbauen, dass sie zuerst Default-Policies und dann Tenant-Policies liest

Es gibt also keine Rückmigration historischer Requests, sondern nur:

- ab Einführung neue Routingentscheidungen mitloggen

### 27.6 Anschluss an bestehende Tenant- und User-Daten

Die bestehenden Felder bleiben relevant:

- `tenants.settings_json`
- `users.profile_json`

Bewusste Bereinigung für Phase 1:

- neue LLM-Routing-Stammdaten nicht primär in `settings_json` verstecken
- `settings_json` nur noch für Restkompatibilität und Übergang nutzen

Zulässige Übergangsnutzung:

- bestehendes `llm_budget` aus `tenants.settings_json` kann beim ersten Rollout in `tenant_llm_policies.budgets_json` überführt werden
- bestehige `llm_service_tier`-Hinweise aus `users.profile_json` bleiben Request-Input, aber nicht Policy-Stammdatum

### 27.7 Backend-Resolver-Schnitt

Empfohlene neue Service-Schicht:

- `llm_catalog_service.py`
- `llm_policy_service.py`
- `llm_task_profile_service.py`
- `llm_routing_service.py`

Minimaler Resolver-Flow:

1. `build_runtime_context(...)`
2. `load_catalog_candidates(...)`
3. `load_tenant_policy(...)`
4. `load_task_profile(...)`
5. `filter_candidates(...)`
6. `rank_candidates(...)`
7. `build_fallback_chain(...)`
8. `persist_routing_decision(...)`

### 27.8 API-Verträge für den MVP

#### `GET /tenants/me/llm-policy`

Antwort:

- Tenant-Default-Policy
- verfügbare Modellgruppen für diesen Tenant
- aktive Task-Profil-Overrides

#### `PATCH /tenants/me/llm-policy`

Patchbar:

- `default_service_tier`
- `premium_enabled`
- `routing_strategy_default`
- `allow_external_for_confidential`
- `allowed_model_groups`
- `denied_model_groups`
- `budgets`

#### `PATCH /tenants/me/llm-task-policies/{task_profile_key}`

Patchbar:

- `enabled`
- `strategy_override`
- `quality_target_override`
- `allowed_model_groups`
- `denied_model_groups`
- `required_features_override`
- `max_cost_per_request_override`

#### `POST /tenants/me/llm-routing/simulate`

Eingabe:

- `task_profile_key`
- `confidentiality`
- `estimated_input_tokens`
- `expected_output_tokens`
- `requested_service_tier`
- `required_features`

Ausgabe:

- `selected_candidate`
- `fallback_chain`
- `excluded_candidates`
- `decision_reason_code`
- `decision_summary`

## 28) Admin-UI-Konzept

Die Admin-Oberfläche muss das Routing steuerbar machen, ohne Tenant-Admins mit Provider-Interna zu überfordern.

Phase 1 bekommt deshalb zwei klar getrennte Oberflächen:

- Superadmin-Ansicht für Plattform und Modellkatalog
- Tenant-Admin-Ansicht für Policies und Simulation

### 28.1 Informationsarchitektur

#### Superadmin

Neuer Bereich:

- Settings → External Services → LLM Routing

Tabs:

- `Katalog`
- `Task-Profile`
- `Routing-Logs`

#### Tenant-Admin

Neuer Bereich:

- Settings → Tenant → LLM Policies

Tabs:

- `Allgemein`
- `Task-Profile`
- `Simulation`

### 28.2 Screen 1: Katalog

Ziel:

- technische Transparenz für Plattformbetreiber

Primäre Darstellung:

- Tabelle mit Filterleiste

Spalten:

- Modellgruppe
- Anzeigename
- Provider
- Deployment-Scope
- Vertraulichkeitsklasse
- Kontextfenster
- Feature-Badges
- geschätzte Kosten
- Health-State
- aktiv

Interaktionen:

- filtern nach Provider, Vertraulichkeit, Modellgruppe, Health-State
- Detail-Drawer öffnen
- Modell aktiv/deaktivieren
- Qualitätsprofil und Kostenannahmen prüfen

Detail-Drawer enthält:

- technische Metadaten
- unterstützte Features
- Region / Residency
- Task-Qualitätsprofil
- letzte Routingnutzung

### 28.3 Screen 2: Task-Profile

Ziel:

- Plattformdefault pro Task-Typ sichtbar und wartbar machen

Darstellung:

- Liste der 6 Phase-1-Task-Profile als Karten

Pro Karte sichtbar:

- Name
- Kurzbeschreibung
- Default-Strategie
- Qualitätsziel
- typische Größenklasse
- Pflichtfeatures
- Default-Modellgruppen

Bearbeitbar für Superadmin:

- Qualitätsziel
- Default-Strategie
- Pflichtfeatures
- Default-Fallback-Policy

Nicht bearbeitbar für Tenant-Admins:

- globale Task-Profil-Definition selbst

### 28.4 Screen 3: Tenant-Policy Allgemein

Ziel:

- einfache, robuste Governance ohne Rohmodell-Dschungel

UI-Blöcke:

#### Block A: Standardverhalten

- Default-Service-Tier
- Strategie `balanced`, `cost_first`, `quality_first`
- Premium erlaubt ja/nein

#### Block B: Vertraulichkeit

- externe Modelle für `confidential` erlaubt ja/nein
- Hinweistext, dass `private` niemals auf Shared-Provider gehen darf

#### Block C: Modellgruppen

- erlaubte Modellgruppen auswählen
- ausgeschlossene Modellgruppen auswählen

#### Block D: Budget

- max. Kosten pro Request
- Tagesbudget
- Monatsbudget
- optionale Soft-/Hard-Limits

### 28.5 Screen 4: Tenant-Policy pro Task-Profil

Ziel:

- differenzierte Steuerung pro Produktaufgabe

Darstellung:

- Akkordeon oder Kartenliste der 6 Task-Profile

Pro Profil editierbar:

- Profil aktiv ja/nein
- Strategie-Override
- Qualitätsziel-Override
- max. Kosten pro Request
- erlaubte Modellgruppen
- ausgeschlossene Modellgruppen
- Pflichtfeatures-Override

Wichtiger UX-Grundsatz:

- nicht mehr als 6 Profile in Phase 1
- kein Freitext für Modellnamen
- klare Warnung, wenn ein Profil durch Policy leer konfiguriert würde

### 28.6 Screen 5: Routing-Simulation

Ziel:

- Policies vor Livebetrieb überprüfbar machen

Eingabeformular:

- Task-Profil
- Vertraulichkeit
- geschätzte Input-Größe
- erwartete Output-Größe
- angefordertes Service-Tier
- Feature-Anforderungen

Ergebnisbereich:

- ausgewählter Primärkandidat
- Fallback-Kette
- ausgeschlossene Kandidaten
- normierter Entscheidungsgrund
- Budget- und Tierentscheidung

Zusatznutzen:

- schneller Debug für Tenant-Admins
- reduziert Supportaufwand
- macht versteckte Routinglogik sichtbar

### 28.7 Screen 6: Routing-Logs

Ziel:

- Betrieb, QS und Governance nachvollziehbar machen

Darstellung:

- filterbare Tabelle der letzten Routing-Entscheidungen

Filter:

- Tenant
- Task-Profil
- Modellgruppe
- degraded ja/nein
- blocked ja/nein
- Entscheidungsgrund

Detailansicht:

- Runtime-Kontext
- gewähltes Modell
- Fallbacks
- ausgeschlossene Kandidaten mit Gründen
- Kosten / Tokens / Latenz

### 28.8 Nutzernahe Kommunikation im Frontend

Benutzer sollen keine Modelllisten sehen, aber verständliche Systemreaktionen.

Erforderliche UX-Texte in Phase 1:

- Premium wurde nicht gewährt, weil Budget oder Policy dies nicht zulässt
- Für vertrauliche Inhalte wurde ein anderes, zulässiges Modell verwendet
- Die Anfrage war für das bevorzugte Modell zu groß; ein passendes Long-Context-Modell wurde gewählt
- Für diese Anfrage ist aktuell kein zulässiges Modell verfügbar

Trennung:

- Benutzer: kurze, produktnahe Erklärung
- Admin: technische Ursache und Kandidatenliste

### 28.9 Bedienlogik und Guardrails

Pflichtregeln für die Admin-UI:

- keine Speicherung einer Policy, die alle Modellgruppen ausschließt
- keine Freigabe externer Modelle für `private`
- Warnung bei sehr niedrigen Budgets, die alle High-Quality-Pfade effektiv blockieren
- Warnung, wenn ein Task-Profil keine Kandidaten mehr hätte

### 28.10 Reihenfolge für die UI-Einführung

Empfohlene Reihenfolge:

1. reine Leseansicht für Katalog und Routing-Logs
2. Tenant-Policy Allgemein
3. Task-Profil-Overrides
4. Routing-Simulation
5. spätere Feinarbeit an Detail-Editoren und Visualisierungen


