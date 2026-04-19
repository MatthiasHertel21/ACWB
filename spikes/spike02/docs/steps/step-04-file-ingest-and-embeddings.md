# Step 04: File Ingest And Embeddings

Status: draft
Scope: workbench

## Purpose

This step tests whether Project Items can be populated from uploaded binary files (PDF, DOCX, XLS, images) and whether a real vector embedding layer improves context retrieval compared to the text-chunk baseline from Step 02.

## Depends On

- [step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)
- [concept-add-project-and-shared-context-model.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-project-and-shared-context-model.md)
- [concept-add-context-resolver.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-context-resolver.md)

## Questions To Answer

1. Can a simple extraction pipeline (PDF, DOCX, XLS, image) produce text suitable for existing chunk and abstract derivation?
2. Does adding real embeddings improve resolver selection quality over the text-budget heuristic from Step 02?
3. What is the minimum viable vector store setup that keeps the spike self-contained and replaceable?
4. How should tabular data (XLS) and image content (OCR or Vision-LLM) be normalized into the existing `ProjectItem` model?

## In Scope

- text extraction for PDF, DOCX, and XLS
- image-to-text via OCR (pytesseract) or Vision-LLM fallback
- normalization of extracted text into the existing `ProjectItem` source form
- real embedding generation (OpenAI `text-embedding-3-small` or Gemini embedding as fallback)
- in-process vector store (ChromaDB or FAISS) as a spike-local replacement for `vectorStatus` placeholder
- resolver extension: embedding-based candidate ranking as an optional path alongside the existing heuristic

## Out Of Scope

- production-grade file storage or S3 integration
- chunking strategy changes beyond what is already defined in T06
- multi-user file sharing or access control
- automatic format detection beyond MIME type sniffing
- replacing the existing heuristic resolver entirely (both paths must coexist)

## Primary Sprints

- [spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)
