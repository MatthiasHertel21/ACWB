from __future__ import annotations

import json
import os
import re
import uuid
from pathlib import Path
from typing import Any, Optional

import httpx
import litellm
from bs4 import BeautifulSoup
from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

# ---------------------------------------------------------------------------
# Optional: ChromaDB (T14 / T15)
# ---------------------------------------------------------------------------
CHROMA_PATH = Path(__file__).parent / "data" / "chroma"
CHROMA_PATH.mkdir(parents=True, exist_ok=True)

try:
    import chromadb  # noqa: F401
    _chroma_client = chromadb.PersistentClient(path=str(CHROMA_PATH))
    CHROMA_AVAILABLE = True
except Exception:
    _chroma_client = None  # type: ignore[assignment]
    CHROMA_AVAILABLE = False

# ---------------------------------------------------------------------------
# Optional: File extraction libs (T13)
# ---------------------------------------------------------------------------
try:
    from pdfminer.high_level import extract_text as _pdf_extract_text
    PDF_AVAILABLE = True
except Exception:
    PDF_AVAILABLE = False

try:
    import pypdfium2 as _pdfium
    PDF_OCR_AVAILABLE = True
except Exception:
    PDF_OCR_AVAILABLE = False

try:
    from docx import Document as _DocxDocument
    DOCX_AVAILABLE = True
except Exception:
    DOCX_AVAILABLE = False

try:
    import openpyxl as _openpyxl
    XLSX_AVAILABLE = True
except Exception:
    XLSX_AVAILABLE = False

try:
    import pytesseract as _pytesseract
    from PIL import Image as _PILImage
    TESSERACT_AVAILABLE = True
except Exception:
    TESSERACT_AVAILABLE = False

try:
    import magic as _magic
    MAGIC_AVAILABLE = True
except Exception:
    MAGIC_AVAILABLE = False

# SearXNG base URL (T11)
SEARXNG_BASE_URL = os.environ.get("SEARXNG_BASE_URL", "http://localhost:8888")
WORKSPACE_STORE_PATH = Path(__file__).parent / "data" / "workspace-state.json"
WORKSPACE_STORE_PATH.parent.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="Spike 02 Server", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


class HealthResponse(BaseModel):
    status: str
    spike: str


class StepInfo(BaseModel):
    id: str
    title: str
    summary: str


class LLMConfig(BaseModel):
    provider: str = "openai"
    model: str = "gpt-4o-mini"
    api_key: Optional[str] = None
    base_url: Optional[str] = None


class TurnSummary(BaseModel):
    id: str
    role: str
    text: str


class ContextPackageEntryIn(BaseModel):
    item_id: str
    title: str
    representation: str
    text: str
    reason: str = ""


class ChatRequest(BaseModel):
    message: str
    context_items: list[str] = []
    context_labels: list[str] = []
    # Spike02 extensions (T03)
    thought_stream_id: Optional[str] = None
    recent_turns: list[TurnSummary] = []
    rolling_summary: Optional[str] = None
    context_package_entries: list[ContextPackageEntryIn] = []


class ChatResponse(BaseModel):
    answer: str
    grounding: list[str]
    used_context_package_id: Optional[str] = None


class WorkspaceContextChunk(BaseModel):
    id: str
    itemId: str
    index: int
    text: str
    tokenEstimate: Optional[int] = None


class WorkspaceProjectItem(BaseModel):
    id: str
    title: str
    type: str
    priority: str
    provenance: str
    included: bool
    description: str
    content: Optional[str] = None
    abstract: Optional[str] = None
    chunks: list[WorkspaceContextChunk] = Field(default_factory=list)
    chunkCount: Optional[int] = None
    vectorStatus: Optional[str] = None
    lastDerivedAt: Optional[str] = None
    mimeType: Optional[str] = None
    fileName: Optional[str] = None
    byteSize: Optional[int] = None
    createdAt: Optional[str] = None


class WorkspaceThoughtTurn(BaseModel):
    id: str
    role: str
    content: str
    basisItemIds: list[str] = Field(default_factory=list)
    contextPackageId: Optional[str] = None
    timestamp: str


class WorkspaceFragment(BaseModel):
    id: str
    turnId: str
    text: str
    pinnedAt: str


class WorkspacePatternHint(BaseModel):
    id: str
    label: str
    confidence: float
    sourceFragmentIds: list[str] = Field(default_factory=list)


class WorkspaceThoughtStream(BaseModel):
    id: str
    label: str
    createdAt: str
    updatedAt: str
    turns: list[WorkspaceThoughtTurn] = Field(default_factory=list)
    rollingSummary: str = ""
    currentFocus: str = ""
    unresolvedQuestions: list[str] = Field(default_factory=list)
    pinnedFragments: list[WorkspaceFragment] = Field(default_factory=list)
    patternHints: list[WorkspacePatternHint] = Field(default_factory=list)


class WorkspaceProject(BaseModel):
    id: str
    title: str
    status: str
    summary: str
    items: list[WorkspaceProjectItem] = Field(default_factory=list)


class WorkspaceProjectListEntry(BaseModel):
    id: str
    title: str
    status: str
    summary: str
    createdAt: str
    updatedAt: Optional[str] = None
    lastOpenedAt: Optional[str] = None
    itemCount: Optional[int] = None
    claimCount: Optional[int] = None
    artifactCount: Optional[int] = None
    chatCount: Optional[int] = None


class WorkspaceWebResult(BaseModel):
    id: str
    url: str
    title: str
    snippet: str
    fetchStatus: str = "not-fetched"
    fetchedContent: Optional[str] = None
    attachedAt: Optional[str] = None


class WorkspaceWebSearchSession(BaseModel):
    id: str
    query: str
    createdAt: str
    results: list[WorkspaceWebResult] = Field(default_factory=list)
    attachedResultIds: list[str] = Field(default_factory=list)


class WorkspaceJobRecord(BaseModel):
    id: str
    kind: str
    status: str
    createdAt: str
    updatedAt: str
    itemId: Optional[str] = None
    sourceRevisionId: Optional[str] = None
    detail: str = ""


class WorkspaceClaimEvidenceRef(BaseModel):
    itemId: str
    excerpt: str


class WorkspaceClaimRelation(BaseModel):
    targetClaimId: str
    relationType: str


class WorkspaceClaim(BaseModel):
    id: str
    text: str
    type: str
    reviewState: str
    evidence: list[WorkspaceClaimEvidenceRef] = Field(default_factory=list)
    relations: list[WorkspaceClaimRelation] = Field(default_factory=list)


class WorkspaceArtifactSection(BaseModel):
    heading: str
    body: str
    basisNotes: list[str] = Field(default_factory=list)


class WorkspaceArtifactBasisRef(BaseModel):
    itemId: Optional[str] = None
    claimId: Optional[str] = None
    excerpt: Optional[str] = None


class WorkspaceArtifact(BaseModel):
    id: str
    type: str
    title: str
    sections: list[WorkspaceArtifactSection] = Field(default_factory=list)
    basis: list[WorkspaceArtifactBasisRef] = Field(default_factory=list)
    createdAt: str


class WorkspaceProjectWorkspace(BaseModel):
    project: WorkspaceProject
    thoughtStreams: list[WorkspaceThoughtStream] = Field(default_factory=list)
    activeThoughtStreamId: Optional[str] = None
    claims: list[WorkspaceClaim] = Field(default_factory=list)
    artifacts: list[WorkspaceArtifact] = Field(default_factory=list)
    activeArtifactId: Optional[str] = None
    webSearchSessions: list[WorkspaceWebSearchSession] = Field(default_factory=list)
    jobs: list[WorkspaceJobRecord] = Field(default_factory=list)


class WorkspaceStatePayload(BaseModel):
    activeProjectId: str
    projectList: list[WorkspaceProjectListEntry] = Field(default_factory=list)
    workspacesByProjectId: dict[str, WorkspaceProjectWorkspace] = Field(default_factory=dict)


def _default_workspace_state() -> WorkspaceStatePayload:
    now = "2026-04-19T00:00:00Z"
    project = WorkspaceProject(
        id="project-01",
        title="Untitled Project",
        status="active",
        summary="",
        items=[],
    )
    stream = WorkspaceThoughtStream(
        id="stream-01",
        label="Conversation 1",
        createdAt=now,
        updatedAt=now,
        turns=[],
    )
    workspace = WorkspaceProjectWorkspace(
        project=project,
        thoughtStreams=[stream],
        activeThoughtStreamId=stream.id,
        claims=[],
        artifacts=[],
        activeArtifactId=None,
        webSearchSessions=[],
        jobs=[],
    )
    return WorkspaceStatePayload(
        activeProjectId=project.id,
        projectList=[
            WorkspaceProjectListEntry(
                id=project.id,
                title=project.title,
                status=project.status,
                summary=project.summary,
                createdAt=now,
                updatedAt=now,
                lastOpenedAt=now,
                itemCount=0,
                claimCount=0,
                artifactCount=0,
                chatCount=1,
            )
        ],
        workspacesByProjectId={project.id: workspace},
    )


def _load_workspace_state() -> WorkspaceStatePayload:
    if not WORKSPACE_STORE_PATH.exists():
        return _default_workspace_state()

    try:
        raw = json.loads(WORKSPACE_STORE_PATH.read_text())
        return WorkspaceStatePayload.model_validate(raw)
    except Exception:
        return _default_workspace_state()


def _save_workspace_state(payload: WorkspaceStatePayload) -> WorkspaceStatePayload:
    temp_path = WORKSPACE_STORE_PATH.with_suffix(".tmp")
    temp_path.write_text(json.dumps(payload.model_dump(mode="json"), indent=2))
    temp_path.replace(WORKSPACE_STORE_PATH)
    return payload


def _now_iso() -> str:
    return __import__("datetime").datetime.utcnow().replace(microsecond=0).isoformat() + "Z"


def _sync_project_list_entry(
    payload: WorkspaceStatePayload,
    project_id: str,
    workspace: WorkspaceProjectWorkspace,
) -> None:
    now = _now_iso()
    for entry in payload.projectList:
        if entry.id != project_id:
            continue
        entry.title = workspace.project.title
        entry.status = workspace.project.status
        entry.summary = workspace.project.summary
        entry.updatedAt = now
        entry.itemCount = len(workspace.project.items)
        entry.claimCount = len(workspace.claims)
        entry.artifactCount = len(workspace.artifacts)
        entry.chatCount = len(workspace.thoughtStreams)
        return

    payload.projectList.append(
        WorkspaceProjectListEntry(
            id=workspace.project.id,
            title=workspace.project.title,
            status=workspace.project.status,
            summary=workspace.project.summary,
            createdAt=now,
            updatedAt=now,
            lastOpenedAt=now,
            itemCount=len(workspace.project.items),
            claimCount=len(workspace.claims),
            artifactCount=len(workspace.artifacts),
            chatCount=len(workspace.thoughtStreams),
        )
    )


def _upsert_workspace_item(
    workspace: WorkspaceProjectWorkspace,
    item: WorkspaceProjectItem,
) -> None:
    for index, current in enumerate(workspace.project.items):
        if current.id != item.id:
            continue
        workspace.project.items[index] = item
        return
    workspace.project.items.append(item)


def _update_workspace_item_processing(
    workspace: WorkspaceProjectWorkspace,
    item_id: str,
    *,
    source_text: Optional[str] = None,
    abstract: Optional[str] = None,
    chunks: Optional[list[ChunkResult]] = None,
    vector_status: Optional[str] = None,
) -> None:
    for item in workspace.project.items:
        if item.id != item_id:
            continue
        if source_text is not None:
            item.content = source_text
        if abstract is not None:
            item.abstract = abstract
        if chunks is not None:
            item.chunks = [
                WorkspaceContextChunk(
                    id=chunk.id,
                    itemId=item_id,
                    index=chunk.index,
                    text=chunk.text,
                    tokenEstimate=chunk.token_estimate,
                )
                for chunk in chunks
            ]
            item.chunkCount = len(chunks)
        if vector_status is not None:
            item.vectorStatus = vector_status
        item.lastDerivedAt = _now_iso()
        return


def _create_workspace_job(kind: str, item_id: Optional[str], detail: str) -> WorkspaceJobRecord:
    now = _now_iso()
    return WorkspaceJobRecord(
        id=f"job-{uuid.uuid4()}",
        kind=kind,
        status="running",
        createdAt=now,
        updatedAt=now,
        itemId=item_id,
        detail=detail,
    )


def _push_workspace_job(workspace: WorkspaceProjectWorkspace, job: WorkspaceJobRecord) -> None:
    workspace.jobs = [job, *workspace.jobs][:50]


def _update_workspace_job(
    workspace: WorkspaceProjectWorkspace,
    job_id: str,
    *,
    status: str,
    detail: Optional[str] = None,
) -> None:
    for index, job in enumerate(workspace.jobs):
        if job.id != job_id:
            continue
        workspace.jobs[index] = job.model_copy(
            update={
                "status": status,
                "detail": detail if detail is not None else job.detail,
                "updatedAt": _now_iso(),
            }
        )
        return


_llm_config = LLMConfig()


def _runtime_api_key() -> Optional[str]:
    if _llm_config.api_key:
        return _llm_config.api_key

    if _llm_config.provider == "gemini":
        return os.environ.get("GEMINI_API_KEY") or os.environ.get("OPENAI_API_KEY")
    if _llm_config.provider == "ollama":
        return None
    return os.environ.get("OPENAI_API_KEY")


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse(status="ok", spike="spike02")


@app.get("/steps", response_model=list[StepInfo])
def steps() -> list[StepInfo]:
    return [
        StepInfo(
            id="01",
            title="Project Context Core",
            summary="Local project context, mixed item ingestion, cards, and grounded chat.",
        ),
        StepInfo(
            id="02",
            title="Claim Function Probe",
            summary="Claim extraction, evidence review, explanation, premises, contradictions, and search.",
        ),
        StepInfo(
            id="03",
            title="Chat-to-Artifact Generation",
            summary="Generate structured artifacts from chat and selected context with visible basis.",
        ),
    ]


@app.get("/workspace/state", response_model=WorkspaceStatePayload)
def get_workspace_state() -> WorkspaceStatePayload:
    return _load_workspace_state()


@app.put("/workspace/state", response_model=WorkspaceStatePayload)
def put_workspace_state(payload: WorkspaceStatePayload) -> WorkspaceStatePayload:
    if payload.activeProjectId not in payload.workspacesByProjectId:
        raise HTTPException(status_code=400, detail="activeProjectId must exist in workspacesByProjectId")

    for project_id, workspace in payload.workspacesByProjectId.items():
        _sync_project_list_entry(payload, project_id, workspace)

    return _save_workspace_state(payload)


@app.get("/llm/config", response_model=LLMConfig)
def get_llm_config() -> LLMConfig:
    return _llm_config


@app.post("/llm/config")
def set_llm_config(config: LLMConfig) -> dict:
    global _llm_config
    _llm_config = config
    return {"ok": True}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest) -> ChatResponse:
    # Build context from package entries (T09) and preserve any supplemental raw items.
    if req.context_package_entries:
        package_block = "\n\n".join(
            f"[{e.title} — {e.representation}]\n{e.text}"
            for e in req.context_package_entries
        )
        extra_block = "\n\n".join(req.context_items)
        context_block = "\n\n".join(block for block in [package_block, extra_block] if block)
        grounding = [e.title for e in req.context_package_entries]
        if req.context_labels:
            grounding.extend(req.context_labels)
        used_pkg_id = None  # server-side doesn't need to echo it
    elif req.context_items:
        context_block = "\n\n".join(req.context_items)
        grounding = req.context_labels if req.context_labels else req.context_items
        used_pkg_id = None
    else:
        context_block = ""
        grounding = []
        used_pkg_id = None

    messages = _build_chat_messages(
        req.message,
        context_block,
        req.rolling_summary,
        req.recent_turns,
    )

    try:
        answer = _llm_call(messages)
    except Exception as exc:
        if not _is_context_window_error(exc):
            raise

        compressed_context = _compress_context_block(context_block)
        compressed_turns = req.recent_turns[-4:]
        fallback_messages = _build_chat_messages(
            req.message,
            compressed_context,
            req.rolling_summary,
            compressed_turns,
            compression_note="Project context was automatically compressed to fit the model context window.",
        )

        try:
            answer = _llm_call(fallback_messages)
        except Exception as fallback_exc:
            if _is_context_window_error(fallback_exc):
                raise HTTPException(
                    status_code=413,
                    detail="Chat context is too large for the configured model. Reduce in-scope sources or accepted findings.",
                )
            raise

    return ChatResponse(answer=answer, grounding=grounding, used_context_package_id=used_pkg_id)


# ─────────────────────────────────────────────────────────────────────
# Helper
# ─────────────────────────────────────────────────────────────────────

def _extract_json(text: str) -> str:
    """Strip markdown code fences and return the inner JSON string."""
    text = text.strip()
    match = re.search(r"```(?:json)?\s*(.*?)```", text, re.DOTALL)
    if match:
        return match.group(1).strip()
    return text


def _llm_call(messages: list[dict]) -> str:
    kwargs: dict[str, Any] = {"model": _llm_config.model, "messages": messages}
    runtime_api_key = _runtime_api_key()
    if runtime_api_key:
        kwargs["api_key"] = runtime_api_key
    if _llm_config.base_url:
        kwargs["base_url"] = _llm_config.base_url
    response = litellm.completion(**kwargs)
    return response.choices[0].message.content or ""


def _build_chat_messages(
    message: str,
    context_block: str,
    rolling_summary: Optional[str],
    recent_turns: list[TurnSummary],
    compression_note: Optional[str] = None,
) -> list[dict]:
    system_prompt = "You are a helpful assistant working with project context in a Workbench prototype."
    if rolling_summary:
        system_prompt += f"\n\nConversation summary so far:\n{rolling_summary}"
    if context_block:
        system_prompt += f"\n\nProject context:\n{context_block}"
    if compression_note:
        system_prompt += f"\n\nNote:\n{compression_note}"

    messages: list[dict] = [{"role": "system", "content": system_prompt}]
    for turn in recent_turns[-10:]:
        messages.append({"role": turn.role, "content": turn.text})
    messages.append({"role": "user", "content": message})
    return messages


def _compress_context_block(context_block: str, max_sections: int = 6, max_chars_per_section: int = 1800) -> str:
    if not context_block:
        return ""

    sections = [section.strip() for section in context_block.split("\n\n") if section.strip()]
    if not sections:
        return context_block[: max_sections * max_chars_per_section]

    compressed_sections: list[str] = []
    for section in sections[:max_sections]:
        compressed_sections.append(section[:max_chars_per_section])
    return "\n\n".join(compressed_sections)


def _is_context_window_error(exc: Exception) -> bool:
    return "context_length_exceeded" in str(exc).lower() or "maximum context length" in str(exc).lower()


# ─────────────────────────────────────────────────────────────────────
# Claim extraction
# ─────────────────────────────────────────────────────────────────────

class EvidenceRef(BaseModel):
    item_index: int
    excerpt: str


class ClaimResult(BaseModel):
    id: str
    text: str
    type: str
    evidence: list[EvidenceRef]


class ClaimsExtractRequest(BaseModel):
    item_texts: list[str]


class ClaimsExtractResponse(BaseModel):
    claims: list[ClaimResult]


def _extract_claims_from_item_texts(item_texts: list[str]) -> list[ClaimResult]:
    if not item_texts:
        return []

    numbered = "\n\n".join(
        f"[Item {i}]:\n{text}" for i, text in enumerate(item_texts)
    )
    prompt = (
        "You are an analytical assistant. Extract all notable claims from the project items below.\n\n"
        "For each claim return:\n"
        '  - id: short snake_case key (e.g. "req_001")\n'
        "  - text: the claim in one sentence\n"
        "  - type: one of requirement | decision | assumption | risk | open-question\n"
        "  - evidence: list of {item_index: int, excerpt: string} supporting this claim\n\n"
        "Return ONLY valid JSON with the shape: "
        '{"claims": [{"id": ..., "text": ..., "type": ..., "evidence": [...]}]}\n\n'
        f"{numbered}"
    )

    try:
        raw = _llm_call([{"role": "user", "content": prompt}])
    except Exception as exc:
        if not _is_context_window_error(exc):
            raise

        compressed_numbered = "\n\n".join(
            f"[Item {i}]:\n{text[:1600]}"
            for i, text in enumerate(item_texts[:8])
        )
        fallback_prompt = (
            "You are an analytical assistant. Extract all notable claims from the project items below.\n\n"
            "The project context was automatically compressed to fit the model context window. Prefer high-signal, explicit claims and avoid speculation.\n\n"
            "For each claim return:\n"
            '  - id: short snake_case key (e.g. "req_001")\n'
            "  - text: the claim in one sentence\n"
            "  - type: one of requirement | decision | assumption | risk | open-question\n"
            "  - evidence: list of {item_index: int, excerpt: string} supporting this claim\n\n"
            "Return ONLY valid JSON with the shape: "
            '{"claims": [{"id": ..., "text": ..., "type": ..., "evidence": [...]}]}\n\n'
            f"{compressed_numbered}"
        )

        try:
            raw = _llm_call([{"role": "user", "content": fallback_prompt}])
        except Exception as fallback_exc:
            if _is_context_window_error(fallback_exc):
                raise HTTPException(
                    status_code=413,
                    detail="Finding extraction context is too large for the configured model. Reduce in-scope sources before extracting findings.",
                )
            raise

    try:
        data = json.loads(_extract_json(raw))
        return [ClaimResult(**c) for c in data.get("claims", [])]
    except Exception:
        return []


@app.post("/claims/extract", response_model=ClaimsExtractResponse)
def claims_extract(req: ClaimsExtractRequest) -> ClaimsExtractResponse:
    return ClaimsExtractResponse(claims=_extract_claims_from_item_texts(req.item_texts))


# ─────────────────────────────────────────────────────────────────────
# Artifact generation
# ─────────────────────────────────────────────────────────────────────

ARTIFACT_SECTIONS: dict[str, list[str]] = {
    "concept-note": [
        "Executive Summary",
        "Background",
        "Proposed Approach",
        "Risks",
        "Open Questions",
    ],
    "decision-record": [
        "Decision Summary",
        "Context",
        "Options Considered",
        "Rationale",
        "Consequences",
        "Open Questions",
    ],
}


class ArtifactSection(BaseModel):
    heading: str
    body: str
    basis_notes: list[str] = []


class ArtifactResult(BaseModel):
    title: str
    sections: list[ArtifactSection]
    basis_notes: str


class ArtifactGenerateRequest(BaseModel):
    artifact_type: str
    chat_summary: str = ""
    context_items: list[str] = []
    accepted_claims: list[str] = []


def _generate_artifact_result(req: ArtifactGenerateRequest) -> ArtifactResult:
    section_names = ARTIFACT_SECTIONS.get(req.artifact_type, ARTIFACT_SECTIONS["concept-note"])
    sections_hint = ", ".join(f'"{s}"' for s in section_names)

    context_block = "\n\n".join(req.context_items) if req.context_items else "(none)"
    claims_block = "\n".join(f"- {c}" for c in req.accepted_claims) if req.accepted_claims else "(none)"

    prompt = (
        f"You are a professional technical writer. Generate a {req.artifact_type} document.\n\n"
        f"Accepted claims to incorporate:\n{claims_block}\n\n"
        f"Project context:\n{context_block}\n\n"
        f"Chat summary:\n{req.chat_summary or '(none)'}\n\n"
        f"The document MUST have exactly these sections: {sections_hint}.\n\n"
        "Return ONLY valid JSON:\n"
        '{"title": "...", "sections": [{"heading": "...", "body": "...", "basis_notes": ["..."]}], '
        '"basis_notes": "short note on which sources were used"}'
    )
    try:
        raw = _llm_call([{"role": "user", "content": prompt}])
    except Exception as exc:
        if not _is_context_window_error(exc):
            raise

        compressed_context = _compress_context_block(context_block, max_sections=5, max_chars_per_section=1400)
        compressed_claims = "\n".join(f"- {claim}" for claim in req.accepted_claims[:24]) if req.accepted_claims else "(none)"
        fallback_prompt = (
            f"You are a professional technical writer. Generate a {req.artifact_type} document.\n\n"
            f"Accepted claims to incorporate:\n{compressed_claims}\n\n"
            f"Project context:\n{compressed_context}\n\n"
            f"Chat summary:\n{(req.chat_summary or '(none)')[:4000]}\n\n"
            f"The document MUST have exactly these sections: {sections_hint}.\n\n"
            "Return ONLY valid JSON:\n"
            '{"title": "...", "sections": [{"heading": "...", "body": "...", "basis_notes": ["..."]}], '
            '"basis_notes": "short note on which sources were used"}'
        )
        try:
            raw = _llm_call([{"role": "user", "content": fallback_prompt}])
        except Exception as fallback_exc:
            if _is_context_window_error(fallback_exc):
                raise HTTPException(
                    status_code=413,
                    detail="Draft context is too large for the configured model. Reduce in-scope sources, live results, or accepted findings.",
                )
            raise
    try:
        data = json.loads(_extract_json(raw))
        return ArtifactResult(
            title=data["title"],
            sections=[ArtifactSection(**s) for s in data["sections"]],
            basis_notes=data.get("basis_notes", ""),
        )
    except Exception:
        return ArtifactResult(
            title="(generation failed)",
            sections=[ArtifactSection(heading="Error", body=raw[:500])],
            basis_notes="",
        )


@app.post("/artifacts/generate", response_model=ArtifactResult)
def artifacts_generate(req: ArtifactGenerateRequest) -> ArtifactResult:
    return _generate_artifact_result(req)


# ─────────────────────────────────────────────────────────────────────
# Artifact revision
# ─────────────────────────────────────────────────────────────────────

class ArtifactReviseRequest(BaseModel):
    artifact_title: str
    artifact_sections: list[ArtifactSection]
    artifact_type: str
    instruction: str
    context_items: list[str] = []


def _revise_artifact_result(req: ArtifactReviseRequest) -> ArtifactResult:
    doc_text = "\n\n".join(
        f"## {s.heading}\n{s.body}" for s in req.artifact_sections
    )
    context_block = "\n\n".join(req.context_items) if req.context_items else "(none)"

    prompt = (
        f"You are a professional technical writer revising a {req.artifact_type} document.\n\n"
        f"Current document titled \"{req.artifact_title}\":\n{doc_text}\n\n"
        f"Additional context:\n{context_block}\n\n"
        f"Revision instruction: {req.instruction}\n\n"
        "Apply the instruction and return the full revised document as ONLY valid JSON:\n"
        '{"title": "...", "sections": [{"heading": "...", "body": "...", "basis_notes": ["..."]}], '
        '"basis_notes": "short note on what was changed"}'
    )
    raw = _llm_call([{"role": "user", "content": prompt}])
    try:
        data = json.loads(_extract_json(raw))
        return ArtifactResult(
            title=data["title"],
            sections=[ArtifactSection(**s) for s in data["sections"]],
            basis_notes=data.get("basis_notes", ""),
        )
    except Exception:
        return ArtifactResult(
            title=req.artifact_title,
            sections=[ArtifactSection(heading="Error", body=raw[:500])],
            basis_notes="",
        )


@app.post("/artifacts/revise", response_model=ArtifactResult)
def artifacts_revise(req: ArtifactReviseRequest) -> ArtifactResult:
    return _revise_artifact_result(req)


class WorkspaceClaimsExtractRequest(BaseModel):
    projectId: str


class WorkspaceArtifactGenerateRequest(BaseModel):
    projectId: str
    artifactType: str
    chatSummary: str = ""


class WorkspaceArtifactReviseRequest(BaseModel):
    projectId: str
    artifactId: str
    instruction: str


def _workspace_or_404(payload: WorkspaceStatePayload, project_id: str) -> WorkspaceProjectWorkspace:
    workspace = payload.workspacesByProjectId.get(project_id)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Project workspace not found")
    return workspace


def _included_workspace_items(workspace: WorkspaceProjectWorkspace) -> list[WorkspaceProjectItem]:
    return [
        item
        for item in workspace.project.items
        if item.included and ((item.content or "").strip() or item.description.strip())
    ]


def _merge_claim_review_state(
    existing_claims: list[WorkspaceClaim],
    next_claims: list[WorkspaceClaim],
) -> list[WorkspaceClaim]:
    by_id = {claim.id: claim for claim in existing_claims}
    by_text = {claim.text: claim for claim in existing_claims}
    merged: list[WorkspaceClaim] = []
    for claim in next_claims:
        previous = by_id.get(claim.id) or by_text.get(claim.text)
        if previous is None:
            merged.append(claim)
            continue
        merged.append(
            claim.model_copy(
                update={
                    "reviewState": previous.reviewState,
                    "relations": previous.relations,
                }
            )
        )
    return merged


@app.post("/workspace/claims/extract", response_model=WorkspaceStatePayload)
def workspace_claims_extract(req: WorkspaceClaimsExtractRequest) -> WorkspaceStatePayload:
    payload = _load_workspace_state()
    workspace = _workspace_or_404(payload, req.projectId)
    included_items = _included_workspace_items(workspace)
    if not included_items:
        raise HTTPException(status_code=400, detail="Include at least one source before extracting findings")

    job = _create_workspace_job("extract-claims", None, f"Extracting findings from {len(included_items)} source(s)")
    _push_workspace_job(workspace, job)
    _save_workspace_state(payload)

    claim_results = _extract_claims_from_item_texts([
        f"{item.title}\n\n{item.content or item.description}" for item in included_items
    ])
    next_claims: list[WorkspaceClaim] = []
    for claim in claim_results:
        evidence: list[WorkspaceClaimEvidenceRef] = []
        for ref in claim.evidence:
            if 0 <= ref.item_index < len(included_items):
                evidence.append(
                    WorkspaceClaimEvidenceRef(
                        itemId=included_items[ref.item_index].id,
                        excerpt=ref.excerpt,
                    )
                )
        next_claims.append(
            WorkspaceClaim(
                id=claim.id,
                text=claim.text,
                type=claim.type,
                reviewState="candidate",
                evidence=evidence,
                relations=[],
            )
        )

    workspace.claims = _merge_claim_review_state(workspace.claims, next_claims)
    _update_workspace_job(workspace, job.id, status="completed", detail=f"Extracted {len(workspace.claims)} finding(s)")
    _sync_project_list_entry(payload, req.projectId, workspace)
    return _save_workspace_state(payload)


@app.post("/workspace/artifacts/generate", response_model=WorkspaceStatePayload)
def workspace_artifacts_generate(req: WorkspaceArtifactGenerateRequest) -> WorkspaceStatePayload:
    payload = _load_workspace_state()
    workspace = _workspace_or_404(payload, req.projectId)
    included_items = _included_workspace_items(workspace)
    if not included_items:
        raise HTTPException(status_code=400, detail="Include at least one source before creating a draft")

    accepted_claims = [claim.text for claim in workspace.claims if claim.reviewState == "accepted"]
    job = _create_workspace_job("generate-artifact", None, f"Generating {req.artifactType} draft")
    _push_workspace_job(workspace, job)
    _save_workspace_state(payload)

    result = _generate_artifact_result(
        ArtifactGenerateRequest(
            artifact_type=req.artifactType,
            chat_summary=req.chatSummary,
            context_items=[item.content or item.description for item in included_items],
            accepted_claims=accepted_claims,
        )
    )
    now = _now_iso()
    artifact = WorkspaceArtifact(
        id=f"artifact-{uuid.uuid4()}",
        type=req.artifactType,
        title=result.title,
        sections=[
            WorkspaceArtifactSection(
                heading=section.heading,
                body=section.body,
                basisNotes=section.basis_notes,
            )
            for section in result.sections
        ],
        basis=[WorkspaceArtifactBasisRef(excerpt=note) for note in result.basis_notes],
        createdAt=now,
    )
    workspace.artifacts.append(artifact)
    workspace.activeArtifactId = artifact.id
    _update_workspace_job(workspace, job.id, status="completed", detail=f"Created draft \"{artifact.title}\"")
    _sync_project_list_entry(payload, req.projectId, workspace)
    return _save_workspace_state(payload)


@app.post("/workspace/artifacts/revise", response_model=WorkspaceStatePayload)
def workspace_artifacts_revise(req: WorkspaceArtifactReviseRequest) -> WorkspaceStatePayload:
    payload = _load_workspace_state()
    workspace = _workspace_or_404(payload, req.projectId)
    included_items = _included_workspace_items(workspace)
    artifact = next((entry for entry in workspace.artifacts if entry.id == req.artifactId), None)
    if artifact is None:
        raise HTTPException(status_code=404, detail="Artifact not found")

    job = _create_workspace_job("revise-artifact", None, f"Revising draft \"{artifact.title}\"")
    _push_workspace_job(workspace, job)
    _save_workspace_state(payload)

    result = _revise_artifact_result(
        ArtifactReviseRequest(
            artifact_title=artifact.title,
            artifact_sections=[
                ArtifactSection(
                    heading=section.heading,
                    body=section.body,
                    basis_notes=section.basisNotes,
                )
                for section in artifact.sections
            ],
            artifact_type=artifact.type,
            instruction=req.instruction,
            context_items=[item.content or item.description for item in included_items],
        )
    )
    for index, current in enumerate(workspace.artifacts):
        if current.id != artifact.id:
            continue
        workspace.artifacts[index] = current.model_copy(
            update={
                "title": result.title,
                "sections": [
                    WorkspaceArtifactSection(
                        heading=section.heading,
                        body=section.body,
                        basisNotes=section.basis_notes,
                    )
                    for section in result.sections
                ],
                "basis": [WorkspaceArtifactBasisRef(excerpt=note) for note in result.basis_notes],
            }
        )
        workspace.activeArtifactId = current.id
        break

    _update_workspace_job(workspace, job.id, status="completed", detail=f"Revised draft \"{result.title}\"")
    _sync_project_list_entry(payload, req.projectId, workspace)
    return _save_workspace_state(payload)


# ═══════════════════════════════════════════════════════════════════════════
# SPIKE 02 EXTENSIONS
# ═══════════════════════════════════════════════════════════════════════════

# ---------------------------------------------------------------------------
# Context derivation (T06)
# ---------------------------------------------------------------------------

CHUNK_TOKEN_APPROX = 400  # approx chars-per-chunk target


class DeriveRequest(BaseModel):
    item_id: str
    source_text: str
    target_forms: list[str]  # ["abstract", "chunks"]


class ChunkResult(BaseModel):
    id: str
    index: int
    text: str
    token_estimate: int


class DeriveResponse(BaseModel):
    item_id: str
    abstract: Optional[str] = None
    chunks: Optional[list[ChunkResult]] = None


class WorkspaceItemProcessRequest(BaseModel):
    projectId: str
    item: WorkspaceProjectItem
    sourceText: str


def _chunk_text(item_id: str, text: str, target_chars: int = CHUNK_TOKEN_APPROX) -> list[ChunkResult]:
    """Naive paragraph-aware chunker."""
    paragraphs = [p.strip() for p in re.split(r"\n{2,}", text) if p.strip()]
    chunks: list[ChunkResult] = []
    current: list[str] = []
    current_len = 0

    def flush(index: int) -> None:
        nonlocal current_len
        if current:
            merged = "\n\n".join(current)
            chunks.append(ChunkResult(
                id=f"{item_id}-chunk-{index:03d}",
                index=index,
                text=merged,
                token_estimate=max(1, len(merged) // 4),
            ))
            current.clear()
            current_len = 0  # noqa: F841

    idx = 0
    for para in paragraphs:
        if current_len + len(para) > target_chars and current:
            flush(idx)
            idx += 1
        current.append(para)
        current_len += len(para)

    flush(idx)
    if not chunks and text.strip():
        chunks.append(ChunkResult(
            id=f"{item_id}-chunk-000",
            index=0,
            text=text[:2000],
            token_estimate=max(1, len(text[:2000]) // 4),
        ))
    return chunks


def _derive_context(req: DeriveRequest) -> DeriveResponse:
    abstract: Optional[str] = None
    chunks: Optional[list[ChunkResult]] = None

    if "abstract" in req.target_forms:
        prompt = (
            "Write a concise factual abstract (3-5 sentences) of the following text. "
            "No commentary, no markdown, plain prose only.\n\n"
            f"{req.source_text[:4000]}"
        )
        abstract = _llm_call([{"role": "user", "content": prompt}]).strip()

    if "chunks" in req.target_forms:
        chunks = _chunk_text(req.item_id, req.source_text)

    return DeriveResponse(item_id=req.item_id, abstract=abstract, chunks=chunks)


@app.post("/context/derive", response_model=DeriveResponse)
def context_derive(req: DeriveRequest) -> DeriveResponse:
    return _derive_context(req)


# ---------------------------------------------------------------------------
# Context resolver (T07 / T08)
# ---------------------------------------------------------------------------

class ContextResolveItem(BaseModel):
    item_id: str
    title: str
    source_text: str
    abstract: Optional[str] = None
    chunks: list[str] = []


class ContextResolveRequest(BaseModel):
    consumer: str = "chat"
    thought_stream_id: Optional[str] = None
    items: list[ContextResolveItem]
    budget_tokens: int = 4000
    query_hint: Optional[str] = None


class ContextPackageEntryOut(BaseModel):
    item_id: str
    title: str
    representation: str
    text: str
    reason: str


class ContextPackageOut(BaseModel):
    id: str
    consumer: str
    thought_stream_id: Optional[str]
    entries: list[ContextPackageEntryOut]
    rationale: str
    total_token_estimate: int
    resolution_mode: str


def _token_estimate(text: str) -> int:
    return max(1, len(text) // 4)


def _best_chunk_match(item: ContextResolveItem, query_hint: Optional[str]) -> Optional[str]:
    if not item.chunks:
        return None
    if not query_hint:
        return item.chunks[0]

    query_terms = [term.lower() for term in re.findall(r"\w+", query_hint) if len(term) >= 3]
    if not query_terms:
        return item.chunks[0]

    ranked_chunks = []
    for index, chunk in enumerate(item.chunks):
        lowered = chunk.lower()
        score = sum(1 for term in query_terms if term in lowered)
        if score:
            ranked_chunks.append((score, index, chunk))

    if not ranked_chunks:
        return item.chunks[0]

    ranked_chunks.sort(key=lambda entry: (-entry[0], entry[1]))
    return ranked_chunks[0][2]


def _resolve_embedding_matches(
    items: list[ContextResolveItem],
    budget_tokens: int,
    query_hint: Optional[str],
) -> list[ContextPackageEntryOut]:
    if not CHROMA_AVAILABLE or not query_hint or not query_hint.strip():
        return []

    query_embedding = _embed_text(query_hint)
    try:
        collection = _chroma_client.get_collection(
            name=_embedding_collection_name(query_embedding)
        )
    except Exception:
        return []

    allowed_items = {item.item_id: item.title for item in items}
    if not allowed_items:
        return []

    try:
        result_count = max(3, min(12, len(items) * 3))
        matches = collection.query(
            query_embeddings=[query_embedding],
            n_results=result_count,
            include=["documents", "metadatas", "distances"],
        )
    except Exception:
        return []

    documents = (matches.get("documents") or [[]])[0]
    metadatas = (matches.get("metadatas") or [[]])[0]
    distances = (matches.get("distances") or [[]])[0]

    entries: list[ContextPackageEntryOut] = []
    seen_item_ids: set[str] = set()
    remaining = budget_tokens

    for document, metadata, distance in zip(documents, metadatas, distances):
        item_id = (metadata or {}).get("item_id") if metadata else None
        if item_id not in allowed_items or item_id in seen_item_ids or not document:
            continue

        token_estimate = _token_estimate(document)
        if token_estimate > remaining:
            continue

        reason = "embedding match for query"
        if distance is not None:
            reason = f"embedding match for query (distance {distance:.3f})"

        entries.append(ContextPackageEntryOut(
            item_id=item_id,
            title=allowed_items[item_id],
            representation="chunk",
            text=document,
            reason=reason,
        ))
        seen_item_ids.add(item_id)
        remaining -= token_estimate
        if remaining <= 0:
            break

    return entries


def _resolve_heuristic(
    items: list[ContextResolveItem],
    budget_tokens: int,
    query_hint: Optional[str],
) -> tuple[list[ContextPackageEntryOut], str]:
    """
    Heuristic resolver (T08):
    1. Prefer abstract if available, else truncated source.
    2. If abstract + source together fit budget, include both.
    3. Stop when budget is exhausted.
    Highest-priority items come first (order preserved from incoming list).
    """
    entries: list[ContextPackageEntryOut] = []
    remaining = budget_tokens

    for item in items:
        # Pick best representation within remaining budget
        if item.abstract:
            est = _token_estimate(item.abstract)
            if est <= remaining:
                entries.append(ContextPackageEntryOut(
                    item_id=item.item_id,
                    title=item.title,
                    representation="abstract",
                    text=item.abstract,
                    reason="abstract fits budget",
                ))
                remaining -= est
                continue

        best_chunk = _best_chunk_match(item, query_hint)
        if best_chunk:
            chunk_estimate = _token_estimate(best_chunk)
            if chunk_estimate <= remaining:
                entries.append(ContextPackageEntryOut(
                    item_id=item.item_id,
                    title=item.title,
                    representation="chunk",
                    text=best_chunk,
                    reason="chunk selected for budget/query fit",
                ))
                remaining -= chunk_estimate
                continue

        # Fall back to truncated source
        max_chars = remaining * 4
        truncated = item.source_text[:max_chars]
        if truncated:
            entries.append(ContextPackageEntryOut(
                item_id=item.item_id,
                title=item.title,
                representation="source",
                text=truncated,
                reason="truncated to budget",
            ))
            remaining -= _token_estimate(truncated)
        if remaining <= 0:
            break

    rationale = (
        f"heuristic resolver; {len(entries)}/{len(items)} items included; "
        f"{budget_tokens - remaining}/{budget_tokens} tokens used"
    )
    return entries, rationale


@app.post("/context/resolve", response_model=ContextPackageOut)
def context_resolve(req: ContextResolveRequest) -> ContextPackageOut:
    if not req.items:
        raise HTTPException(status_code=400, detail="items must not be empty")

    embedding_entries = _resolve_embedding_matches(req.items, req.budget_tokens, req.query_hint)
    consumed_budget = sum(_token_estimate(entry.text) for entry in embedding_entries)
    remaining_budget = max(0, req.budget_tokens - consumed_budget)
    embedded_item_ids = {entry.item_id for entry in embedding_entries}
    heuristic_items = [item for item in req.items if item.item_id not in embedded_item_ids]
    heuristic_entries, heuristic_rationale = _resolve_heuristic(heuristic_items, remaining_budget, req.query_hint)
    entries = embedding_entries + heuristic_entries

    if embedding_entries and heuristic_entries:
        rationale = f"embedding resolver selected {len(embedding_entries)} chunk(s); {heuristic_rationale}"
        resolution_mode = "mixed"
    elif embedding_entries:
        rationale = f"embedding resolver selected {len(embedding_entries)} chunk(s)"
        resolution_mode = "embedding"
    else:
        rationale = heuristic_rationale
        resolution_mode = "heuristic"

    total = sum(_token_estimate(e.text) for e in entries)
    return ContextPackageOut(
        id=str(uuid.uuid4()),
        consumer=req.consumer,
        thought_stream_id=req.thought_stream_id,
        entries=entries,
        rationale=rationale,
        total_token_estimate=total,
        resolution_mode=resolution_mode,
    )


# ---------------------------------------------------------------------------
# Embedding + ChromaDB (T14)
# ---------------------------------------------------------------------------

class ChunkIn(BaseModel):
    id: str
    index: int
    text: str


class EmbedRequest(BaseModel):
    item_id: str
    chunks: list[ChunkIn]


class EmbedResponse(BaseModel):
    item_id: str
    vector_status: str
    embedded_count: int


EMBEDDING_MODEL = "text-embedding-ada-002"
EMBEDDING_COLLECTION_PREFIX = "spike02_chunks"


def _embed_text(text: str) -> list[float]:
    """Generate embeddings via litellm (falls back to mock on error)."""
    try:
        runtime_api_key = _runtime_api_key()
        resp = litellm.embedding(
            model=EMBEDDING_MODEL,
            input=[text],
            api_key=runtime_api_key or None,
        )
        return resp.data[0]["embedding"]
    except Exception:
        # Mock: deterministic float list based on text hash
        import hashlib
        h = int(hashlib.md5(text.encode()).hexdigest(), 16)
        return [((h >> (i * 4)) & 0xF) / 16.0 for i in range(128)]


def _embedding_collection_name(embedding: list[float]) -> str:
    normalized_model = EMBEDDING_MODEL.replace("-", "_")
    return f"{EMBEDDING_COLLECTION_PREFIX}_{normalized_model}_{len(embedding)}d"


def _embed_context(req: EmbedRequest) -> EmbedResponse:
    if not CHROMA_AVAILABLE:
        raise HTTPException(status_code=503, detail="ChromaDB not available")
    if not req.chunks:
        return EmbedResponse(item_id=req.item_id, vector_status="ready", embedded_count=0)

    ids = [c.id for c in req.chunks]
    texts = [c.text for c in req.chunks]
    embeddings = [_embed_text(t) for t in texts]
    collection = _chroma_client.get_or_create_collection(
        name=_embedding_collection_name(embeddings[0])
    )
    metadatas = [{"item_id": req.item_id, "index": c.index} for c in req.chunks]

    collection.upsert(ids=ids, embeddings=embeddings, documents=texts, metadatas=metadatas)  # type: ignore[arg-type]
    return EmbedResponse(item_id=req.item_id, vector_status="ready", embedded_count=len(req.chunks))


@app.post("/context/embed", response_model=EmbedResponse)
def context_embed(req: EmbedRequest) -> EmbedResponse:
    return _embed_context(req)


@app.post("/workspace/items/process", response_model=WorkspaceStatePayload)
def process_workspace_item(req: WorkspaceItemProcessRequest) -> WorkspaceStatePayload:
    payload = _load_workspace_state()
    workspace = payload.workspacesByProjectId.get(req.projectId)
    if workspace is None:
        raise HTTPException(status_code=404, detail="Project workspace not found")

    item = req.item.model_copy(update={"content": req.sourceText})
    _upsert_workspace_item(workspace, item)
    _sync_project_list_entry(payload, req.projectId, workspace)

    derive_job = _create_workspace_job("derive-item", req.item.id, "Deriving abstract and chunks")
    _push_workspace_job(workspace, derive_job)
    _save_workspace_state(payload)

    derive_result = _derive_context(
        DeriveRequest(
            item_id=req.item.id,
            source_text=req.sourceText,
            target_forms=["abstract", "chunks"],
        )
    )

    chunks = derive_result.chunks or []
    if chunks:
        derive_detail = f"Derived {len(chunks)} chunk(s)"
        next_vector_status = "pending"
    else:
        derive_detail = "Derived abstract without chunks"
        next_vector_status = "none"

    _update_workspace_job(workspace, derive_job.id, status="completed", detail=derive_detail)
    _update_workspace_item_processing(
        workspace,
        req.item.id,
        source_text=req.sourceText,
        abstract=derive_result.abstract,
        chunks=chunks,
        vector_status=next_vector_status,
    )
    _sync_project_list_entry(payload, req.projectId, workspace)

    if not chunks:
        return _save_workspace_state(payload)

    embed_job = _create_workspace_job("embed-item", req.item.id, f"Embedding {len(chunks)} chunk(s)")
    _push_workspace_job(workspace, embed_job)
    _save_workspace_state(payload)

    try:
        embed_result = _embed_context(
            EmbedRequest(
                item_id=req.item.id,
                chunks=[
                    ChunkIn(id=chunk.id, index=chunk.index, text=chunk.text)
                    for chunk in chunks
                ],
            )
        )
        _update_workspace_job(
            workspace,
            embed_job.id,
            status="completed",
            detail=f"Embedded {embed_result.embedded_count} chunk(s)",
        )
        _update_workspace_item_processing(
            workspace,
            req.item.id,
            source_text=req.sourceText,
            abstract=derive_result.abstract,
            chunks=chunks,
            vector_status=embed_result.vector_status,
        )
    except HTTPException as exc:
        error_detail = exc.detail if isinstance(exc.detail, str) else "Embedding failed"
        _update_workspace_job(workspace, embed_job.id, status="error", detail=error_detail)
        _update_workspace_item_processing(
            workspace,
            req.item.id,
            source_text=req.sourceText,
            abstract=derive_result.abstract,
            chunks=chunks,
            vector_status="error",
        )
    except Exception:
        _update_workspace_job(workspace, embed_job.id, status="error", detail="Embedding failed")
        _update_workspace_item_processing(
            workspace,
            req.item.id,
            source_text=req.sourceText,
            abstract=derive_result.abstract,
            chunks=chunks,
            vector_status="error",
        )

    _sync_project_list_entry(payload, req.projectId, workspace)
    return _save_workspace_state(payload)


# ---------------------------------------------------------------------------
# Rolling summary (T04)
# ---------------------------------------------------------------------------

class SummarizeRequest(BaseModel):
    turns: list[TurnSummary]
    current_summary: Optional[str] = None


class SummarizeResponse(BaseModel):
    summary: str


@app.post("/thought-streams/{stream_id}/summarize", response_model=SummarizeResponse)
def summarize_stream(stream_id: str, req: SummarizeRequest) -> SummarizeResponse:
    if not req.turns:
        return SummarizeResponse(summary=req.current_summary or "")

    turns_text = "\n".join(
        f"{t.role.upper()}: {t.text[:300]}" for t in req.turns[-20:]
    )
    prior = f"\nPrior summary: {req.current_summary}" if req.current_summary else ""
    prompt = (
        "Produce a compact rolling summary (3-5 sentences) of this conversation segment. "
        "Focus on decisions, key facts, and open questions. Plain text only.\n\n"
        f"{prior}\n\nLatest turns:\n{turns_text}"
    )
    summary = _llm_call([{"role": "user", "content": prompt}]).strip()
    return SummarizeResponse(summary=summary)


# ---------------------------------------------------------------------------
# Web search via SearXNG (T11)
# ---------------------------------------------------------------------------

class WebSearchRequest(BaseModel):
    query: str
    max_results: int = 5


class WebResultOut(BaseModel):
    id: str
    url: str
    title: str
    snippet: str
    fetch_status: str = "not-fetched"
    fetched_content: Optional[str] = None
    attached_at: Optional[str] = None


class WebSearchSessionOut(BaseModel):
    id: str
    query: str
    created_at: str
    results: list[WebResultOut]
    attached_result_ids: list[str] = []


def _parse_searxng_html_results(html: str, max_results: int) -> list[dict[str, str]]:
    soup = BeautifulSoup(html, "html.parser")
    parsed: list[dict[str, str]] = []

    for article in soup.select("article.result"):
        link = article.select_one("h3 a") or article.select_one("a")
        if link is None:
            continue

        href = (link.get("href") or "").strip()
        title = link.get_text(" ", strip=True)
        snippet_node = article.select_one("p.content") or article.select_one("div.content") or article.select_one("p")
        snippet = snippet_node.get_text(" ", strip=True) if snippet_node else ""

        if href and title:
            parsed.append({"url": href, "title": title, "snippet": snippet})
        if len(parsed) >= max_results:
            break

    return parsed


@app.post("/search/web", response_model=WebSearchSessionOut)
def search_web(req: WebSearchRequest) -> WebSearchSessionOut:
    from datetime import datetime, timezone
    searxng_url = f"{SEARXNG_BASE_URL}/search"
    try:
        resp = httpx.get(
            searxng_url,
            params={"q": req.query, "format": "json", "language": "en"},
            timeout=10,
            headers={"Accept": "application/json", "User-Agent": "Mozilla/5.0"},
        )
        if resp.status_code == 403:
            resp = httpx.post(
                searxng_url,
                data={"q": req.query, "language": "en"},
                timeout=15,
                headers={"User-Agent": "Mozilla/5.0", "Accept": "text/html"},
            )
            resp.raise_for_status()
            raw_results = _parse_searxng_html_results(resp.text, req.max_results)
        else:
            resp.raise_for_status()
            data = resp.json()
            raw_results = data.get("results", [])[:req.max_results]
    except httpx.HTTPStatusError as exc:
        raise HTTPException(status_code=502, detail=f"SearXNG returned {exc.response.status_code}")
    except Exception as exc:
        raise HTTPException(status_code=503, detail=f"SearXNG unavailable: {exc}")

    session_id = str(uuid.uuid4())
    results = [
        WebResultOut(
            id=f"{session_id}-r{i:03d}",
            url=r.get("url", ""),
            title=r.get("title", "(no title)"),
            snippet=r.get("content", r.get("snippet", "")),
        )
        for i, r in enumerate(raw_results)
    ]
    session = WebSearchSessionOut(
        id=session_id,
        query=req.query,
        created_at=datetime.now(timezone.utc).isoformat(),
        results=results,
    )
    _web_search_sessions[session_id] = session
    return session


class FetchResultsRequest(BaseModel):
    result_ids: list[str]


class FetchResultsResponse(BaseModel):
    session_id: str
    fetched: list[WebResultOut]


# In-memory search state (spike-quality; lost on restart)
_web_search_sessions: dict[str, WebSearchSessionOut] = {}


def _fetch_url_text(url: str) -> str:
    try:
        resp = httpx.get(url, timeout=10, follow_redirects=True, headers={
            "User-Agent": "Mozilla/5.0 (compatible; SpikeFetcher/0.2)",
        })
        resp.raise_for_status()
        soup = BeautifulSoup(resp.text, "html.parser")
        for tag in soup(["script", "style", "nav", "footer", "header"]):
            tag.decompose()
        text = soup.get_text(separator="\n", strip=True)
        return text[:8000]
    except Exception as exc:
        return f"[fetch failed: {exc}]"


@app.post("/search/web/{session_id}/fetch", response_model=FetchResultsResponse)
def fetch_web_results(session_id: str, req: FetchResultsRequest) -> FetchResultsResponse:
    session = _web_search_sessions.get(session_id)
    if session is None:
        raise HTTPException(status_code=404, detail="search session not found")

    result_map = {result.id: result for result in session.results}
    fetched: list[WebResultOut] = []
    for result_id in req.result_ids:
        result = result_map.get(result_id)
        if result is None:
            raise HTTPException(status_code=404, detail=f"result '{result_id}' not found in session")

        text = _fetch_url_text(result.url)
        updated = result.model_copy(
            update={
                "fetch_status": "failed" if text.startswith("[fetch failed:") else "fetched",
                "fetched_content": text,
            }
        )
        fetched.append(updated)

    updated_results = [
        next((item for item in fetched if item.id == result.id), result)
        for result in session.results
    ]
    _web_search_sessions[session_id] = session.model_copy(update={"results": updated_results})
    return FetchResultsResponse(session_id=session_id, fetched=fetched)


class AttachResultsRequest(BaseModel):
    result_ids: list[str]


class AttachResultsResponse(BaseModel):
    session_id: str
    attached_count: int


@app.post("/search/web/{session_id}/attach", response_model=AttachResultsResponse)
def attach_web_results(session_id: str, req: AttachResultsRequest) -> AttachResultsResponse:
    session = _web_search_sessions.get(session_id)
    if session is None:
        raise HTTPException(status_code=404, detail="search session not found")

    attached_at = __import__("datetime").datetime.utcnow().isoformat() + "Z"
    attached_ids = set(session.attached_result_ids)
    attached_ids.update(req.result_ids)
    updated_results = [
        result.model_copy(update={
            "attached_at": attached_at if result.id in req.result_ids else result.attached_at,
        })
        for result in session.results
    ]
    _web_search_sessions[session_id] = session.model_copy(
        update={
            "results": updated_results,
            "attached_result_ids": sorted(attached_ids),
        }
    )
    return AttachResultsResponse(session_id=session_id, attached_count=len(req.result_ids))


# ---------------------------------------------------------------------------
# File ingest + text extraction (T13)
# ---------------------------------------------------------------------------

class IngestResponse(BaseModel):
    label: str
    source: str
    mime_type: str
    file_name: str


def _detect_mime(data: bytes, filename: str) -> str:
    if MAGIC_AVAILABLE:
        try:
            return _magic.from_buffer(data, mime=True)
        except Exception:
            pass
    ext = Path(filename).suffix.lower()
    return {
        ".pdf": "application/pdf",
        ".docx": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        ".txt": "text/plain",
        ".md": "text/markdown",
        ".csv": "text/csv",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
    }.get(ext, "application/octet-stream")


def _extract_text(data: bytes, mime_type: str, filename: str) -> str:
    import io
    if mime_type == "application/pdf" and PDF_AVAILABLE:
        try:
            text = (_pdf_extract_text(io.BytesIO(data)) or "").strip()
            if text:
                return text
        except Exception:
            pass
    if mime_type == "application/pdf" and PDF_OCR_AVAILABLE and TESSERACT_AVAILABLE:
        try:
            pdf = _pdfium.PdfDocument(io.BytesIO(data))
            page_texts: list[str] = []
            for page_index in range(len(pdf)):
                page = pdf[page_index]
                bitmap = page.render(scale=2)
                try:
                    image = bitmap.to_pil()
                    text = _pytesseract.image_to_string(image).strip()
                    if text:
                        page_texts.append(text)
                finally:
                    bitmap.close()
                    page.close()
            combined = "\n\n".join(page_texts).strip()
            if combined:
                return combined
        except Exception:
            pass
    if mime_type == "application/vnd.openxmlformats-officedocument.wordprocessingml.document" and DOCX_AVAILABLE:
        try:
            doc = _DocxDocument(io.BytesIO(data))
            return "\n".join(p.text for p in doc.paragraphs)
        except Exception:
            pass
    if mime_type == "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" and XLSX_AVAILABLE:
        try:
            wb = _openpyxl.load_workbook(io.BytesIO(data), read_only=True, data_only=True)
            lines = []
            for ws in wb.worksheets:
                for row in ws.iter_rows(values_only=True):
                    lines.append("\t".join(str(v) for v in row if v is not None))
            return "\n".join(lines)
        except Exception:
            pass
    if mime_type.startswith("image/") and TESSERACT_AVAILABLE:
        try:
            img = _PILImage.open(io.BytesIO(data))
            return _pytesseract.image_to_string(img)
        except Exception:
            pass
    if mime_type in ("text/plain", "text/markdown", "text/csv", "application/json") or filename.endswith((".txt", ".md", ".csv", ".json")):
        try:
            return data.decode("utf-8", errors="replace")
        except Exception:
            pass
    raise HTTPException(
        status_code=422,
        detail=f"Cannot extract text from file type '{mime_type}'. "
               "Supported: PDF, DOCX, XLSX, TXT, MD, CSV, JSON, and images (with tesseract)."
    )


@app.post("/ingest/file", response_model=IngestResponse)
async def ingest_file(file: UploadFile = File(...)) -> IngestResponse:
    data = await file.read()
    if not data:
        raise HTTPException(status_code=400, detail="Empty file")
    filename = file.filename or "upload"
    mime_type = _detect_mime(data, filename)
    text = _extract_text(data, mime_type, filename)
    label = Path(filename).stem.replace("_", " ").replace("-", " ").title()
    return IngestResponse(
        label=label,
        source=text,
        mime_type=mime_type,
        file_name=filename,
    )
