// ChatPanel — T05 chat surface, T06 grounding + response basis.
// Reusable across Step 01 (item-grounded) and Step 02 (claim-grounded).
import { useRef, useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeHighlight from 'rehype-highlight';
import remarkGfm from 'remark-gfm';
import type { ChatTurn } from '../types';

const demoAnswer = `## Draft direction

The current context points to a **risk-managed response**:

- keep the delivery scope explicit
- flag the pricing constraint early
- separate confirmed inputs from open questions

### Suggested structure

| Section | Why it matters |
| --- | --- |
| Scope summary | Mirrors the customer brief |
| Constraint note | Prevents hidden cost drift |
| Open questions | Keeps unresolved tensions visible |

\`\`\`ts
const draftPlan = {
  focus: 'scope-first',
  includeRiskNote: true,
  nextAction: 'confirm open pricing assumptions',
};
\`\`\`

> This answer stays grounded in the included project items and avoids inventing delivery commitments.`;

interface GroundingItem {
  title: string;
}

interface QuickActionGroup {
  label: string;
  actions: Array<{
    label: string;
    onSelect: () => void;
  }>;
}

interface Props {
  turns: ChatTurn[];
  sending: boolean;
  grounding: GroundingItem[];
  quickActionGroups: QuickActionGroup[];
  onSend: (message: string) => void;
  allowUngroundedSend?: boolean;
  onCapturePasteText?: (text: string) => boolean;
  headerContent?: ReactNode;
  headerActions?: ReactNode;
  label?: string;
  placeholder?: string;
  emptyGroundingHint?: string;
}

export function ChatPanel({
  turns,
  sending,
  grounding,
  quickActionGroups,
  onSend,
  allowUngroundedSend = false,
  onCapturePasteText,
  headerContent,
  headerActions,
  label = 'Grounded Chat',
  placeholder = 'Ask about the project…',
  emptyGroundingHint = 'Include at least one item first.',
}: Props) {
  const [input, setInput] = useState('');
  const [actionsOpen, setActionsOpen] = useState(false);
  const [inputNotice, setInputNotice] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [turns, sending]);

  function handleSend() {
    const text = input.trim();
    if (!text || sending) return;
    setInput('');
    onSend(text);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${e.target.scrollHeight}px`;
  }

  function handlePaste(e: React.ClipboardEvent<HTMLTextAreaElement>) {
    if (!onCapturePasteText) return;
    const text = e.clipboardData.getData('text/plain');
    if (!text) return;
    if (onCapturePasteText(text)) {
      e.preventDefault();
      setInputNotice('Pasted content was added to Sources.');
      setActionsOpen(false);
    }
  }

  const disabled = sending || (!allowUngroundedSend && grounding.length === 0);

  function renderMarkdown(content: string) {
    return (
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {content}
      </ReactMarkdown>
    );
  }

  return (
    <div className="panel panel-chat">
      <div className="panelHeader">
        {headerContent ?? <h2>{label}</h2>}
        {headerActions}
      </div>

      {grounding.length === 0 && (
        <p className="groundingHint">{emptyGroundingHint}</p>
      )}

      <div className="chatMessages">
        {turns.length === 0 && (
          grounding.length === 0 ? (
            null
          ) : (
            <div className="chatPreviewWrap">
              <p className="emptyHint">{placeholder}</p>
              <div className="chatBubble assistant chatPreview">
                <div className="previewLabel">Example answer</div>
                <div className="bubbleContent markdownBody">
                  {renderMarkdown(demoAnswer)}
                </div>
              </div>
            </div>
          )
        )}
        {turns.map((turn) => (
          <div key={turn.id} className={`chatBubble ${turn.role}`}>
            {turn.role === 'assistant' ? (
              <div className="bubbleContent markdownBody">
                {renderMarkdown(turn.content)}
              </div>
            ) : (
              <div className="bubbleContent userText">{turn.content}</div>
            )}
            {turn.role === 'assistant' && turn.basisItemIds.length > 0 && (
              <div className="bubbleBasis" title={`Grounded in: ${turn.basisItemIds.join(', ')}`}>
                Grounded in: {turn.basisItemIds.join(', ')}
              </div>
            )}
          </div>
        ))}
        {sending && (
          <div className="chatBubble assistant chatThinking">…</div>
        )}
        <div ref={endRef} />
      </div>

      <div className="chatComposer">
        <div className="chatInputRow">
          <div className="chatInputActionsWrap">
            <button
              className="chatActionButton"
              onClick={() => setActionsOpen((open) => !open)}
              disabled={sending}
              title="Quick actions"
            >
              +
            </button>
            {actionsOpen && (
              <div className="chatActionsMenu">
                {quickActionGroups.map((group) => (
                  <div key={group.label} className="chatActionsGroup">
                    <span className="chatActionsLabel">{group.label}</span>
                    {group.actions.map((action) => (
                      <button
                        key={action.label}
                        className="chatActionsItem"
                        onClick={() => {
                          action.onSelect();
                          setActionsOpen(false);
                        }}
                      >
                        {action.label}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>
          <textarea
            className="chatInput"
            rows={1}
            placeholder={grounding.length > 0 ? placeholder : emptyGroundingHint}
            value={input}
            disabled={disabled}
            onChange={handleInputChange}
            onPaste={handlePaste}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <button className="chatSend" onClick={handleSend} disabled={disabled} title="Send">
            ↑
          </button>
        </div>
        {inputNotice && <p className="groundingHint chatInputNotice">{inputNotice}</p>}
      </div>
    </div>
  );
}
