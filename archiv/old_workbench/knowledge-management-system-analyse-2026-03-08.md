# Analyse des Knowledge-Management-Systems (aiboard)

Stand: 8. März 2026

## Ziel und Scope

Diese Analyse beantwortet systematisch drei Fragen je Feature:

1. Wo entsteht Knowledge?
2. Wie wird es verwaltet?
3. Wie wird es verwendet?

Zusätzlich folgt eine strategische Gesamteinschätzung mit Stärken, Risiken und Prioritäten.

Scope dieser Analyse:
- Backend-Implementierung in Routes, Services, Models
- Prompt-Zusammenbau und Retrieval-Pfade
- Ingestion aus Dokumenten, Dateien, Feedback, Ask-Me, Research und Connectors

Nicht im Scope:
- UX-Detailtiefe des Frontends
- Betriebsmetriken aus Produktivdaten (nur Code- und Datenmodell-Sicht)

---

## Architektur-Kern des KM-Systems

Das KM-System ist kein einzelnes Modul, sondern ein Verbund aus:

- Wissensquellen (Feedback, Dokumente, Dateien, Connectors, Ask-Me, Research)
- Persistenzmodellen (KnowledgeItem, KnowledgeDoc, DocumentChunk, ArtifactChunkEmbedding, ArtifactContextRevision, ResearchDataset, Connector-Metadaten)
- Retrieval- und Prompt-Schicht (retrieve_chunks_tier, retrieve_hybrid, PromptAssembler)
- Governance/Operations (RAG-Queue mit Cost-Caps, Status-Lifecycle, Audit-/Trace-Events)

Das erzeugt ein mehrstufiges KM-Modell:

- Stufe A: Rohwissen entsteht in Interaktionen und Uploads.
- Stufe B: Wissen wird strukturiert (Chunking, Embeddings, Kontext-Revisionshistorie).
- Stufe C: Wissen wird in Generierung und Entscheidungen eingespeist (Prompt/RAG).

---

## Feature-für-Feature Analyse

### 1) Feedback-Learning (Knowledge Items)

Wo entsteht Knowledge?
- Beim Anwenden von Feedback auf Artefakte wird ein KnowledgeItem aus dem angewendeten Feedback-Text erzeugt.
- Quelle ist die Feedback-ChatMessage (message_kind=feedback), die in Wissen überführt wird.

Wie wird es verwaltet?
- Persistenz als knowledge_items mit Tenant- und User-Scope.
- Lifecycle: active oder deactivated.
- API erlaubt Listing, Filtern (status, artifact_type, expert_slug), Deaktivieren und Reaktivieren.

Wie wird es verwendet?
- Primär als explizites Lernregister und Governance-Schicht für menschliches Feedbackwissen.
- Im aktuellen Stand ist die direkte Einbindung in Retrieval/Prompt weniger dominant als bei Chunk-/Dateiwissen.

Einschätzung
- Stark für Nachvollziehbarkeit und Lernhistorie.
- Strategische Lücke: klare, standardisierte Rückkopplung in den Prompt-/Retrieval-Flow sollte noch stärker operationalisiert werden.

### 2) Workspace-Dokument-Ingestion (KnowledgeDoc + DocumentChunk)

Wo entsteht Knowledge?
- Beim Upload von text/markdown in einen Workspace.
- Dokumentinhalt wird über Heading-basiertes Chunking in strukturierte DocumentChunks zerlegt.

Wie wird es verwaltet?
- KnowledgeDoc speichert Datei-Metadaten, Größe, Status (queued/chunked/failed).
- DocumentChunk speichert chunk_index, heading_path, char_start/end, chunk text.
- APIs für Upload, Listing, Detail, Chunk-Listing und Löschen.

Wie wird es verwendet?
- Dient als strukturierter Wissensspeicher für nachgelagerte Verarbeitung.
- Direkte Kopplung in den PromptAssembler ist im Vergleich zu ArtifactChunkEmbedding weniger direkt ausgeprägt.

Einschätzung
- Gute Basis für strukturierte Wissensaufnahme.
- Strategische Lücke: stärkere, standardisierte Brücke von DocumentChunks in den operativen Retrieval-Pfad erhöht den Nutzwert deutlich.

### 3) Artifact-Datei-Ingestion (ArtifactFile + ArtifactChunkEmbedding)

Wo entsteht Knowledge?
- Beim Upload von Dateien an ein Artefakt (PDF, Office, CSV, Text, Markdown, OCR-Bilder).
- Extraktion wandelt Binärinhalte in Text, anschließend Chunking + Embedding.

Wie wird es verwaltet?
- ArtifactFile hält Dateiinhalt, MIME, Größe, extraction_status (queued/running/done/failed).
- ArtifactChunkEmbedding speichert chunks je source_field=file:<id>, inkl. embedding_json und chunk_type.
- Hintergrundverarbeitung via schedule_embed_artifact_file.
- Endpunkte für Liste, Detail, Preview, Usage und Löschung inkl. Embedding-Cleanup.

Wie wird es verwendet?
- PromptAssembler injiziert extrahierten Datei-Kontext (zuerst semantisches Retrieval, dann Fallback auf geordnete Chunks).
- Quellen werden mit stabilen Source-Tags markiert.
- Damit ist Datei-Wissen klar produktiv im Generierungsprozess verankert.

Einschätzung
- Einer der reifesten KM-Pfade (Entstehung, Verwaltung, Verwendung sind geschlossen).
- Positiv: guter Fallback-Mechanismus bei fehlenden Embeddings.

### 4) RAG für Artefakt-Body/Context (2-Tier + Hybrid)

Wo entsteht Knowledge?
- Beim Embedding von Artefaktinhalt in Chunk- und optional Summary-Repräsentationen.
- Chunkwissen entsteht aus body/context und Datei-Quellen in artifact_chunk_embeddings.

Wie wird es verwaltet?
- Artifact.embedding_status steuert Lifecycle (pending/running/done/failed).
- RagEmbeddingJob bildet Queue, Idempotenz, Retry und Dead-Letter-Lifecycle ab.
- Tenant-Cost-Caps (soft/hard) verhindern unkontrollierte Embedding-Kosten.

Wie wird es verwendet?
- retrieve_chunks_tier liefert top-k semantisch passende Chunks für Prompt-Kontext.
- retrieve_hybrid kombiniert Vektorähnlichkeit + lexikalische Überlappung + MMR-Dedup.
- PromptAssembler nutzt RAG bei langen Inhalten; sonst Smart-Excerpt.

Einschätzung
- Sehr gute operative Nutzung im Kernflow.
- Reifegrad hoch, besonders durch Hybrid-Retrieval und Budget-Logik im PromptAssembler.

### 5) Ask-Me Sessions (Interview-basiertes Wissenswachstum)

Wo entsteht Knowledge?
- In adaptiven Fragesessions (Optionen + Freitext), inklusive Prefetch/Replan-Logik.
- Jede Antwort erzeugt neues kontextuelles Wissen.

Wie wird es verwaltet?
- AskMeSession hält Fragen, Antworten, Cache und Session-Status.
- Antworten werden sofort in ArtifactContextRevision gemerged.
- Konflikte (gleiche Frage, andere Antwort) werden erkannt und markiert.

Wie wird es verwendet?
- Kontext fließt als BRIEFING/CONTEXT in den PromptAssembler ein.
- Dadurch wird interviewbasiertes Wissen direkt für spätere Generierung nutzbar.

Einschätzung
- Starker Mechanismus für inkrementelles, benutzergetriebenes Wissensaufbauen.
- Risiko: Kontextrevision wächst append-only; mittelfristig sind Verdichtung/Normalisierung wichtig.

### 6) Connector-Ingestion (Google Sheets / Google Slides)

Wo entsteht Knowledge?
- Beim Ingest externer Quellen (Sheets/Slides) über OAuth-Connectoren.
- Entsteht als kanonische Blockstruktur (embed_reference, table, text_markdown) mit Snapshot-Provenienz.

Wie wird es verwaltet?
- Connector-Modell speichert source_ref, Tokens (verschlüsselt), Snapshot-Metadaten, Scheduling.
- Refresh-Log und TraceEvents bilden Änderungs- und Auditspur.
- Ownership-Checks und Revoke-Endpunkte sichern Zugriffe.

Wie wird es verwendet?
- Wissen wird als read-only Artefaktblöcke in den Arbeitskontext eingebracht.
- Nutzung ist vorrangig über Artefaktdarstellung und Folgeprozesse; indirekt auch für Prompt-Kontext, wenn Artefaktinhalte weiterverarbeitet werden.

Einschätzung
- Stark in Herkunftstransparenz und Refreshbarkeit.
- Strategische Lücke: noch wenig direkte semantische Vereinheitlichung mit dem Embedding-Pfad.

### 7) Research Datasets (externe Wissensbasis mit Refresh-Historie)

Wo entsteht Knowledge?
- Bei Anlage/Aktualisierung von ResearchDataset-Content.
- Bei Refresh entsteht zusätzlich Änderungswissen (Hashes, Delta-Metrik, significant_change).

Wie wird es verwaltet?
- ResearchDataset + ResearchDatasetRefresh als getrennte Entitäten.
- Historisierung von inhaltlichen Änderungen und Trigger-Herkunft (manual/scheduled).

Wie wird es verwendet?
- Dient als kuratierte externe Wissensquelle und Monitoring-Objekt.
- Direkte Einbindung in Prompt/RAG ist im aktuellen Stand weniger explizit als bei Artefaktdateien.

Einschätzung
- Gute Governance-Struktur.
- Strategische Lücke: operativer Verbrauch im Generierungsfluss sollte klarer integriert werden.

### 8) Domainpacks als Wissensrahmen

Wo entsteht Knowledge?
- In Domainpack-Dateien (Typdefinitionen, Qualitätskriterien, Terminologie, optional Expertenkonfiguration).
- Zusätzlich tenant-spezifisch durch Overlay-Patches auf Variant-Ebene.

Wie wird es verwaltet?
- Versionierte Domainpacks mit Manifest und Hash.
- Resolved-Pack-Mechanismus kombiniert Base, aktive Packs und Overlays.

Wie wird es verwendet?
- Ask-Me nutzt Domainpack-Qualitätskriterien zur Frageplanung.
- Weitere Services nutzen Domainpack-Typen/Regeln indirekt zur Strukturierung.

Einschätzung
- Domainpacks sind das strategische Metawissen des Systems.
- Stärke: trennscharfe Domänensteuerung ohne Codeänderung.

---

## Querschnittliche Bewertung entlang der drei KM-Fragen

### A) Wo entsteht Knowledge?

Stark abgedeckt:
- Interaktives Wissen: Feedback, Ask-Me
- Dokument-/Dateiwissen: Upload + Extraktion + Chunking
- Externes Wissen: Connectors, Research-Datasets
- Metawissen: Domainpacks

Ergebnis:
- Knowledge-Entstehung ist breit und resilient über mehrere Kanäle umgesetzt.

### B) Wie wird Knowledge verwaltet?

Stark abgedeckt:
- Saubere Persistenzmodelle mit Tenant-Isolation
- Status- und Lifecycle-Felder pro Wissensobjekt
- Audit-/Trace-Pfade für kritische Flows
- Queue/Retry/Cost-Control für Embedding-lastige Verarbeitung

Risiken:
- Teilweise fragmentierte Wissensspeicher (KnowledgeItem vs ContextRevision vs Chunks vs Research).
- Begrenzte systemweite Normalisierung/Versionierung über alle Wissensarten hinweg.

### C) Wie wird Knowledge verwendet?

Stark abgedeckt:
- Operativ sehr gut bei Artifact-RAG und Datei-Kontext
- PromptAssembler integriert Kontext, Chunks, Dateien, Source-Tags und Budgetsteuerung

Schwächer abgedeckt:
- Einheitliche Verwendung von KnowledgeItems, KnowledgeDocs und ResearchDatasets im gleichen Retrieval- und Prompt-Standard.

---

## Strategische Gesamteinschätzung

### Gesamturteil

Das KM-System ist bereits leistungsfähig und praxisnah: Es kann Wissen aus vielen Quellen aufnehmen, mit Governance-Metadaten versehen und in Kernpfaden (insbesondere Artefaktbearbeitung via RAG) wirksam nutzen.

Strategisch befindet es sich in einer Übergangsphase:
- von mehreren starken, aber teils separaten Wissensinseln
- hin zu einer einheitlich orchestrierten Knowledge-Fabric.

### Reifegrad (qualitativ)

- Entstehung: hoch
- Verwaltung: mittel bis hoch
- Verwendung: mittel bis hoch (sehr hoch in Artifact-RAG, mittel in übrigen Wissenssträngen)
- Gesamtreife: solide fortgeschritten, mit Integrationspotenzial

### Top-Stärken

- Mehrkanalige Wissensaufnahme (interaktiv, dokumentenbasiert, extern)
- Gute technische Tiefe im Retrieval (Tiered + Hybrid + MMR)
- Gute Governance-Bausteine (Statusmodelle, Cost-Caps, Audit-Events)
- Domainpacks als strategischer Hebel für domänenspezifische Qualität

### Top-Risiken

- Semantische Fragmentierung zwischen Wissensarten
- Unterschiedliche Nähe zum Prompt-Kern (einige Quellen sind nur indirekt wirksam)
- Potenziell steigende Komplexität bei wachsender Datenmenge ohne übergreifende Wissensverdichtung

### Strategische Prioritäten (empfohlen)

1. Einheitliches Knowledge-Retrieval-Interface über alle Wissensquellen
- Ziel: KnowledgeItems, KnowledgeDocs, ResearchDatasets und Connector-Blöcke in denselben Retrieval-Standard bringen.

2. Wissensverdichtung und Kanonisierung
- Ziel: Append-only Kontext- und Chunk-Wissen regelmäßig in kuratierte, referenzierbare Wissensobjekte überführen.

3. Stärkere Nutzungsmetriken je Wissensquelle
- Ziel: messbar machen, welche Quelle tatsächlich Prompt-Impact hat (nicht nur gespeichert ist).

4. Provenienz-Ende-zu-Ende vereinheitlichen
- Ziel: einheitliche Source- und Confidence-Semantik über alle Wissenspfade.

5. Domainpack-gestützte Wissenspolitik
- Ziel: pro Domäne definieren, welche Wissensarten Priorität im Retrieval erhalten.

---

## Evidence (Codepfade)

Kernpfade dieser Analyse:
- backend/app/routes/knowledge.py
- backend/app/routes/chat.py
- backend/app/routes/artifact_files.py
- backend/app/routes/connectors.py
- backend/app/routes/research.py
- backend/app/routes/ask_me.py
- backend/app/services/embedding_service.py
- backend/app/services/prompt_assembler.py
- backend/app/services/context_service.py
- backend/app/services/ask_me_service.py
- backend/app/services/connector_service.py
- backend/app/services/rag_queue.py
- backend/app/services/domainpacks.py
- backend/app/models/models.py


## Fazit in einem Satz

aiboard hat ein starkes, bereits produktiv wirksames KM-Fundament; der größte strategische Hebel liegt jetzt in der Vereinheitlichung der Wissensinseln zu einem konsistenten, quellenübergreifenden Retrieval- und Wirkmodell.