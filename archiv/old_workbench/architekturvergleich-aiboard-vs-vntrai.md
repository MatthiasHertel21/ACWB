# Architekturvergleich: aiboard vs. vntrAI

Stand: 8. März 2026

## 1. Ziel

Dieses Dokument vergleicht die Architektur von **aiboard** mit der bereitgestellten Architektur von **vntrAI** und bewertet:

- strukturelle Unterschiede,
- jeweilige Vorteile und Nachteile,
- relativ einfach übernehmbare Muster in beide Richtungen.

---

## 2. Kurzüberblick

### aiboard

- Architekturtyp: **Modular Monolith**
- Backend: FastAPI + SQLAlchemy + Alembic
- Frontend: React + Vite + React Query + Zustand
- Daten/Jobs: Postgres + Redis + RQ + BackgroundTasks
- Betrieb: Docker Compose, eigener API-Server

### vntrAI

- Architekturtyp: **BaaS-zentrierte Architektur** (Supabase + Edge Functions)
- Backend-Layer: DB + Auth + Storage + Realtime + Edge Runtime im BaaS
- Frontend: React SPA mit Supabase-Client
- Betrieb: stark plattformbasiert, serverless-lastig

---

## 3. Direkter Vergleich nach Dimensionen

| Dimension | aiboard | vntrAI | Einordnung |
|---|---|---|---|
| Delivery-Speed | hoch | sehr hoch | vntrAI profitiert von BaaS-Komplettdiensten |
| Architekturkontrolle | sehr hoch | mittel | aiboard hat mehr technische Souveränität |
| Vendor-Lock-in-Risiko | mittel | hoch | vntrAI ist stark an Supabase gekoppelt |
| Betriebsflexibilität | hoch | mittel | aiboard kann Worker/Runtime frei gestalten |
| Typsicherheit DB→UI | mittel bis hoch | hoch | vntrAI hat sehr starke generierte DB-Typkette |
| Realtime-Integration | mittel | hoch | vntrAI hat Realtime nativ im Plattformkern |
| Test-/Refactoring-Eignung | hoch | mittel | aiboard hat robustere Basis für kontrolliertes Refactoring |
| Governance/Domain-Modell | hoch | mittel bis hoch | aiboard punktet mit Domainpack-/Validator-Orientierung |

---

## 4. Vorteile von aiboard gegenüber vntrAI

1. **Technische Souveränität**  
   Eigene API- und Service-Layer erlauben gezielte Entscheidungen bei Security, Runtime, Observability und Deployment.

2. **Geringere Plattformabhängigkeit**  
   Kernfähigkeiten hängen nicht an einem einzelnen BaaS-Anbieter.

3. **Geeigneter für komplexe Langläufer**  
   Queue/Worker-Muster passt besser zu langlaufenden oder mehrstufigen KI-Prozessen als reine Edge-Timeout-Fenster.

4. **Stärkere Refactoring-Kontrolle**  
   Der Modular-Monolith ist gut in Domänenmodule überführbar, ohne Plattformwechsel.

5. **Gute Governance-Basis**  
   Domainpack- und Validierungsmechaniken bieten einen klaren Rahmen für fachliche Qualität.

---

## 5. Vorteile von vntrAI gegenüber aiboard

1. **Sehr hohe Umsetzungs­geschwindigkeit**  
   Auth, Storage, Realtime und Edge-Funktionen sind sofort verfügbar.

2. **Konsistente End-to-End-Typisierung**  
   Generierte Supabase-Typen senken Integrationsfehler zwischen DB und Frontend.

3. **RLS als starker Sicherheitsanker**  
   Datenzugriffskontrolle auf Datenbankebene ist ein robustes Multi-Tenant-Muster.

4. **Leichte Feature-Isolation über Edge Functions**  
   Kleine serverless Einheiten fördern parallele Entwicklung.

5. **Realtime-UX schneller umsetzbar**  
   Realtime ist ohne zusätzliche Infrastruktur direkt nutzbar.

---

## 6. Nachteile / Risiken im Vergleich

### aiboard (aktuell)

- Große Kernmodule (z. B. zentrale Frontend-/API-Dateien) erzeugen Wartungs- und Regressionsrisiken.
- Uneinheitliche Async-Pfade (RQ + BackgroundTasks + Worker) erschweren Betriebstransparenz.
- Konfigurationsdrift zwischen Umgebungen ist möglich, wenn Profile nicht strikt gehärtet sind.

### vntrAI (aktuell)

- Höheres strukturelles Vendor-Lock-in.
- Betriebsreife-Risiko ohne starke Test-/Monitoring-Gates.
- Edge-Timeout-Risiken bei langen Agenten- oder Orchestrierungsflüssen.
- Plattformweite Sicherheitsqualität hängt von konsequenten Funktionsmustern ab.

---

## 7. Was aiboard relativ einfach von vntrAI übernehmen kann

1. **React-Query-Standards zentralisieren** (stale/gc/retry/error)
2. **Query-Key-Factory etablieren** (konsistente Invalidation)
3. **DB→Frontend-Typ-Pipeline stärken** (automatisierter Typabgleich)
4. **Pagination als Pflichtmuster** für Listenpfade
5. **Globales Error-/Telemetry-Muster** für schnellere Incident-Diagnose

---

## 8. Was vntrAI relativ einfach von aiboard übernehmen kann

1. **Capability-basiertes Rechtekonzept** zusätzlich zu Rollen
2. **Dünnere Handler + klarere Service-Schicht** für bessere Wartbarkeit
3. **Striktere Tenant-Kontextführung** in jedem Request-/Task-Pfad
4. **Architektur-Roadmap mit messbaren KPIs** (LOC, Traceability, Contracts)
5. **Stärkere Contract-/Regression-Tests** für Kernflows

---

## 9. Strategische Einordnung

- **Wenn Geschwindigkeit für neue Features Priorität 1 ist:** vntrAI-Ansatz ist kurzfristig vorteilhaft.
- **Wenn langfristige Kontrollierbarkeit, Governance und planbare Skalierung Priorität 1 sind:** aiboard-Ansatz ist belastbarer.

Empfehlung für aiboard: den aktuellen Modular-Monolith beibehalten, aber gezielt die „schnellen Hebel“ aus vntrAI übernehmen (Query-Standards, Typ-Pipeline, Telemetry-Konventionen), statt auf einen vollständigen BaaS-Umbau zu setzen.

---

## 10. Nächste Schritte (optional)

1. Gemeinsame Bewertungsmatrix im Team priorisieren (Impact × Aufwand × Risiko).
2. 30-Tage-Umsetzungsplan für 5 Quick Wins definieren.
3. Nach 6 Wochen Erfolg anhand technischer KPIs messen (Fehlerrate, API-Latenz, Regressionsquote, MTTR).
