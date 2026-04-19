// ArtifactsPanel — T13 generation, T14 basis+traceability, T15 revision via chat.
import { useState } from 'react';
import type { Artifact, ArtifactType, ArtifactSection, ChatTurn } from '../types';

const ARTIFACT_TYPES: { value: ArtifactType; label: string }[] = [
  { value: 'concept-note', label: 'Concept Note' },
  { value: 'decision-record', label: 'Decision Record' },
];

interface Props {
  artifacts: Artifact[];
  activeArtifact: Artifact | null;
  chatHistory: ChatTurn[];
  includedItemTitles: string[];
  onGenerateArtifact: (artifactType: ArtifactType, chatSummary: string) => Promise<void>;
  onReviseArtifact: (artifactId: string, instruction: string) => Promise<void>;
  onSetActiveArtifactId: (id: string | null) => void;
  selectedType?: ArtifactType;
  onSelectType?: (type: ArtifactType) => void;
}

function getSectionBasisNotes(section: ArtifactSection, artifact: Artifact): string[] {
  if (section.basisNotes && section.basisNotes.length > 0) {
    return section.basisNotes.slice(0, 3);
  }
  const sectionText = `${section.heading} ${section.body}`.toLowerCase();
  const notes = artifact.basis.map((entry) => entry.excerpt ?? '').filter(Boolean);
  const keywords = sectionText
    .split(/[^a-z0-9]+/i)
    .filter((token) => token.length > 4);

  const matched = notes.filter((note) => {
    const lowerNote = note.toLowerCase();
    return keywords.some((keyword) => lowerNote.includes(keyword));
  });

  return (matched.length > 0 ? matched : notes).slice(0, 2);
}

export function ArtifactsPanel({
  artifacts,
  activeArtifact,
  chatHistory,
  includedItemTitles,
  onGenerateArtifact,
  onReviseArtifact,
  onSetActiveArtifactId,
  selectedType: controlledSelectedType,
  onSelectType,
}: Props) {
  const [selectedType, setSelectedType] = useState<ArtifactType>(controlledSelectedType ?? 'concept-note');
  const [generating, setGenerating] = useState(false);
  const [revising, setRevising] = useState(false);
  const [reviseInput, setReviseInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const effectiveSelectedType = controlledSelectedType ?? selectedType;

  function handleSelectType(type: ArtifactType) {
    setSelectedType(type);
    onSelectType?.(type);
  }

  function chatSummary() {
    return chatHistory
      .map((t) => `${t.role === 'user' ? 'User' : 'Assistant'}: ${t.content}`)
      .join('\n');
  }

  async function handleGenerate() {
    if (includedItemTitles.length === 0) {
      setError('Include at least one project item first.');
      return;
    }
    setGenerating(true);
    setError(null);
    try {
      await onGenerateArtifact(effectiveSelectedType, chatSummary());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setGenerating(false);
    }
  }

  async function handleRevise() {
    const instruction = reviseInput.trim();
    if (!instruction || !activeArtifact || revising) return;
    setRevising(true);
    setError(null);
    try {
      await onReviseArtifact(activeArtifact.id, instruction);
      setReviseInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Revision failed');
    } finally {
      setRevising(false);
    }
  }

  return (
    <div className="artifactsPanel">
      <div className="panelHeader artifactPanelHeader">
        <h2>Draft Output</h2>
        {activeArtifact && <span className="badge">Active draft</span>}
      </div>

      {/* T13 — Generation toolbar */}
      <div className="artifactToolbar">
        <div className="artifactTypeSelector">
          {ARTIFACT_TYPES.map(({ value, label }) => (
            <button
              key={value}
              className={`typeBtn ${effectiveSelectedType === value ? 'selected' : ''}`}
              onClick={() => handleSelectType(value)}
            >
              {label}
            </button>
          ))}
        </div>
        <button
          className="btnPrimary"
          onClick={() => void handleGenerate()}
          disabled={generating}
        >
          {generating ? 'Generating…' : 'Create draft'}
        </button>
        {error && <span className="errorHint">{error}</span>}
      </div>

      {/* Artifact version history */}
      {artifacts.length > 1 && (
        <div className="artifactHistory">
          {artifacts.map((a) => (
            <button
              key={a.id}
              className={`artifactHistoryBtn ${a.id === activeArtifact?.id ? 'active' : ''}`}
              onClick={() => onSetActiveArtifactId(a.id)}
            >
              {a.type === 'concept-note' ? 'CN' : 'DR'}: {a.title.slice(0, 36)}…
            </button>
          ))}
        </div>
      )}

      {/* T14 — Artifact display + basis */}
      {activeArtifact ? (
        <div className="artifactDisplay">
          <div className="artifactMeta">
            <span className="itemType">{activeArtifact.type}</span>
            <span className="muted">{new Date(activeArtifact.createdAt).toLocaleString()}</span>
          </div>
          <h2 className="artifactTitle">{activeArtifact.title}</h2>

          {activeArtifact.basis.length > 0 && (
            <div className="artifactBasis">
              <span className="basisLabel">Basis:</span>
              <span className="muted">
                {' '}
                {activeArtifact.basis.map((b) => b.excerpt ?? '').join(' · ')}
              </span>
            </div>
          )}

          <div className="artifactSections">
            {activeArtifact.sections.map((sec, i) => (
              <section key={i} className="artifactSection">
                <h3>{sec.heading}</h3>
                <p>{sec.body}</p>
                {getSectionBasisNotes(sec, activeArtifact).length > 0 && (
                  <div className="artifactSectionBasis">
                    <span className="basisLabel">Traceability</span>
                    <div className="artifactBasisList">
                      {getSectionBasisNotes(sec, activeArtifact).map((note) => (
                        <span key={note} className="artifactBasisChip">{note}</span>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* T15 — Revision via chat */}
          <div className="revisePanel">
            <h4>Revise draft</h4>
            <div className="chatInputRow">
              <input
                className="chatInput"
                placeholder="Describe what to change or add…"
                value={reviseInput}
                disabled={revising}
                onChange={(e) => setReviseInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    void handleRevise();
                  }
                }}
              />
              <button
                className="chatSend"
                onClick={() => void handleRevise()}
                disabled={revising || !reviseInput.trim()}
              >
                {revising ? '…' : 'Revise'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <p className="emptyHint">
          {includedItemTitles.length === 0
            ? 'Add and include sources first, then create a draft.'
            : 'Create a draft from the current workspace context.'}
        </p>
      )}
    </div>
  );
}
