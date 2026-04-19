# Spike Sprint 04: File Ingest And Embeddings

Status: draft
Scope: workbench

## Purpose

Add binary file ingestion and real embedding-based retrieval to the existing spike pipeline.

## Spike Step

[step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

## Hypotheses

1. A lightweight extraction pipeline (pdfminer, python-docx, openpyxl, pytesseract) is sufficient to normalize binary files into the existing `ProjectItem` source form without model changes.
2. Per-chunk embeddings stored in a local ChromaDB instance improve resolver ranking quality over the text-budget heuristic, especially for larger items.
3. Supporting both embedding and heuristic resolver paths simultaneously is feasible within the spike scope and useful for direct comparison.

## In Scope

- file upload endpoint and format extraction (PDF, DOCX, XLS, images)
- embedding generation per chunk via LiteLLM (OpenAI or Gemini embedding model)
- ChromaDB in-process vector store
- embedding-based resolver ranking path alongside existing heuristic
- file upload UI control in the context panel

## Out Of Scope

- persistent file storage beyond the running process
- chunking strategy changes
- production-grade multi-tenant vector store
- background or scheduled embedding jobs

## Planned Tickets

- [T13 File Upload And Text Extraction](#t13-file-upload-and-text-extraction)
- [T14 Embedding Generation](#t14-embedding-generation)
- [T15 Embedding-Based Resolver Path](#t15-embedding-based-resolver-path)
- [T16 File Ingest UI](#t16-file-ingest-ui)

## Demo Or Review Path

Upload a PDF, derive chunks and embeddings, then send a chat message and inspect which context items were selected and whether the rationale shows embedding-based or heuristic selection.

## Success Criteria

- at least three file formats produce usable extracted text
- embeddings are generated and stored for a multi-item project
- resolver selects different candidates when embedding mode is active
- file upload does not break the existing manual text-item flow

## Failure Signals

- extraction produces empty or garbage text for common file types
- embedding latency is too high to be interactive
- embedding resolver selects clearly worse context than the heuristic

## Expected Follow-Up

- promote toward MVP
- refine in another spike sprint
- discard

## Ticket Anchors

### T13 File Upload And Text Extraction

Add a `/ingest/file` multipart endpoint that extracts text from PDF, DOCX, XLS, and image files.

### T14 Embedding Generation

Replace the `vectorStatus` placeholder with real per-chunk embeddings stored in a local ChromaDB collection.

### T15 Embedding-Based Resolver Path

Extend the heuristic resolver with an optional cosine-similarity ranking path using stored chunk embeddings.

### T16 File Ingest UI

Add a file upload control to the item creation area so users can populate items from files.
