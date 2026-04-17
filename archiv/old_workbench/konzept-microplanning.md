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
