// ProjectPanel — T01 project shell, T02 file+clipboard ingestion,
// T03 item cards, T04 include+priority controls.
import { useEffect, useRef, useState } from 'react';
import type { ProjectItem, Priority } from '../types';

type SourceViewMode = 'list' | 'cards-small' | 'cards-large';

interface Props {
  items: ProjectItem[];
  onAddFile: (file: File) => Promise<void> | void;
  onSetIncluded: (id: string, included: boolean) => void;
  onSetPriority: (id: string, priority: Priority) => void;
  onRemove: (id: string) => void;
  onFocusItem?: (id: string) => void;
  focusedItemId?: string | null;
  filePickerSignal?: number;
  hideHeader?: boolean;
  viewMode?: SourceViewMode;
  claimCountsByItemId?: Record<string, number>;
}

type SourceSortKey = 'title' | 'status' | 'size' | 'priority' | 'provenance';

function formatBytes(byteSize?: number) {
  if (!byteSize || Number.isNaN(byteSize)) return 'n/a';
  if (byteSize < 1024) return `${byteSize} B`;
  if (byteSize < 1024 * 1024) return `${Math.round(byteSize / 1024)} KB`;
  return `${(byteSize / (1024 * 1024)).toFixed(1)} MB`;
}

function getPriorityLabel(priority: Priority) {
  return priority === 'high' ? 'High' : 'Normal';
}

function getSourceStatusRank(item: ProjectItem, claimCount: number) {
  if (claimCount > 0) return 3;
  if (item.vectorStatus === 'ready') return 2;
  return 1;
}

function getSourceStatusLabel(item: ProjectItem, claimCount: number) {
  if (claimCount > 0) return 'Claims extracted';
  if (item.vectorStatus === 'ready') return 'Indexed';
  if (item.vectorStatus === 'pending') return 'Indexing';
  if (item.vectorStatus === 'error') return 'Index failed';
  return 'Uploaded';
}

function sortItems(
  items: ProjectItem[],
  sortKey: SourceSortKey,
  sortDirection: 'asc' | 'desc',
  claimCountsByItemId: Record<string, number>,
) {
  const direction = sortDirection === 'asc' ? 1 : -1;
  return [...items].sort((left, right) => {
    const leftClaims = claimCountsByItemId[left.id] ?? 0;
    const rightClaims = claimCountsByItemId[right.id] ?? 0;
    let result = 0;
    switch (sortKey) {
      case 'status':
        result = getSourceStatusRank(left, leftClaims) - getSourceStatusRank(right, rightClaims);
        break;
      case 'size':
        result = (left.byteSize ?? 0) - (right.byteSize ?? 0);
        break;
      case 'priority':
        result = (left.priority === 'high' ? 1 : 0) - (right.priority === 'high' ? 1 : 0);
        break;
      case 'provenance':
        result = left.provenance.localeCompare(right.provenance);
        break;
      case 'title':
      default:
        result = left.title.localeCompare(right.title);
        break;
    }
    return result * direction;
  });
}

function SourceIcon({ item, claimCount }: { item: ProjectItem; claimCount: number }) {
  const statusClass = claimCount > 0
    ? 'status-claims'
    : item.vectorStatus === 'ready'
      ? 'status-indexed'
      : item.vectorStatus === 'pending'
        ? 'status-pending'
        : item.vectorStatus === 'error'
          ? 'status-error'
          : 'status-uploaded';

  return (
    <span className={`sourceStatusIcon ${statusClass}`} aria-hidden="true">
      {item.type === 'file' ? (
        <svg viewBox="0 0 24 24" className="sourceStatusSvg">
          <path fill="currentColor" d="M7 3.5A2.5 2.5 0 0 0 4.5 6v12A2.5 2.5 0 0 0 7 20.5h10A2.5 2.5 0 0 0 19.5 18V9.5L14 4H7Zm6.5 1.8 4.2 4.2H15a1.5 1.5 0 0 1-1.5-1.5V5.3Z" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="sourceStatusSvg">
          <path fill="currentColor" d="M6 4.5A2.5 2.5 0 0 0 3.5 7v10A2.5 2.5 0 0 0 6 19.5h12a2.5 2.5 0 0 0 2.5-2.5V7A2.5 2.5 0 0 0 18 4.5H6Zm2 3h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Zm0 4h8a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Zm0 4h5a1 1 0 1 1 0 2H8a1 1 0 1 1 0-2Z" />
        </svg>
      )}
    </span>
  );
}

export function ProjectPanel({
  items,
  onAddFile,
  onSetIncluded,
  onSetPriority,
  onRemove,
  onFocusItem,
  focusedItemId,
  filePickerSignal = 0,
  hideHeader = false,
  viewMode = 'cards-small',
  claimCountsByItemId = {},
}: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileError, setFileError] = useState('');
  const [fileUploading, setFileUploading] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SourceSortKey>('title');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    if (filePickerSignal > 0) {
      fileInputRef.current?.click();
    }
  }, [filePickerSignal]);

  useEffect(() => {
    if (openMenuId === null) return;
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Element;
      if (!target.closest('.itemMenuWrap')) setOpenMenuId(null);
    }
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [openMenuId]);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files) return;

    setFileUploading(true);
    setFileError('');
    try {
      for (const file of Array.from(files)) {
        await onAddFile(file);
      }
    } catch (err) {
      setFileError(err instanceof Error ? err.message : 'File upload failed');
    } finally {
      setFileUploading(false);
    }

    e.target.value = '';
  }
  const included = items.filter((i) => i.included).length;
  const visibleItems = items.filter((item) => item.included);
  const sortedItems = sortItems(visibleItems, sortKey, sortDirection, claimCountsByItemId);

  function toggleSort(nextKey: SourceSortKey) {
    if (sortKey === nextKey) {
      setSortDirection((current) => (current === 'asc' ? 'desc' : 'asc'));
      return;
    }
    setSortKey(nextKey);
    setSortDirection('asc');
  }

  function priorityToggle(item: ProjectItem) {
    return item.priority === 'high' ? 'normal' : 'high';
  }

  function renderPriorityButton(item: ProjectItem) {
    return (
      <button
        className={`priorityIconToggle priority-${item.priority === 'high' ? 'high' : 'normal'}`}
        title={`Priority: ${getPriorityLabel(item.priority)}. Click to toggle.`}
        onClick={(e) => {
          e.stopPropagation();
          onSetPriority(item.id, priorityToggle(item));
        }}
      >
        {item.priority === 'high' ? '!' : '•'}
      </button>
    );
  }

  function renderSourceTable() {
    return (
      <div className="itemTableWrap">
        <table className="itemTable">
          <thead>
            <tr>
              <th><button className="sortButton" onClick={() => toggleSort('title')}>Source</button></th>
              <th><button className="sortButton" onClick={() => toggleSort('status')}>Status</button></th>
              <th><button className="sortButton" onClick={() => toggleSort('size')}>Size</button></th>
              <th><button className="sortButton" onClick={() => toggleSort('priority')}>Priority</button></th>
              <th><button className="sortButton" onClick={() => toggleSort('provenance')}>Origin</button></th>
            </tr>
          </thead>
          <tbody>
            {sortedItems.map((item) => {
              const claimCount = claimCountsByItemId[item.id] ?? 0;
              const statusLabel = getSourceStatusLabel(item, claimCount);
              const tooltip = [
                item.fileName ? `File: ${item.fileName}` : `Title: ${item.title}`,
                item.mimeType ? `Format: ${item.mimeType}` : undefined,
                item.byteSize ? `Size: ${formatBytes(item.byteSize)}` : undefined,
                item.createdAt ? `Added: ${new Date(item.createdAt).toLocaleString()}` : undefined,
                item.chunkCount ? `Chunks: ${item.chunkCount}` : 'Chunks: 0',
                `Claims: ${claimCount}`,
              ].filter(Boolean).join('\n');
              return (
                <tr key={item.id} className={focusedItemId === item.id ? 'isFocused' : ''} onClick={() => onFocusItem?.(item.id)}>
                  <td>
                    <div className="tableSourceCell" title={tooltip}>
                      <SourceIcon item={item} claimCount={claimCount} />
                      <div>
                        <div className="tableCellPrimary clampTwoLines">{item.title}</div>
                        <div className="tableCellSecondary clampTwoLines">{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td title={statusLabel}>{statusLabel}</td>
                  <td>{formatBytes(item.byteSize)}</td>
                  <td>{getPriorityLabel(item.priority)}</td>
                  <td title={item.provenance}><span className="truncateSingleLine">{item.provenance}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className={`projectPanelContent projectPanel-${viewMode}`}>
      {!hideHeader && (
        <div className="panelHeader">
          <h2>Project Sources</h2>
          <span className="badge">{included}/{items.length} in context</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept=".txt,.md,.csv,.json,.pdf,.docx,.xlsx,.png,.jpg,.jpeg,.webp"
        multiple
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {fileUploading && <p className="muted">Uploading files…</p>}

      {fileError && <p className="uploadError">{fileError}</p>}

      {visibleItems.length === 0 && (
        <p className="emptyHint">No sources yet. Add a file or paste longer content into the chat input.</p>
      )}

      {viewMode === 'list' ? renderSourceTable() : (
        <div className="itemGrid sourceItemGrid">
          {sortedItems.map((item) => {
            const claimCount = claimCountsByItemId[item.id] ?? 0;
            const statusLabel = getSourceStatusLabel(item, claimCount);
            const tooltip = [
              item.fileName ? `File: ${item.fileName}` : `Title: ${item.title}`,
              item.mimeType ? `Format: ${item.mimeType}` : undefined,
              item.byteSize ? `Size: ${formatBytes(item.byteSize)}` : undefined,
              item.createdAt ? `Added: ${new Date(item.createdAt).toLocaleString()}` : undefined,
              item.chunkCount ? `Chunks: ${item.chunkCount}` : 'Chunks: 0',
              `Claims: ${claimCount}`,
            ].filter(Boolean).join('\n');

            return (
              <article
                key={item.id}
                className={`itemCard sourceCard ${focusedItemId === item.id ? 'itemFocused' : ''}`}
                onClick={() => onFocusItem?.(item.id)}
              >
                <div className="itemHeader sourceCardHeader">
                  <div className="sourceCardStatusWrap" title={tooltip}>
                    <SourceIcon item={item} claimCount={claimCount} />
                    <span className="srOnly">{statusLabel}</span>
                  </div>
                  <div className="itemControls">
                    {renderPriorityButton(item)}
                    <span className="sourceCardSize">{formatBytes(item.byteSize)}</span>
                    <div className="itemMenuWrap">
                      <button
                        className="cardMenuTrigger"
                        title="Source actions"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId((current) => (current === item.id ? null : item.id));
                        }}
                      >···</button>
                      {openMenuId === item.id && (
                        <div className="cardMenuDropdown">
                          <button className="cardMenuItem" onClick={(e) => { e.stopPropagation(); onSetIncluded(item.id, false); setOpenMenuId(null); }}>Hide</button>
                          <button className="cardMenuItem menuItemDanger" onClick={(e) => { e.stopPropagation(); onRemove(item.id); setOpenMenuId(null); }}>Remove</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div className="sourceCardBody">
                  <h3 className="clampTwoLines">{item.title}</h3>
                  <p className="clampTwoLines">{item.description}</p>
                </div>
                <div className="sourceCardFooter">
                  <span className="provenance truncateSingleLine" title={item.provenance}>{item.provenance}</span>
                  <span className="sourceCardStatusText" title={statusLabel}>{statusLabel}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
