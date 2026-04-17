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
