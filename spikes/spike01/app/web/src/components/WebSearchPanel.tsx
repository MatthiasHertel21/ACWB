// T11 / T12 — Web search panel component.
// Allows the user to search the web via SearXNG, preview results, and attach
// selected results as clipboard context items.

import { useState } from 'react';
import { useEffect, useRef } from 'react';
import type { WebSearchSession, WebResult } from '../types';
import { apiSearchWeb, apiFetchWebResults, apiAttachWebResults } from '../api';

interface Props {
  sessions: WebSearchSession[];
  onNewSession: (session: WebSearchSession) => void;
  onUpdateSession: (session: WebSearchSession) => void;
  onAttachAsItem: (label: string, source: string) => void;
  hideHeader?: boolean;
  hideHelp?: boolean;
  focusSearchSignal?: number;
}

export function WebSearchPanel({
  sessions,
  onNewSession,
  onUpdateSession,
  onAttachAsItem,
  hideHeader = false,
  hideHelp = false,
  focusSearchSignal = 0,
}: Props) {
  const [query, setQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [fetchingIds, setFetchingIds] = useState<Set<string>>(new Set());
  const searchInputRef = useRef<HTMLInputElement>(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) ?? sessions[0] ?? null;
  const attachedCount = activeSession?.results.filter((result) => Boolean(result.attachedAt)).length ?? 0;

  useEffect(() => {
    if (focusSearchSignal <= 0) return;
    searchInputRef.current?.focus();
    searchInputRef.current?.select();
  }, [focusSearchSignal]);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || searching) return;
    setSearching(true);
    setSearchError('');
    try {
      const session = await apiSearchWeb(query.trim(), 8);
      onNewSession(session);
      setActiveSessionId(session.id);
      setQuery('');
    } catch (err) {
      setSearchError(err instanceof Error ? err.message : 'Search failed. Is SearXNG running?');
    } finally {
      setSearching(false);
    }
  }

  async function handleFetch(result: WebResult) {
    if (!activeSession) return;
    setFetchingIds((prev) => new Set(prev).add(result.id));
    try {
      const res = await apiFetchWebResults(activeSession.id, [result.id]);
      onUpdateSession({
        ...activeSession,
        results: activeSession.results.map((r) => {
          const fetched = res.fetched.find((f) => f.id === r.id);
          return fetched ?? r;
        }),
      });
    } finally {
      setFetchingIds((prev) => {
        const next = new Set(prev);
        next.delete(result.id);
        return next;
      });
    }
  }

  async function handleAttach(result: WebResult) {
    if (!activeSession) return;
    try {
      let attachedResult = result;

      if (!result.fetchedContent) {
        const fetchResponse = await apiFetchWebResults(activeSession.id, [result.id]);
        const fetchedResult = fetchResponse.fetched.find((entry) => entry.id === result.id);
        if (fetchedResult) {
          attachedResult = fetchedResult;
          onUpdateSession({
            ...activeSession,
            results: activeSession.results.map((existing) =>
              existing.id === result.id ? fetchedResult : existing,
            ),
          });
        }
      }

      await apiAttachWebResults(activeSession.id, [result.id]);
      const source = attachedResult.fetchedContent ?? attachedResult.snippet;
      onAttachAsItem(`Web: ${result.title}`, source);
      onUpdateSession({
        ...activeSession,
        attachedResultIds: activeSession.attachedResultIds.includes(result.id)
          ? activeSession.attachedResultIds
          : [...activeSession.attachedResultIds, result.id],
        results: activeSession.results.map((r) =>
          r.id === result.id
            ? { ...attachedResult, attachedAt: new Date().toISOString() }
            : r,
        ),
      });
    } catch {
      // non-blocking — attachment failure doesn't break UI
    }
  }

  return (
    <div className="webSearchPanel">
      {!hideHeader && <h3 className="panelTitle">Live Sources</h3>}
      {!hideHelp && (
        <p className="searchHelp">
          Use this when the chat needs current external information. Search finds candidates, and <strong>Attach</strong> adds one to the working context.
        </p>
      )}

      <form className="searchForm" onSubmit={handleSearch}>
        <input
          ref={searchInputRef}
          className="searchInput"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search live sources…"
          disabled={searching}
        />
        <button className="btnPrimary" type="submit" disabled={searching || !query.trim()}>
          {searching ? '…' : 'Find sources'}
        </button>
      </form>

      {searchError && <p className="searchError">{searchError}</p>}

      {activeSession && (
        <p className="searchMeta">
          {activeSession.results.length} results in this session, {attachedCount} attached to the workspace context.
        </p>
      )}

      {sessions.length > 1 && (
        <div className="sessionChips">
          {sessions.map((s) => (
            <button
              key={s.id}
              className={`chip ${s.id === activeSession?.id ? 'active' : ''}`}
              onClick={() => setActiveSessionId(s.id)}
              title={s.query}
            >
              {s.query.slice(0, 30)}{s.query.length > 30 ? '…' : ''}
            </button>
          ))}
        </div>
      )}

      {activeSession && (
        <ul className="searchResults">
          {activeSession.results.map((result) => (
            <li key={result.id} className={`searchResult ${result.attachedAt ? 'attached' : ''}`}>
              <a href={result.url} target="_blank" rel="noopener noreferrer" className="resultTitle">
                {result.title}
              </a>
              <p className="resultSnippet">
                {result.fetchedContent
                  ? result.fetchedContent.slice(0, 200) + (result.fetchedContent.length > 200 ? '…' : '')
                  : result.snippet}
              </p>
              <div className="resultActions">
                {!result.fetchedContent && (
                  <button
                    className="btnGhost btnSm"
                    onClick={() => handleFetch(result)}
                    disabled={fetchingIds.has(result.id)}
                  >
                    {fetchingIds.has(result.id) ? 'Fetching…' : 'Fetch'}
                  </button>
                )}
                {!result.attachedAt ? (
                  <button
                    className="btnPrimary btnSm"
                    onClick={() => handleAttach(result)}
                  >
                    Attach
                  </button>
                ) : (
                  <span className="attachedBadge">✓ Attached</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {activeSession && activeSession.results.length === 0 && (
        <p className="emptyState">No results for this search.</p>
      )}
    </div>
  );
}
