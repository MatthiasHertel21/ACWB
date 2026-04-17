# Chunking Strategy v1 (Serious Results)

## Ziel

Große Fachdokumente sollen mit hoher inhaltlicher Treue in Graph-Strukturen überführt werden, ohne 429-Spitzen und ohne inhaltliche Zerstückelung durch zu kleine Chunks.

## Kernprinzip: 2-stufiges Chunking

1. **Struktur-Chunk (Inhaltstreue)**
   - Segmentierung entlang Überschriften/Absätzen/Listenblöcken (nicht blind nach Zeichen zählen).
   - Zielgröße: **12k–20k Zeichen**, Hard-Cap: **24k Zeichen**.
   - Overlap: **600–1000 Zeichen** (am Abschnittsende/-anfang), damit Referenzen über Chunk-Grenzen erhalten bleiben.

2. **Verarbeitungs-Chunk (LLM-Stabilität)**
   - Ein Struktur-Chunk wird für den eigentlichen LLM-Schritt in kleinere Ausführungsfenster geteilt.
   - Zielgröße: **6k–10k kompakte Zeichen** (Whitespace-normalisiert), konfigurierbar.
   - Overlap: **400–800 kompakte Zeichen**.

## Warum das besser ist als kleine Einheits-Chunks

- Große Struktur-Chunks erhalten Argumentationsketten, Definitionen und Abhängigkeiten.
- Kleine Ausführungsfenster reduzieren Fehlerrisiko und Token-Spitzen.
- Die Kombination erlaubt beides: **fachliche Qualität** und **Betriebsstabilität**.

## Pipeline (TKT-135 kompatibel)

1. `import_run_id` starten.
2. Dokument in Struktur-Chunks segmentieren und persistieren.
3. Je Struktur-Chunk verarbeitungsfähige Ausführungs-Chunks erzeugen.
4. Pro Ausführungs-Chunk GraphPatch-Entwurf erzeugen (mit `trace_id`).
5. Teilresultate pro Struktur-Chunk zusammenführen (deduplizieren, Konflikte markieren).
6. Gesamtergebnis als bestätigbaren Patch-Stapel bereitstellen.

## Limits-Profiling (TKT-136 Bezug)

- **Standard-Profil:** konservativ, für normale Chat-Nutzung.
- **Serious-Profil:** höhere Limits für Langtextarbeit, nur in Kombination mit obiger Chunk-Pipeline.

Empfohlene Werte sind in [docs/konzept.md](konzept.md) Abschnitt 16.4 und [docs/backlog-phase0-phase1.md](backlog-phase0-phase1.md) `TKT-136` dokumentiert.

## Qualitätsregeln

- Kein stilles Truncation: Überschreitung führt zu klarer `422 payload_limit_exceeded`-Antwort.
- Jeder erzeugte GraphPatch muss auf Quell-Chunk/Offset referenzieren.
- Retry nur für fehlgeschlagene Chunks, nicht für den gesamten Lauf.
- Deterministische Reihenfolge über `chunk_index` + `import_run_id`.

## Sofort nutzbare Arbeitsweise bis Umsetzung

- Lange Inputs nicht als Einzelturn senden.
- Pro Abschnitt arbeiten (Heading-basiert), dann Ergebnisse iterativ in den Kontext übernehmen.
- Bei Bedarf Tenant-seitig auf `serious`-Profil wechseln, sobald TKT-136 implementiert ist.
