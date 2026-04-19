# Spike Ticket 13: File Upload And Text Extraction

Status: draft
Scope: workbench

## Purpose

Add a file upload endpoint and extraction pipeline to the server so that PDF, DOCX, XLS, and image files can be converted into plain text and stored as a `ProjectItem` source.

## Related Spike Step

[step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

## Related Sprint

[spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

## User Or Reviewer Outcome

A user can upload a binary file. The server extracts text and returns a `ProjectItem`-compatible payload. The upstream spike model is unchanged.

## In Scope

- `POST /ingest/file` multipart endpoint
- PDF extraction via `pdfminer.six`
- DOCX extraction via `python-docx`
- XLS/XLSX extraction via `openpyxl` (first sheet, tabular rows as line-separated text)
- image extraction: try `pytesseract` OCR; fall back to Vision-LLM (`gpt-4o` or `gemini-1.5-flash`) if tesseract is unavailable
- MIME type sniffing via `python-magic`
- result normalized to `{ "label": str, "source": str, "mimeType": str, "fileName": str }`

## Out Of Scope

- permanent file storage
- multi-page image handling beyond single-pass OCR
- password-protected files
- streaming extraction for large files

## Implementation Notes

- keep extraction functions stateless and independently testable
- XLS tabular content: join row cells with ` | `, join rows with `\n`
- image Vision-LLM prompt: `"Extract all readable text from this image. Return only the text content."`
- on extraction failure return HTTP 422 with a readable `detail` message
- extracted text feeds directly into the existing `ProjectItem` source pipeline; no new model fields required

## Technical Spec

### New endpoint (add to `main.py`)

```python
@app.post("/ingest/file")
async def ingest_file(file: UploadFile = File(...)) -> dict:
    ...
```

Response shape:
```json
{
  "label": "filename without extension",
  "source": "extracted plain text",
  "mimeType": "application/pdf",
  "fileName": "original filename"
}
```

### New requirements (add to `requirements.txt`)

```
pdfminer.six
python-docx
openpyxl
pytesseract
python-magic
Pillow
```

### Dockerfile changes (add to `app/server/Dockerfile`)

`pytesseract` and `python-magic` require OS-level packages. Add before the `pip install` step:

```dockerfile
RUN apt-get update && apt-get install -y --no-install-recommends \
    tesseract-ocr \
    libmagic1 \
    && rm -rf /var/lib/apt/lists/*
```

### File size limit

Enforce a 20 MB limit at the endpoint level to prevent memory exhaustion:

```python
MAX_UPLOAD_BYTES = 20 * 1024 * 1024  # 20 MB

@app.post("/ingest/file")
async def ingest_file(file: UploadFile = File(...)) -> dict:
    content = await file.read(MAX_UPLOAD_BYTES + 1)
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(status_code=413, detail="File exceeds 20 MB limit")
    ...
```

### `api.ts` addition

```typescript
export async function apiIngestFile(
  file: File
): Promise<{ label: string; source: string; mimeType: string; fileName: string }> {
  const form = new FormData();
  form.append('file', file);
  const res = await fetch(`${BASE_URL}/ingest/file`, { method: 'POST', body: form });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: 'Upload failed' }));
    throw new Error(err.detail ?? 'Upload failed');
  }
  return res.json();
}

### Frontend (add to context panel or item creation flow)

- file input button: `<input type="file" accept=".pdf,.docx,.xlsx,.xls,.png,.jpg,.jpeg,.webp">`
- on selection: POST multipart to `/ingest/file`
- on success: pre-fill the "Add Item" form with returned `label` and `source`
- on error: show `detail` from 422 response

## Verification Path

- upload a PDF and confirm extracted text appears in the item form
- upload a DOCX
- upload an XLS
- upload an image with visible text
- upload an unsupported type and confirm 422

## Evidence To Capture

- extraction quality per format
- failure cases observed
- recommendation for keep, refine, or drop
