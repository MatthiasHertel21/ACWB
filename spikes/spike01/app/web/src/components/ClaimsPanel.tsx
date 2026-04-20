// ClaimsPanel — T07 extraction, T08 evidence+review, T09 search+filter.
// T12 contradiction hints are triggered via onAnalyzeContradictions callback
// which fires a pre-composed message into the shared chat.
import { useEffect, useState } from 'react';
import type { Claim, ClaimType, ClaimReviewState, ProjectItem } from '../types';
import { apiExtractClaims } from '../api';
import type { RawClaim } from '../api';

interface Props {
  claims: Claim[];
  includedItems: ProjectItem[];
  onSetClaims: (claims: Claim[]) => void;
  onSetClaimReview: (id: string, state: ClaimReviewState) => void;
  onAnalyzeContradictions: () => void;
  onFocusClaim?: (id: string) => void;
  focusedClaimId?: string | null;
  hideHeader?: boolean;
  hidePrimaryAction?: boolean;
  extractSignal?: number;
}

const TYPE_CLASS: Record<ClaimType, string> = {
  requirement: 'claimReq',
  decision: 'claimDec',
  assumption: 'claimAss',
  risk: 'claimRisk',
  'open-question': 'claimOQ',
};

function toClaimType(raw: string): ClaimType {
  const valid: ClaimType[] = ['requirement', 'decision', 'assumption', 'risk', 'open-question'];
  return valid.includes(raw as ClaimType) ? (raw as ClaimType) : 'assumption';
}

function convertRaw(rawClaims: RawClaim[], items: ProjectItem[]): Claim[] {
  return rawClaims.map((r) => ({
    id: r.id,
    text: r.text,
    type: toClaimType(r.type),
    reviewState: 'candidate' as ClaimReviewState,
    evidence: r.evidence.map((ev) => ({
      itemId: items[ev.item_index]?.id ?? '',
      excerpt: ev.excerpt,
    })),
    relations: [],
  }));
}

export function ClaimsPanel({
  claims,
  includedItems,
  onSetClaims,
  onSetClaimReview,
  onAnalyzeContradictions,
  onFocusClaim,
  focusedClaimId,
  hideHeader = false,
  hidePrimaryAction = false,
  extractSignal = 0,
}: Props) {
  const [extracting, setExtracting] = useState(false);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [dismissedOpen, setDismissedOpen] = useState(false);

  useEffect(() => {
    if (extractSignal > 0) {
      void handleExtract();
    }
  }, [extractSignal]);

  async function handleExtract() {
    if (includedItems.length === 0) return;
    setExtracting(true);
    setExtractError(null);
    try {
      const texts = includedItems.map((i) => `${i.title}\n\n${i.content ?? i.description}`);
      const raw = await apiExtractClaims(texts);
      onSetClaims(convertRaw(raw, includedItems));
    } catch (err) {
      setExtractError(err instanceof Error ? err.message : 'Extraction failed');
    } finally {
      setExtracting(false);
    }
  }

  const q = search.trim().toLowerCase();
  const filtered = q
    ? claims.filter((c) => c.text.toLowerCase().includes(q) || c.type.includes(q))
    : claims;

  const accepted = claims.filter((c) => c.reviewState === 'accepted').length;
  const candidates = claims.filter((c) => c.reviewState === 'candidate').length;
  const dismissed = claims.filter((c) => c.reviewState === 'dismissed').length;
  const reviewClaims = filtered.filter((c) => c.reviewState === 'candidate');
  const acceptedClaims = filtered.filter((c) => c.reviewState === 'accepted');
  const dismissedClaims = filtered.filter((c) => c.reviewState === 'dismissed');

  function renderClaimCard(claim: Claim) {
    return (
      <div
        key={claim.id}
        className={`claimCard reviewState-${claim.reviewState} ${focusedClaimId === claim.id ? 'claimFocused' : ''}`}
        onClick={() => onFocusClaim?.(claim.id)}
      >
        <div className="claimHeader">
          <span className={`claimTypeBadge ${TYPE_CLASS[claim.type]}`}>
            {claim.type}
          </span>
          <div className="claimReviewActions">
            {claim.reviewState !== 'accepted' && (
              <button
                className="btnAccept"
                title="Accept"
                onClick={(e) => { e.stopPropagation(); onSetClaimReview(claim.id, 'accepted'); }}
              >
                ✓
              </button>
            )}
            {claim.reviewState !== 'dismissed' && (
              <button
                className="btnDismiss"
                title="Dismiss"
                onClick={(e) => { e.stopPropagation(); onSetClaimReview(claim.id, 'dismissed'); }}
              >
                ✕
              </button>
            )}
            {claim.reviewState !== 'candidate' && (
              <button
                className="btnGhost"
                title="Reset to candidate"
                onClick={(e) => { e.stopPropagation(); onSetClaimReview(claim.id, 'candidate'); }}
              >
                ↺
              </button>
            )}
          </div>
        </div>

        <p className="claimText">{claim.text}</p>

        {claim.evidence.length > 0 && (
          <>
            <button
              className="claimEvidenceToggle"
              onClick={(e) => {
                e.stopPropagation();
                setExpandedId((prev) => (prev === claim.id ? null : claim.id));
              }}
            >
              {expandedId === claim.id
                ? 'Hide source'
                : `Source (${claim.evidence.length})`}
            </button>
            {expandedId === claim.id && (
              <div className="claimEvidenceList">
                {claim.evidence.map((ev, i) => (
                  <blockquote key={i} className="evidenceQuote">
                    "{ev.excerpt}"
                  </blockquote>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <div className="claimsPanel">
      {!hideHeader && (
        <div className="panelHeader claimsHeader">
          <h2>Findings</h2>
          {claims.length > 0 && <span className="badge">{accepted} accepted</span>}
        </div>
      )}

      <div className="claimsToolbar">
        {!hidePrimaryAction && (
          <button
            className="btnPrimary"
            onClick={() => void handleExtract()}
            disabled={extracting || includedItems.length === 0}
          >
            {extracting ? 'Extracting…' : 'Extract findings'}
          </button>
        )}
        {accepted > 0 && (
          <button className="btnSecondary" onClick={onAnalyzeContradictions}>
            Find Contradictions
          </button>
        )}
        {extractError && <span className="errorHint">{extractError}</span>}
        {claims.length > 0 && (
          <span className="claimStats">
            {candidates} candidate · {accepted} accepted · {dismissed} dismissed
          </span>
        )}
        {includedItems.length === 0 && !extractError && (
          <span className="muted">Add sources in the context section first.</span>
        )}
      </div>

      {claims.length > 0 && (
        <input
          className="searchInput"
          placeholder="Search findings…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      )}

      {filtered.length === 0 && claims.length === 0 && (
        <p className="emptyHint">No claims yet. Extract them from the current sources.</p>
      )}
      {filtered.length === 0 && claims.length > 0 && (
        <p className="emptyHint">No claims match "{search}".</p>
      )}

      {reviewClaims.length > 0 && (
        <section className="claimSection">
          <div className="claimSectionHeader">
            <div>
              <h3>To review</h3>
              <p>New findings waiting for a keep or dismiss decision.</p>
            </div>
            <span className="badge">{reviewClaims.length}</span>
          </div>
          <div className="claimGrid">
            {reviewClaims.map(renderClaimCard)}
          </div>
        </section>
      )}

      {acceptedClaims.length > 0 && (
        <section className="claimSection">
          <div className="claimSectionHeader">
            <div>
              <h3>Accepted in scope</h3>
              <p>These findings are available to chat and draft generation.</p>
            </div>
            <span className="badge">{acceptedClaims.length}</span>
          </div>
          <div className="claimGrid">
            {acceptedClaims.map(renderClaimCard)}
          </div>
        </section>
      )}

      {dismissedClaims.length > 0 && (
        <section className="claimSection claimSectionMuted">
          <div className="claimSectionHeader">
            <div>
              <h3>Dismissed</h3>
              <p>Rejected findings kept for auditability.</p>
            </div>
            <div className="claimSectionActions">
              <span className="badge">{dismissedClaims.length}</span>
              <button className="btnGhost btnSm" onClick={() => setDismissedOpen((open) => !open)}>
                {dismissedOpen ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>
          {dismissedOpen && (
            <div className="claimGrid">
              {dismissedClaims.map(renderClaimCard)}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
