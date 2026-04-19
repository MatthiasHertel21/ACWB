# Spike Ticket 16: File Ingest UI

Status: draft
Scope: workbench

## Purpose

Add a file upload control to the web frontend so users can add Project Items by uploading files instead of entering plain text manually.

## Related Spike Step

[step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

## Related Sprint

[spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

## User Or Reviewer Outcome

A user can click "Upload file" in the item creation area, select a supported file, and see the extracted text pre-filled before confirming the item. The item label defaults to the filename. The existing manual text input remains available for non-file items.

## In Scope

- file input button in the item add area (alongside existing text input)
- accepted types: `.pdf`, `.docx`, `.xlsx`, `.xls`, `.png`, `.jpg`, `.jpeg`, `.webp`
- loading state during extraction
- error display on 422 response from `/ingest/file`
- pre-filled label and source fields after successful extraction
- `mimeType` and `fileName` stored on the `ProjectItem` as optional display metadata

## Out Of Scope

- drag-and-drop file handling
- multi-file batch upload
- inline file preview or rendering

## Implementation Notes

- use a hidden `<input type="file">` triggered by a visible button
- show extracted character count alongside the pre-filled text so the user can judge extraction quality before confirming
- `fileName` displayed in parentheses next to the item label in the item list

## Technical Spec

### ProjectItem additions (add to `src/types.ts`)

```typescript
// Optional display metadata added by file ingest:
mimeType?: string;
fileName?: string;
```

### New component: `FileUploadButton.tsx`

```tsx
// Props: onExtracted: (label: string, source: string, mimeType: string, fileName: string) => void
// Renders: <button> that opens a file picker, calls apiIngestFile(file) from api.ts, invokes onExtracted on success
// apiIngestFile signature is defined in T13 Technical Spec
```

### Integration point

Insert `<FileUploadButton>` adjacent to the existing "Add Item" text area. On `onExtracted`, populate the label and source fields of the add-item form.

## Verification Path

- upload each supported format and confirm correct pre-fill
- confirm unsupported format shows an error
- confirm item can be saved and appears in the context panel with fileName visible
- confirm existing manual text input still works

## Evidence To Capture

- observed UX friction during file-to-item flow
- accuracy of auto-label from filename
- recommendation for keep, refine, or drop
