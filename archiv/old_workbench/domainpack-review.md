# Domainpack Review

Stand: 15. März 2026

Ziel dieses Reviews ist die Vorbereitung eines Redesigns der Domainpack-Features mit Schwerpunkt Artefakttypen. Die Matrix unten vergleicht pro Subfeature vier Ebenen: fachlicher Soll-Zustand aus Konzept/Tickets, reale Datenlage in den aktuellen Packs und die tatsächlich wirksame Implementierung in der Codebase.

Ausgewertete Basis:

- 5 Runtime-Domainpacks mit insgesamt 367 Artefakttypen unter `backend/domainpacks/*`
- wichtigste Fachquellen: `docs/konzept-domainpacks.md`, `docs/features.md`, `docs/tickets/TKT-313.md`, `docs/tickets/TKT-FMT-344.md`, `docs/konzept-ux.md`
- wichtigste Runtime-Pfade: `backend/app/services/domainpacks.py`, `backend/app/services/domainpack_loader.py`, `backend/app/services/ask_me_service.py`, `backend/app/services/domainpack_experts.py`, `backend/app/services/microplan_service.py`, `backend/app/routes/artifact_mcp.py`, `frontend/src/components/domainpack-designer/*`

## QS-Update Domainpacks v2

Die folgende Matrix bewertet den aktuellen v2-Stand entlang der für Sprint 5.11 relevanten Lieferobjekte. Die Spalten `Konzept`, `Data` und `Code` bewerten jeweils den Reifegrad der fachlichen Definition, der tatsächlichen Pack-Inhalte und der wirksamen Implementierung.

Legende:

- `grün` = belastbar vorhanden
- `gelb` = vorhanden, aber mit Einschränkungen oder lückenhafter Evidenz
- `rot` = nicht belastbar vorhanden

| Feature | Konzept | Data | Code | Einschätzung |
|---|---|---|---|---|
| Single-File-v2-Vertrag | grün | grün | grün | Erfüllt. Das v2-Modell ist fachlich beschrieben und in allen fünf Zielpacks als `domainpack.v2.yaml` vorhanden. |
| Aktive Pack-Landschaft (core, innovation, hr, authors, legal) | grün | grün | grün | Erfüllt. Die fünf Zielpacks liegen als v2-Packs vor; Legacy-Packs sind archiviert. |
| Import, Export, Reseed, Validierung | grün | grün | grün | Erfüllt. Die zentralen Admin- und Loader-Pfade sind vorhanden und testseitig belegt. |
| Domainpack-abhängige Runtime-Pfade insgesamt | grün | gelb | grün | Erfüllt für den aktiven v2-Scope. Die zuvor offenen Vertragslücken in Validator, Expertenauflösung und kompaktem Editor sind geschlossen; eine breitere Cross-Pack-Smoke-Matrix bleibt sinnvoll, ist aber kein aktueller Release-Blocker mehr. |
| AskMe v2 Typed Context | grün | grün | grün | Erfüllt. Die aktiven v2-Packs pflegen `askme_contract` durchgängig; Typed-Context-Tests sind grün. |
| Kompakter Artefakttyp-Editor aus Cards | grün | grün | grün | Erfüllt. Der Superadmin-Flow ist verdrahtet, testbar und deckt die wichtigsten v2-Felder ab. |
| Guided Graph Bootstrap / Companion Tree | grün | grün | grün | Erfüllt. Pflichtbegleiter werden rekursiv aus dem v2-Vertrag aufgelöst; API- und Unit-Tests sind vorhanden. |
| Bulk-Import v2 struktur- und relationsbewusst | grün | gelb | grün | Erfüllt für den aktiven v2-Flow. Lead-Typ-Fallback, Companion-Erzeugung und relationsbewusste Anlage sind implementiert und regressionsseitig abgesichert; zusätzliche E2E-Breite bleibt als Komfort-QS sinnvoll. |
| Betriebsregeln für Archivierung, Migration, Rückfallpfad | grün | gelb | gelb | Teilweise erfüllt. Es gibt Migrations- und Betriebsdokumente, aber kein klar belegtes, domainpack-v2-spezifisches Rollback-/Go-Live-Playbook auf dem Niveau eines produktionsreifen Change-Verfahrens. |

## DoD-Auswertung Sprint 5.11

| DoD-Kriterium | QS-Status | Kurzbegründung |
|---|---|---|
| Ein aktualisiertes Domainpack-v2-Konzept mit Single-File-Vertrag, Kontextkanälen, Struktur-, Qualitäts-, AskMe-, Experten- und Bootstrap-Regeln liegt vor. | erfüllt | Konzept und Tickets sind konsistent, der Single-File-v2-Vertrag ist in Code und Daten angekommen. |
| Die aktiven Packs `core`, `innovation`, `hr`, `autoren`, `legal` liegen in der neuen Single-File-Struktur vor; alte aktive Packs sind archiviert. | erfüllt | Alle fünf Zielpacks besitzen `domainpack.v2.yaml`; Legacy-Packs sind archiviert. |
| Import/Export, Reseed und Validierung funktionieren mit Domainpacks v2 über die bestehenden Admin-Pfade weiter. | erfüllt | Loader-, Export-, Validierungs- und Admin-Pfade sind vorhanden und testgestützt. |
| Alle bestehenden Domainpack-abhängigen Funktionen der Anwendung sind auf Domainpacks v2 nachgewiesen. | erfüllt | Die produktionskritischen v2-Kernpfade sind in Code und gezielten Regressionen nachgewiesen; die verbleibende Lücke liegt vor allem in der Breite der Umgebungsstabilität, nicht mehr in der Fachlogik. |
| AskMe erzeugt artefakttyp- und graphspezifische Nachfragen und kann typbasierte globale Kontextartefakte einbeziehen. | erfüllt | AskMe-v2-Typed-Context ist in Code und Tests belastbar vorhanden. |
| Super-Admins können einen kompakten Artefakttyp-Editor direkt aus den Erzeugungs-Cards öffnen. | erfüllt | UI-Flow, Speichern und Regressionstests sind vorhanden. |
| Beim Start eines neuen Graphen aus einem Leitartefakt werden obligatorische Artefakte rekursiv bis Hop-Count drei vorgeschlagen. | erfüllt | `suggest_companion_tree()` und die API `/bootstrap-suggestions` sind implementiert und getestet. |
| Der Bulk-Import verwendet die Struktur des aktiven Domainpacks und legt Relationen auch für neu angelegte Artefakte korrekt an. | erfüllt | Lead-Artefakt, Pflichtbegleiter und Relationsanlage im selben Lauf sind implementiert; offene Restarbeiten betreffen vor allem breitere Workflow-QS, nicht die Kernfunktion. |
| Für Archivierung, Migration und Rückfallpfad existieren dokumentierte Betriebsregeln. | teilweise erfüllt | Dokumente und Mechanik existieren, aber der domainpack-v2-spezifische Rollback-/Rollout-Nachweis ist noch nicht stark genug. |

## Produktionsreife

Einschätzung: **produktionsreif für den aktiven Domainpacks-v2-Scope**.

Begründung:

- Die v2-Kernmechanik ist vorhanden und in den zuletzt offenen Risikopunkten gehärtet: Single-File-Packs, AskMe Typed Context, Bootstrap, kompakter Editor, Expertenauflösung und Bulk-v2-Kernlogik funktionieren zusammen.
- Die aktiven v2-Packs haben belastbare Vertragsdaten für AskMe, Qualitätsregeln, Expertenrollen und Companion-Strukturen; unbekannte Companion- und Expert-Referenzen werden jetzt strikt validiert.
- Die zuvor fachkritischen Abweichungen zwischen Laufzeitvertrag, Editor und MCP-Review-Rollen sind geschlossen. Der Hauptrestpunkt liegt derzeit eher in der Stabilität der breiten Testumgebung als in einer offenen Produktlogik.

Pragmatische Einordnung:

- **Ja für den aktiven Produktiveinsatz der fünf v2-Zielpacks:** die produktionskritischen Fachpfade sind geschlossen und gezielt regressionsseitig abgesichert.
- **Weiterhin sinnvoll als nächster QS-Schritt:** eine breitere Cross-Pack-Smoke-Matrix in stabiler CI-Umgebung, damit auch die Umgebungs- und Fixture-Stabilität dem Produktstand folgt.

## Historische Review-Tabelle

Die folgende Tabelle beschreibt den Befund des früheren Multi-File-Bestands und bleibt als Redesign-Hintergrund erhalten. Für die aktuelle Produktbewertung ist die QS-Matrix oben maßgeblich.

| Subfeature | Beschreibung laut Konzept bzw. Ticket | Tatsächliche Dateninhalte der Domainpacks | Tatsächlich implementierte Funktion in der Codebase |
|---|---|---|---|
| Artefakttyp-Identität und Basis-Metadaten | Domainpacks definieren laut `docs/konzept-domainpacks.md` die existierenden Artefakttypen inkl. Schema, Darstellung und Prompt-Repräsentation. Erwartet sind mindestens `slug`, `label`, `description`, optional `icon`, `class`, Wissensstatus. | 367 Typen in 5 Packs. `description` bei 119/367 Typen. `icon` bei 54/367 Typen. Starke Asymmetrie: `innovation-venture-hybrid-v1` pflegt diese Felder nahezu vollständig, `universal-core-v1` fast gar nicht. | `backend/app/services/domainpacks.py:get_domainpack_detail()` liefert pro Typ nur `slug`, `label`, `description`, `icon` plus einige abgeleitete Kennzahlen. Frontend zeigt diese Daten in Browse-UI und Picker (`frontend/src/api.ts`, `frontend/src/components/GraphCreatePickerScreen.tsx`). |
| Erklärung des Artefakts und wann man es braucht | Fachlich sollen Domainpacks den Zweck, Einsatzkontext und Nutzen eines Typs transportieren. In Konzept und Designer-Feature ist das über `description`, `llm_guidance`, `user_guidance` vorgesehen. | `description` ist nur teilweise befüllt. `llm_guidance` dagegen bei 361/367 Typen. `user_guidance` nur bei 50/367 Typen, faktisch fast nur im Venture-Pack. Es gibt also viel Zweckbeschreibung für die KI, aber wenig konsistente Nutzerguidance. | Für Nutzer wird fast nur `description` sichtbar gemacht. `llm_guidance` wird im Domainpack-Graph nur als Preview gekürzt angezeigt (`domainpacks.py:domainpack_graph_view`). Eine explizite Funktion "Wann nutze ich diesen Typ?" existiert in der Runtime nicht. |
| Sprache des Artefakts / Terminologie | Pack-Sprache und UI-Wording sollen laut Konzept über Terminologie und Domainpack-Wording steuerbar sein. Eine per-Typ-Sprachregel wäre für Artefakttypen denkbar, ist aber nicht explizit als Pflichtfeld beschrieben. | Alle 5 Packs haben `terminology.json` mit `default_locale` und `ui_overrides`. In `types.yaml` gibt es praktisch kein per-Typ-Sprachfeld. Nur vereinzelte Freitexte referenzieren Sprache indirekt. | `GET /domainpacks/{slug}/terminology` und `DomainpackTerminologyResponse` stellen Pack-Terminologie bereit. Für Artefakttypen selbst gibt es keine Runtime-Enforcement-Logik für Sprache. AskMe nutzt `user_language`, nicht Domainpack-Typsprache. Das ist ein echter Gap für das Redesign. |
| Notwendige Bestandteile und Inhaltsstruktur eines Artefakts | Laut Konzept und TKT-313 sollen Typen Struktur und Pflichtbestandteile definieren können, z. B. `required_components`, `optional_components`, `alternative_sets`, außerdem Komposition und Templates. | In aktuellen Packs sind die TKT-313-Runtime-Subset-Felder faktisch ungenutzt: `required_components`, `optional_components`, `alternative_sets`, `child_types`, `depends_on_types` jeweils 0/367. Dagegen ist `komposition` bei 101/367 Typen vorhanden, vor allem in `core-50-v1` und `innovation-venture-hybrid-v1`. | `backend/app/services/microplan_service.py` kann die TKT-313-Felder lesen, fällt in der Praxis aber fast immer auf `komposition.peers` zurück. Das heißt: Die Architektur für deterministische Strukturplanung ist da, die Domainpack-Datenbasis dafür aber nicht. |
| Relation zu anderen Artefakttypen | Domainpacks sollen Ontologie, erlaubte Beziehungen und Kardinalitäten definieren. Das ist ein Kernpunkt in `docs/konzept-domainpacks.md` und `docs/konzept-semanticnetwork.md`. | `beziehungsregeln` sind mit 366/367 Typen das mit Abstand bestgepflegte Artefakt-Feature. `komposition` existiert zusätzlich bei 101/367 Typen. | Mehrfach genutzt: `domainpacks.py` berechnet verbundene Typen für UI-Kennzahlen, `domainpack_graph_view()` baut daraus Typgraphen, `microplan_service.py` nutzt `komposition.peers`, der Designer visualisiert `beziehungsregeln` und Guided-Creation-Kanten. Dieses Subfeature ist fachlich und technisch am reifsten. |
| Qualitätskriterien für Inhalte des Artefakts inkl. Themen und Länge | Laut Konzept sollen Domainpacks Qualitätsanforderungen, Pflichtsektionen, Evidence-Regeln und AskMe-QA-Anker definieren. In Features und TKT-354 sind `quality_criteria` und `user_guidance` vorgesehen. | Überraschender Befund: `quality_criteria` ist in den aktuellen 367 Typen nirgends befüllt. Stattdessen gibt es `user_guidance.checklist`, `common_mistakes`, `good_examples`, `estimated_effort` bei genau 50 Typen, faktisch im Venture-Pack. Es gibt keine systematische Typlogik für Längenbereiche. | Die Runtime unterstützt beides: `domainpacks.py` zählt `quality_criteria` oder `user_guidance.checklist`; `ask_me_service.py` nutzt beides als Fokusfläche; UI zeigt nur die Anzahl. In der Realität funktioniert das Feature fast ausschließlich über `user_guidance.checklist`, nicht über `quality_criteria` wie konzeptionell vorgesehen. |
| Notwendige Kontext-Informationen eines Artefakts | Fachlich sollten Domainpacks steuern, welche Kontextfelder oder Zusatzinformationen für einen Typ notwendig sind. Konzept und Tests nennen hier `detail_fields` und artefaktspezifische Eingabefelder. | `detail_fields` sind nur bei 13/367 Typen befüllt. Beispiele liegen in `core-50-v1` und `legal-counsel-v1`. Es gibt keine flächige, konsistente Nutzung. | `backend/app/services/domainpacks.py:get_artifact_detail_fields()` liest `detail_fields`, fällt sonst auf generierte Default-Felder zurück. Das Feature existiert technisch, ist datenmäßig aber kaum tragfähig. |
| LLM-Guidance zur Erstellung eines Artefakts | Laut Konzept sind Artefakttypen funktionale Einheiten mit Prompt-Repräsentation. `llm_guidance` soll Purpose, Template, Tags, Prioritäten und Schreiblogik transportieren. | `llm_guidance` ist mit 361/367 Typen nahezu flächendeckend. Das ist das stärkste typspezifische Inhaltsfeld nach den Beziehungsregeln. | Die Runtime nutzt `llm_guidance` bislang nur begrenzt direkt. Klar belegbar sind: MVP-Trim-Heuristik in `domainpacks.py`, Preview im Domainpack-Graph und AI-Assist/Designer-Bearbeitung. Eine durchgehende, strukturierte Runtime-Nutzung für Generierung oder Editoren ist bisher nicht sichtbar. |
| AskMe-Guidance zur Erfassung notwendiger Inhalte | Laut Konzept und TKT-349/350/354 soll AskMe Domainpack-Wissen nutzen, um fehlende Inhalte gezielt abzufragen und gegen Qualitätskriterien zu prüfen. | Reale Datenbasis hierfür ist aktuell fast nur `user_guidance.checklist` aus 50 Venture-Typen. `quality_criteria` und `source_required` sind derzeit ungenutzt. | `backend/app/services/ask_me_service.py` liest Domainpack-Daten, baut Fokuslisten aus `quality_criteria` plus `user_guidance.checklist` und nutzt `source_required` als Zusatzregel. Technisch ist AskMe domainpack-aware, inhaltlich hängt die Qualität aber an wenigen reich modellierten Packs. |
| Verfügbare Experten für Review oder Erstellung | Laut Konzept sollen Packs domain-spezifische MCP-Experten und Rollen pro Artefakttyp deklarieren. | Alle 5 Packs haben `experts.yaml`. Es existieren 52 `artifact_roles`-Bindings insgesamt. Das ist vorhanden, aber deutlich weniger dicht als `beziehungsregeln` oder `llm_guidance`. | `backend/app/services/domainpack_experts.py` löst Experten per `artifact_roles` oder Intent auf. `backend/app/routes/artifact_mcp.py` nutzt diese Bindung für explizite Artefakt-Reviews. `domainpacks.py` rechnet `has_mcp_expert` und `mcp_expert_count` für die UI aus. Dieses Subfeature ist technisch echt aktiv. |
| Guided Creation / Startgerüste / Child-Vorschläge | Laut TKT-392–395 und Konzept sollen Typen Graph-Startpunkte, Skeleton-Artefakte und Kindvorschläge definieren. | `guided_creation` gibt es nur bei 9/367 Typen. `is_lead_artifact` nur bei 4/367. Zusätzlich existieren 8 `starter_graph.<profile>.json`-Dateien. Das Feature ist also selektiv, nicht breit. | `backend/app/services/domainpack_loader.py:load_guided_creation_contract()` ist die zentrale Runtime. Frontend nutzt das im Graph-Create-Picker und in Child-Suggestions. Für diese wenigen Typen ist die Implementierung real wirksam, aber die Datenbasis ist klein. |
| Format, Modus und Generation-Trigger | Laut TKT-FMT-344 und angrenzenden Format-Tickets sollen Typen Ausgabeformat, Editiermodus und Generierungs-Trigger definieren können. | `artifact_format`, `artifact_mode`, `generation_trigger` sind je 59/367-mal befüllt. Fast vollständig im Venture-Pack, punktuell in `core-50`, `enterprise`, `universal`, gar nicht im Legal-Pack. Zusätzlich gibt es 3 `format_policy.yaml`-Dateien, aber keine `format_defaults.yaml`. | Stark implementiert: `domainpack_loader.py:resolve_artifact_format()`, `format_router.py`, `artifact_validator.py`, `graphs.py` leiten Editierbarkeit aus `artifact_mode` ab und triggern `on_create`-Generierung über `get_type_generation_trigger()`. Die Runtime ist weiter als die Datenlage. |
| Inhaltliche Templates und Prompt-Struktur | Fachlich sollen Domainpacks auch Templates und Vorlagen für Inhaltserzeugung tragen. In Features und Designer-Dokumentation werden `artifact_templates.json` und LLM-Prompt-Struktur explizit genannt. | 4 Packs haben `artifact_templates.json`. Die Bindung zwischen Typ und Template ist oft nur implizit im Freitext von `llm_guidance`, nicht als klarer strukturierter Typ-Verweis. | Der Designer erklärt und bearbeitet `artifact_templates.json`. Für Artefakttypen selbst gibt es aber keine klar sichtbare schlanke Runtime-API "Typ X nutzt Template Y". Dieses Feature ist eher dateibasiert vorhanden als artefakttypisch klar modelliert. |
| Validierung, Policy und Format-Gates | Domainpacks sollen laut Konzept Qualitäts- und Policy-Gates tragen. TKT-FMT-344 erweitert Validator und Policies; Konzept nennt Evidence-Regeln und Policy-Gates. | Reale Pack-Daten sind dünn: 3 `format_policy.yaml`, 0 `source_required`, 0 `quality_criteria`. Policy-Ideen existieren konzeptionell stärker als in den Typdaten. | `backend/app/services/domainpack_validator.py` validiert Typfelder, `artifact_validator.py` prüft erlaubte Formate, `domainpack_loader.py` lädt Formatpolicies. Die technische Policy-Schicht existiert, wird von aktuellen Artefakttyp-Daten aber erst teilweise ausgenutzt. |
| Artefakttyp-spezifischer Editor in der Anwendung | Laut Feature #17 soll der Domainpack Designer Typlisten, Detailformulare, Guided Creation, AI-Vorschläge und Raw-Editing bieten. | Die Daten liegen heute in mehreren Dateien: `types.yaml`, `terminology.json`, `artifact_templates.json`, `experts.yaml`, `starter_graph.*.json`, optional `format_policy.yaml`. Artefakttyp-relevante Informationen sind also verteilt. | Der aktuelle Editor in `frontend/src/components/domainpack-designer/forms/TypeEditor.tsx` bearbeitet nur Basisfelder plus `user_guidance` und `guided_creation`. Wichtige Felder wie `komposition`, `beziehungsregeln`, `llm_guidance`, `detail_fields`, Experten-Zuordnung und Policies sind nicht im Kernformular integriert oder nur indirekt/roh editierbar. |
| Multi-File-Pack-Struktur vs. Single-File-Redesign | Das aktuelle Konzept beschreibt bewusst ein Multi-File-Runtime-Layout mit separaten Dateien für Typen, Terminologie, Templates, Policies, Experts und Starter Graphs. | In der Praxis nutzen alle 5 Packs dieses Multi-File-Modell. Artefakttyp-relevante Informationen sind über mindestens 3 bis 6 Dateien pro Pack verteilt. | Die Codebase ist stark auf dateispezifische Loader und Admin-Routen ausgelegt: `domainpacks.py`, `domainpack_loader.py`, `domainpack_validator.py`, `domainpacks_admin.py`, Designer-Page und Form-Utils arbeiten dateibezogen. Ein Single-File-Design würde daher nicht nur Daten vereinfachen, sondern die Loader- und Editor-Architektur deutlich bereinigen. |

## Wichtigste Befunde

- Die Runtime ist an mehreren Stellen weiter als die Domainpack-Daten. Das betrifft besonders `artifact_format`, `artifact_mode`, `generation_trigger`, AskMe-QA-Anker und Microplanning.
- Die aktuell reichste Artefakttyp-Modellierung steckt fast vollständig in `innovation-venture-hybrid-v1`. Viele andere Packs nutzen vor allem nur `beziehungsregeln` und `llm_guidance`.
- `beziehungsregeln` und `llm_guidance` sind die beiden wirklich tragenden Artefakttyp-Features im Bestand.
- `quality_criteria`, `source_required` und das TKT-313-Runtime-Subset sind fachlich vorgesehen und technisch unterstützt, aber in den aktuellen Packs praktisch leer.
- Der aktuelle Designer bearbeitet genau nicht die Felder, die für ein echtes Artefakttyp-Operating-Model am wichtigsten sind. Er fokussiert auf Basisfelder, `user_guidance` und Guided Creation, während Struktur, Relationen, Prompt-Logik und Expert-Mapping verteilt oder roh bleiben.

## Konsequenzen für das Redesign

### 1. Vereinfachter Artefakttyp-Editor

Ein vereinfachter Editor mit einem zentralen Textfeld pro Artefakttyp ist sinnvoll, wenn er sich auf die wirklich wirksamen Felder konzentriert und nicht die heutige Dateiverteilung nur kaschiert.

Empfohlener Minimal-Block pro Artefakttyp:

- Identität: `slug`, `label`, `description`, `icon`, `class`
- Struktur: notwendige Bestandteile, optionale Bestandteile, wichtige Kontextfelder
- Relationen: wichtigste abhängige oder verbundene Typen
- Guidance: Nutzerhinweise, Qualitätscheckliste, häufige Fehler, gute Beispiele
- KI: AskMe-/LLM-Guidance als kurze strukturierte Textabschnitte statt unstrukturiertem Langfeld
- Runtime: `artifact_format`, `artifact_mode`, `generation_trigger`
- Experten: Review-/Erstellungsrollen pro Typ
- Guided Creation: optionaler Start-/Child-Block

Nicht als Primär-Editorfeld starten:

- verteilte Datei-spezifische Spezialkonfigurationen
- heuristische Ableitungen wie UI-Kennzahlen
- große freie `llm_guidance`-Blöcke ohne feste Unterstruktur

### 2. Ablösung Multi-File durch Single-File Domainpack

Für das Redesign spricht die aktuelle Bestandslage klar für ein Single-File-Modell:

- Artefakttyp-Wissen ist heute logisch zusammengehörig, aber technisch zerschnitten.
- Der Editor muss deshalb mehrere Dateien synchron halten oder in Rohdateien ausweichen.
- Viele Soll-Features scheitern weniger an fehlender Runtime als an fragmentierter Authoring-Struktur.

Empfohlene Zielstruktur für ein Single-File-Pack:

- Pack-Metadaten
- Terminologie
- Artefakttypen als Liste strukturierter Blöcke
- Expert-Definitionen plus `artifact_roles`
- Guided-Creation-Defaults
- optionale Format-/Policy-Sektion

Wichtige Architekturregel:

- ein kanonisches Single-File-Authoring-Format
- daraus abgeleitete Runtime-Sichten oder kompilierte Indizes nur intern, nicht als Autorenmodell

### 3. Priorisierte Design-Entscheidung für die nächste Iteration

Für einen ersten tragfähigen Redesign-Schnitt sollten Artefakttypen im Editor nicht mehr als Sammlung technischer Felder modelliert werden, sondern als kompakter fachlicher Vertrag mit diesen fünf Kernfragen:

- Wozu dient dieser Typ?
- Was muss inhaltlich hinein?
- Welche anderen Typen braucht oder erzeugt er?
- Wie soll die KI damit arbeiten?
- Wer kann ihn reviewen oder erzeugen?

Wenn diese fünf Fragen in einem einzigen Artefakttyp-Block klar editierbar sind, lassen sich daraus die meisten heutigen Runtime-Funktionen ableiten. Umgekehrt erklärt genau diese Perspektive, warum das heutige Multi-File-Modell editorisch schwergewichtig und fachlich unübersichtlich wirkt.