# Konzept-Add: Knowledge Fabric

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-executable-artifacts.md`, `docs/konzept-add-execution-runs.md`, `docs/knowledge-management-system-analyse-2026-03-08.md`, `docs/konzept-rag.md`, `docs/konzept-domainpacks.md`, `docs/konzept.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt die **Knowledge Fabric** für AIBoard.

Es beantwortet fünf Fragen:

1. Wie werden unterschiedliche Wissensarten in einem gemeinsamen Wirkmodell zusammengeführt?
2. Welche Wissensquellen sollen für Executable Artifacts gleichartig adressierbar sein?
3. Wie werden Relevanz, Priorität, Provenienz und Vertrauensgrad quellenübergreifend lesbar?
4. Wie verhält sich die Knowledge Fabric zu PromptAssembler, RAG, Domainpacks und Execution Runs?
5. Wie kann AIBoard von mehreren starken Wissensinseln zu einer konsistenten Wissensschicht weiterentwickelt werden?

Dieses Dokument bleibt bewusst **konzeptionell**. Es beschreibt kein finales Retrieval-Protokoll und kein finales DB-Schema.

---

## 2. Problemstellung

Das bestehende System verfügt bereits über starke Wissenspfade:

- Artefaktkontext
- Artefakt-Body und RAG-Chunks
- Dateien und OCR-Inhalte
- Feedback- und Trainingswissen
- Research Datasets
- Connector-Wissen
- Glossare, Guidelines und Domainpacks

Die strategische Lücke ist jedoch klar:

> Diese Wissensarten existieren weitgehend nebeneinander, aber noch nicht vollständig als gemeinsame Wissensschicht mit einheitlicher Nutzungslogik.

Dadurch entstehen typische Probleme:

1. Einige Wissensarten sind stark promptnah, andere nur indirekt wirksam.
2. Provenienz und Vertrauensgrad sind nicht über alle Pfade gleich lesbar.
3. Retrieval- und Priorisierungslogik unterscheidet sich implizit je Wissensart.
4. Ein Execution Run kann nicht immer klar ausdrücken, welche Wissensarten tatsächlich wie wirksam waren.
5. Mit wachsendem Systemumfang steigt die Gefahr semantischer Fragmentierung.

---

## 3. Begriffsdefinition

Die **Knowledge Fabric** ist die gemeinsame fachliche Schicht, über die AIBoard unterschiedliche Wissensarten:

- einheitlich adressieren,
- priorisieren,
- erklären,
- und in Artifact Actions wirksam machen kann.

Kurzform:

> Die Knowledge Fabric ist die einheitliche Wirk- und Zugriffsschicht für alle relevanten Wissensquellen des Systems.

Sie ersetzt nicht die einzelnen Speicherformen.  
Sie ordnet sie in ein gemeinsames Nutzungsmodell ein.

---

## 4. Leitprinzip

Für Executable Artifacts reicht es nicht, Wissen nur zu speichern.  
Wissen muss in konkreten Arbeitsmomenten gezielt, erklärbar und domänengerecht wirksam werden.

Die Leitregel lautet deshalb:

> Unterschiedliche Wissensquellen dürfen verschieden gespeichert sein, sollen aber in der Ausführung wie Bestandteile eines gemeinsamen Wissensraums behandelbar werden.

---

## 5. Welche Wissensarten die Fabric umfassen soll

Die Knowledge Fabric soll mindestens sieben Wissensarten zusammenführen.

### 5.1 Artifact Knowledge

Wissen aus Artefakt-Body, Artefaktkontext, strukturierten Feldern, Relationen und Nachbarartefakten.

Das ist der Kern der bestehenden Workbench.

### 5.2 File Knowledge

Wissen aus Artefaktdateien, OCR-Inhalten, Chunk-Embeddings, Tabellenextrakten und Dateivorschauen.

### 5.3 Research Knowledge

Wissen aus Research Datasets, Refresh-Historien, Evidence-Listen und daraus abgeleiteten Research-Strukturen.

### 5.4 Connector Knowledge

Wissen aus externen Quellen wie Drive, Gmail, Sheets, Slides, SharePoint, Kalendern oder weiteren Connectoren.

### 5.5 Feedback and Training Knowledge

Wissen aus angewendetem Feedback, Knowledge Items, IFTT-Regeln, Korrekturmuster und persönlichen oder tenantweiten Lernsignalen.

### 5.6 Domain Knowledge

Wissen aus Domainpacks, Glossaren, Guidelines, Policies, Qualitätskriterien, Typed Context und Expert-Rollen.

### 5.7 Expert Knowledge

Wissen, das nicht primär als Dokument vorliegt, sondern über Expertenprofile, Rollen, Capability-Signale oder delegierte Spezialexpertise eingebracht wird.

---

## 6. Was die Knowledge Fabric nicht sein soll

Die Knowledge Fabric ist **nicht**:

- ein einziger physischer Speicher für alles,
- ein pauschaler Vektorindex ohne Fachsemantik,
- ein Ersatz für Domainpacks,
- oder eine Blackbox, die „irgendwie Kontext zusammenmischt“.

Sie ist ein **geordnetes Nutzungsmodell**, kein monolithischer Datentopf.

---

## 7. Die vier Kernaufgaben der Knowledge Fabric

Die Fabric soll vier zentrale Aufgaben erfüllen.

### 7.1 Find

Relevantes Wissen für eine konkrete Artifact Action finden.

### 7.2 Weigh

Wissen nach Relevanz, Vertrauensgrad, Frische, Domänenregeln und Freigabestatus gewichten.

### 7.3 Explain

Sichtbar machen, warum eine Wissensquelle genutzt, priorisiert oder verworfen wurde.

### 7.4 Reuse

Wissen nicht nur einmalig prompten, sondern als wiederverwendbare Arbeitsgrundlage für Folgeaktionen und Folgeartefakte nutzbar halten.

---

## 8. Gemeinsame Lesart aller Wissensquellen

Unterschiedliche Wissensarten sollen konzeptionell entlang derselben Fragen lesbar werden:

1. Was ist die Quelle?
2. Was ist ihr Inhalt oder ihr Signal?
3. Wie frisch ist sie?
4. Wie belastbar ist sie?
5. In welchem Scope gilt sie?
6. Wie stark soll sie in dieser Action wirken?
7. Wie kann sie zitiert, geprüft oder zurückverfolgt werden?

Wenn eine Wissensquelle diese Fragen nicht beantworten kann, ist sie für die gemeinsame Fabric noch nicht sauber anschlussfähig.

---

## 9. Die sechs gemeinsamen Fabric-Dimensionen

Damit die Wissensquellen in einer gemeinsamen Ausführungslogik verwendbar werden, sollen sie konzeptionell entlang sechs Dimensionen beschrieben werden.

### 9.1 Scope

Für wen und wo gilt die Quelle?

Beispiele:

- Artefakt-lokal
- Graph-lokal
- Workspace-weit
- Tenant-weit
- Domainpack-weit
- nutzerspezifisch

### 9.2 Trust

Wie belastbar oder normativ stark ist die Quelle?

Beispiele:

- user-maintained
- AI-generated
- reviewed
- approved
- external
- policy-mandatory

### 9.3 Freshness

Wie zeitkritisch oder veraltet ist die Quelle?

Besonders relevant für:

- Research
- Connector-Snapshots
- operative Kennzahlen
- entscheidungsrelevante Artefakte

### 9.4 Relevance

Wie stark passt die Quelle zur konkreten Artifact Action?

Diese Dimension darf nicht nur semantisch, sondern auch fachlich bestimmt werden:

- Action-Typ
- Artefakttyp
- Domainpack-Regeln
- lokale Beziehungen
- Qualitäts- oder Outcome-Anlass

### 9.5 Provenance

Woher kommt die Quelle genau, und wie kann sie überprüft werden?

Beispiele:

- Artefakt-ID
- Datei- oder Chunk-Ref
- Connector-Snapshot
- Dataset-Version
- Feedback-Ref
- Expert-Delegation

### 9.6 Use Mode

Wie darf die Quelle in der Action wirken?

Beispiele:

- nur informieren
- priorisieren
- verpflichtend berücksichtigen
- als Evidenz zitieren
- nur Review-Hintergrund
- nur bei Nachfrage offenlegen

---

## 10. Fabric vor Prompt

Die Knowledge Fabric soll konzeptionell vor dem eigentlichen Prompting liegen.

Das heißt:

- nicht jede Quelle wird blind in den Prompt gegossen,
- sondern die Fabric entscheidet zuerst, welche Wissensarten für die konkrete Action relevant, zulässig und priorisiert sind.

Damit wird der PromptAssembler von einer reinen Sammelstelle zu einer nachgelagerten Ausgabeschicht der Wissenslogik.

Leitregel:

> Erst die Fabric bestimmt die wirksame Wissensauswahl. Dann der Prompt die sprachliche Verarbeitung.

---

## 11. Verhältnis zu RAG

RAG bleibt ein wichtiger Mechanismus, aber nicht die ganze Knowledge Fabric.

### RAG löst gut

- semantische Chunk-Auswahl
- lange Inhalte
- Datei- und Artefaktkontext
- hybride Suche über Inhalte

### Die Fabric muss zusätzlich lösen

- unterschiedliche Wissensarten gemeinsam behandeln
- Domainpack-Policies einbeziehen
- Approved-vs-Unapproved-Wirkung steuern
- Research und Connectoren gleichartig einordnen
- Feedback- und Regelwissen anschlussfähig machen
- Provenienz und Use Mode konsistent halten

Kurz:

> RAG ist ein Retrieval-Werkzeug innerhalb der Fabric, nicht die Fabric selbst.

---

## 12. Verhältnis zu Domainpacks

Domainpacks bleiben der fachliche Steuerungspunkt der Knowledge Fabric.

Sie sollen festlegen können:

- welche Wissensarten für einen Artefakttyp besonders wichtig sind,
- welche Quellen verpflichtend oder nachrangig sind,
- welche globalen Typkontexte bevorzugt werden,
- welche Qualitäts- und Policyquellen normativ wirken,
- welche Expertisen fachlich Vorrang haben.

Damit wird die Fabric nicht fachneutral, sondern **domänengesteuert**.

---

## 13. Verhältnis zu Execution Runs

Ein Execution Run soll künftig nicht nur zeigen, welche Inputs technisch genutzt wurden, sondern wie die Knowledge Fabric diese Inputs gewichtet hat.

Das bedeutet konzeptionell:

- welche Wissensarten wurden ausgewählt,
- welche wurden verworfen oder nur nachrangig verwendet,
- welche Quelle war verpflichtend,
- welche war schwach, aber hilfreich,
- welche hatte nur Review- oder Evidenzfunktion.

So wird die Wissensnutzung einer Action erklärbar statt implizit.

---

## 14. Priorisierung innerhalb der Fabric

Nicht jedes Wissen soll gleich stark wirken.

Ein sinnvolles Grundprinzip lautet:

1. **Normative und policy-relevante Quellen zuerst**  
   z. B. Guidelines, Domainpack-Regeln, verpflichtende Qualitätsquellen

2. **Freigegebenes und belastbares Fachwissen vor unsicherem Material**  
   z. B. approved Artefakte, verifizierte Evidence, freigegebene Datasets

3. **Lokal relevanter Kontext vor entferntem Globalwissen**  
   z. B. Zielartefakt, Nachbarn, Pflichtbegleiter

4. **Frisches, action-relevantes Wissen vor historischem Hintergrundwissen**

5. **Feedback- und Regelwissen als stil- oder qualitätssteuernde Schicht, nicht als unmarkierter Inhaltsersatz**

Diese Reihenfolge ist nicht starr für jeden Fall, aber fachlich robust genug als Basismodell.

---

## 15. Freigabe- und Vertrauenslogik

Die Fabric muss bestehende Status- und Freigabelogik ernst nehmen.

Beispielhafte Wirkungsunterschiede:

- `approved` Artefakte: starke fachliche Quelle
- `persisted_unapproved` Artefakte: nutzbar, aber reduziert gewichtet
- externe Connector-Treffer: hilfreich, aber mit Herkunfts- und Vertrauensmarkierung
- Research Datasets: stark, wenn freigegeben und frisch; vorsichtiger bei veraltetem Stand
- Feedback-/Knowledge-Items: eher steuernd und regelbildend als primäre Evidenz

Die Fabric wird dadurch nicht nur relevant, sondern auch **verantwortungssensitiv**.

---

## 16. Wissensverdichtung und Kanonisierung

Eine gemeinsame Fabric braucht nicht nur Retrieval, sondern auch Verdichtung.

Ohne Verdichtung droht:

- Kontext wächst append-only,
- Chunks und Antworten vervielfachen sich,
- ähnliche Wissenssignale konkurrieren,
- Nutzer verlieren die Übersicht über „rohes“ und „kanonisches“ Wissen.

Deshalb ist ein wichtiges Folgeprinzip:

> Die Fabric soll rohes Wissen langfristig in kuratiertere, referenzierbare Wissensobjekte überführen können.

Beispiele:

- Ask-Me-Kontext → verdichteter Briefing-Stand
- viele Findings → kuratierte Missing-Requirements-Sicht
- Research-Refreshes → freigegebener aktualisierter Datensatz
- Feedback-Muster → bestätigte Regel oder Guideline

---

## 17. Explainability der Wissensnutzung

Die Fabric muss nicht nur Wissen verwenden, sondern diese Verwendung auch erklärbar machen.

Mindestens konzeptionell sichtbar werden soll:

- welche Wissensarten in einem Run wirklich gewirkt haben,
- warum bestimmte Quellen priorisiert wurden,
- warum andere verworfen oder reduziert gewichtet wurden,
- welche Evidenz das Ergebnis hauptsächlich trägt,
- welche Konflikte in der Wissenslage bestanden.

Diese Explainability ist nicht nur UX-Zusatz, sondern Grundlage für Review, Debugging und Vertrauen.

---

## 18. Fabric und Executable Artifacts

Für Executable Artifacts ist die Knowledge Fabric keine Nebenfunktion, sondern Kerninfrastruktur.

Denn Artifact Actions wie:

- `refresh`
- `validate`
- `derive`
- `compare`
- `outcome_check`

leben genau davon, dass verschiedene Wissensarten nicht isoliert, sondern gemeinsam wirksam werden.

Beispiele:

- `refresh` braucht Artefaktstand + Research + Connector-Delta + evtl. neue Dateien
- `validate` braucht Quality Contract + Evidence + Guidelines + ggf. Expert Review
- `derive` braucht Quellartefakt + Nachbarartefakte + Domainpack-Logik + belastbare Zusatzquellen
- `outcome_check` braucht freigegebenen Stand + spätere Realitätssignale + ggf. Monitoring- oder Researchwissen

---

## 19. Domänenstabilität

Die Knowledge Fabric soll domänenübergreifend gleich funktionieren, auch wenn die Prioritäten je Domain variieren.

Sie muss sowohl tragfähig sein für:

- Strategie und Marktanalyse
- Produkt- und Discovery-Arbeit
- Consulting-Artefakte
- Research-lastige Wissensarbeit
- governance- oder policy-nahe Domänen

Der gemeinsame Kern bleibt:

- gleiche Wissensdimensionen
- gleiche Provenienzlogik
- gleiche Relevanzfrage
- gleiche Trennung zwischen Quelle, Gewichtung und Wirkung

---

## 20. Nicht-Ziele dieses Konzepts

Dieses Dokument legt bewusst nicht fest:

- ein finales Retrieval-API-Design,
- konkrete Rankingformeln,
- ein endgültiges Embedding- oder Indexschema,
- UI-Layouts für Quellen- oder Impact-Transparenz,
- oder die genaue technische Vereinheitlichung aller Speicherformen.

Diese Themen gehören in spätere Anschlusskonzepte oder Umsetzungsdesign.

---

## 21. Offene Folgefragen

Die wichtigsten Anschlussfragen nach diesem Dokument sind:

1. Wie sieht ein gemeinsames Retrieval Interface für alle Wissensarten aus?
2. Wie werden Scope, Trust, Freshness und Use Mode technisch konsistent repräsentiert?
3. Welche Wissensarten müssen zwingend chunk- und embeddingfähig sein, welche nicht?
4. Wie wird Wissen kuratiert und kanonisiert, ohne Rohwissen zu verlieren?
5. Wie werden Fabric-Entscheidungen in Runs, Review, Why und Trace sichtbar?

---

## 22. Kurzfazit

Die Knowledge Fabric ist der Schritt von vielen guten Wissenspfaden zu einem gemeinsamen Wissenswirkmodell.

Sie sorgt dafür, dass Artefakte, Dateien, Research, Connectors, Feedback, Domainwissen und Expertenwissen nicht nur nebeneinander existieren, sondern in Artifact Actions abgestimmt, priorisiert und erklärbar zusammenwirken.

Die Leitidee lautet:

> AIBoard braucht nicht nur mehr Wissen. Es braucht eine gemeinsame Logik dafür, wie Wissen aus unterschiedlichen Quellen zusammen wirksam wird.