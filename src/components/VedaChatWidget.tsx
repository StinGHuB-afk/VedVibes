import React, { useState, useRef, useEffect } from 'react';
import { useVedaChat } from '../hooks/useVedaChat';
import { STARTER_PROMPTS } from '../data/vedaKnowledge';
import type { StarterPrompt } from '../data/vedaKnowledge';

interface NavAction {
  label: string;
  type: 'page' | 'external';
  target: string;
}

const QUICK_ACTIONS: NavAction[] = [
  { label: 'Services', type: 'page', target: 'services' },
  { label: 'Our Work', type: 'page', target: 'work' },
  { label: 'Contact', type: 'page', target: 'contact' },
  { label: 'WhatsApp', type: 'external', target: 'https://wa.me/918882526355' }
];

function navigateTo(page: string) {
  window.dispatchEvent(new CustomEvent('vedvibes:navigate', { detail: { page } }));

  const win = window as unknown as { goTo?: (p: string) => void };
  if (typeof win.goTo === 'function') {
    win.goTo(page);
  }
}

export const VedaChatWidget: React.FC = () => {
  const {
    messages,
    isOpen,
    isLoading,
    error,
    sendMessage,
    clearChat,
    toggleChat,
    closeChat
  } = useVedaChat();

  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      inputRef.current?.focus();
    }
  }, [messages, isOpen, isLoading]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeChat();
      }
    };

    const handleToggleVeda = () => {
      toggleChat();
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('vedvibes:toggle-veda', handleToggleVeda);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('vedvibes:toggle-veda', handleToggleVeda);
    };
  }, [isOpen, closeChat, toggleChat]);

  useEffect(() => {
    window.dispatchEvent(new CustomEvent('vedvibes:veda-open-change', { detail: { isOpen } }));
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = input.trim();
    if (!query || isLoading) return;
    setInput('');
    void sendMessage(query);
  };

  const handleChipClick = (query: string) => {
    if (isLoading) return;
    void sendMessage(query);
  };

  const handleNavClick = (action: NavAction) => {
    if (action.type === 'page') {
      navigateTo(action.target);
      if (window.innerWidth < 640) {
        closeChat();
      }
    } else {
      window.open(action.target, '_blank', 'noopener,noreferrer');
    }
  };

  const renderContent = (content: string) => {
    const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*.*?\*\*|https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\+91[\s-]?[0-9]{5}[\s-]?[0-9]{5})/g;
    const parts = content.split(tokenRegex);

    return parts.map((part, index) => {
      if (!part) return null;

      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={index} style={{ color: '#590907', fontWeight: 600 }}>
            {part.slice(2, -2)}
          </strong>
        );
      }

      if (part.startsWith('[') && part.includes('](') && part.endsWith(')')) {
        const splitIdx = part.indexOf('](');
        const label = part.slice(1, splitIdx);
        const url = part.slice(splitIdx + 2, -1);
        const isExternal = url.startsWith('http') || url.startsWith('mailto:') || url.startsWith('tel:');
        return (
          <a
            key={index}
            href={url}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            style={{ color: '#590907', textDecoration: 'underline', fontWeight: 600, wordBreak: 'break-all' }}
          >
            {label}
          </a>
        );
      }

      if (part.startsWith('http://') || part.startsWith('https://')) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#590907', textDecoration: 'underline', fontWeight: 600, wordBreak: 'break-all' }}
          >
            {part}
          </a>
        );
      }

      if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
        return (
          <a
            key={index}
            href={`mailto:${part}`}
            style={{ color: '#590907', textDecoration: 'underline', fontWeight: 600, wordBreak: 'break-all' }}
          >
            {part}
          </a>
        );
      }

      if (/^\+91[\s-]?[0-9]{5}[\s-]?[0-9]{5}$/.test(part)) {
        const cleanDigits = part.replace(/\D/g, '');
        return (
          <a
            key={index}
            href={`https://wa.me/${cleanDigits}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#590907', textDecoration: 'underline', fontWeight: 600 }}
          >
            {part}
          </a>
        );
      }

      return part;
    });
  };

  const showStarterChips = messages.length <= 1;

  return (
    <>
      <style>{`
        @keyframes vedaPanelEntrance {
          from {
            opacity: 0;
            transform: translateY(10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        @keyframes vedaMessageFade {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .veda-messages-container::-webkit-scrollbar {
          width: 5px;
        }
        .veda-messages-container::-webkit-scrollbar-track {
          background: transparent;
        }
        .veda-messages-container::-webkit-scrollbar-thumb {
          background: rgba(28, 25, 23, 0.25);
          border-radius: 2px;
        }
        .veda-messages-container {
          scrollbar-width: thin;
          scrollbar-color: rgba(28, 25, 23, 0.25) transparent;
        }
        .veda-launcher-btn:hover {
          background: #430605 !important;
          transform: scale(1.04);
        }
        .veda-action-pill:hover {
          background: rgba(89, 9, 7, 0.08) !important;
          border-color: #590907 !important;
          color: #590907 !important;
        }
        .veda-starter-chip:hover {
          background: rgba(89, 9, 7, 0.06) !important;
          border-color: #590907 !important;
          color: #590907 !important;
        }
        .veda-quick-nav-btn:hover {
          background: #E8D2B5 !important;
          border-color: #590907 !important;
          color: #590907 !important;
        }
        @media (max-width: 640px) {
          .veda-launcher-dock {
            bottom: 74px !important;
            right: 16px !important;
          }
          .veda-launcher-btn {
            width: 44px !important;
            height: 44px !important;
          }
          .veda-chat-panel {
            bottom: 126px !important;
            right: 16px !important;
            left: 16px !important;
            width: auto !important;
            max-width: none !important;
            height: calc(100vh - 146px) !important;
            max-height: 520px !important;
          }
        }
      `}</style>

      {/* Launcher Button: stacked cleanly above .wa-f */}
      <div
        className="veda-launcher-dock"
        style={{
          position: 'fixed',
          bottom: '88px',
          right: '28px',
          zIndex: 850,
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <button
          type="button"
          onClick={toggleChat}
          className="veda-launcher-btn"
          aria-label={isOpen ? 'Close Veda AI chat' : 'Open Veda AI chat'}
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '2px',
            background: isOpen ? '#1C1917' : '#590907',
            border: '1px solid rgba(28, 25, 23, 0.25)',
            boxShadow: '0 4px 16px rgba(28, 25, 23, 0.14)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'background-color 0.15s ease, transform 0.15s ease'
          }}
        >
          {isOpen ? (
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E8D2B5"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#E8D2B5"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          )}
        </button>
      </div>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Veda AI Chat"
          className="veda-chat-panel"
          style={{
            position: 'fixed',
            bottom: '148px',
            right: '28px',
            width: '380px',
            maxWidth: 'calc(100vw - 32px)',
            height: '520px',
            maxHeight: 'calc(100vh - 170px)',
            background: '#EFE0CA',
            border: '1px solid #1C1917',
            borderRadius: '2px',
            boxShadow: '0 16px 40px rgba(28, 25, 23, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            zIndex: 860,
            animation: 'vedaPanelEntrance 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards'
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '14px 18px',
              background: '#A5A79B',
              borderBottom: '1px solid rgba(28, 25, 23, 0.22)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  style={{
                    fontFamily: 'var(--font-display, Georgia, serif)',
                    fontSize: '20px',
                    fontWeight: 400,
                    color: '#1C1917',
                    lineHeight: 1
                  }}
                >
                  Veda
                </span>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: '#1C1917'
                  }}
                  title="Online"
                />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: '#44403C',
                  marginTop: '2px'
                }}
              >
                VEDVIBES AI
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <button
                type="button"
                onClick={clearChat}
                aria-label="Clear chat conversation"
                title="Clear conversation"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#1C1917',
                  cursor: 'pointer',
                  padding: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.15s'
                }}
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={closeChat}
                aria-label="Close chat"
                title="Close chat"
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#1C1917',
                  cursor: 'pointer',
                  padding: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  transition: 'color 0.15s'
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            className="veda-messages-container"
            style={{
              flex: 1,
              padding: '16px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              background: '#EFE0CA'
            }}
          >
            {messages.map((m) => {
              const isUser = m.role === 'user';
              return (
                <div
                  key={m.id}
                  style={{
                    alignSelf: isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '85%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: isUser ? 'flex-end' : 'flex-start',
                    animation: 'vedaMessageFade 0.2s ease-out forwards'
                  }}
                >
                  <div
                    style={{
                      background: isUser ? '#1C1917' : 'rgba(165, 167, 155, 0.35)',
                      color: isUser ? '#E8D2B5' : '#1C1917',
                      border: isUser ? '1px solid #1C1917' : '1px solid rgba(28, 25, 23, 0.18)',
                      borderRadius: '2px',
                      padding: '10px 14px',
                      fontFamily: 'var(--font-body, sans-serif)',
                      fontSize: '13.5px',
                      lineHeight: '1.6',
                      whiteSpace: 'pre-wrap',
                      wordBreak: 'break-word'
                    }}
                  >
                    {renderContent(m.content)}
                  </div>

                  <span
                    style={{
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: '10px',
                      color: isUser ? '#A5A79B' : '#78716C',
                      marginTop: '4px',
                      letterSpacing: '0.04em'
                    }}
                  >
                    {m.timestamp}
                  </span>
                </div>
              );
            })}

            {showStarterChips && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  marginTop: '4px'
                }}
              >
                {STARTER_PROMPTS.map((prompt: StarterPrompt) => (
                  <button
                    key={prompt.id}
                    type="button"
                    className="veda-starter-chip"
                    onClick={() => handleChipClick(prompt.query)}
                    disabled={isLoading}
                    style={{
                      background: 'rgba(255, 255, 255, 0.65)',
                      border: '1px solid var(--border-hairline, rgba(28, 25, 23, 0.22))',
                      color: '#1C1917',
                      borderRadius: '2px',
                      padding: '8px 12px',
                      fontFamily: 'var(--font-mono, monospace)',
                      fontSize: '11px',
                      textAlign: 'left',
                      cursor: isLoading ? 'default' : 'pointer',
                      transition: 'border-color 0.15s ease, background-color 0.15s ease, color 0.15s ease'
                    }}
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>
            )}

            {isLoading && (
              <div
                style={{
                  alignSelf: 'flex-start',
                  background: 'rgba(165, 167, 155, 0.28)',
                  border: '1px solid rgba(28, 25, 23, 0.18)',
                  borderRadius: '2px',
                  padding: '8px 14px',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '11px',
                  letterSpacing: '0.06em',
                  color: '#44403C',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <span>Veda is typing...</span>
              </div>
            )}

            {error && (
              <div
                style={{
                  background: 'rgba(89, 9, 7, 0.08)',
                  border: '1px solid #590907',
                  color: '#590907',
                  padding: '8px 12px',
                  borderRadius: '2px',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '11px'
                }}
              >
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions Navigation Strip */}
          <div
            style={{
              padding: '6px 12px',
              background: '#A5A79B',
              borderTop: '1px solid rgba(28, 25, 23, 0.22)',
              display: 'flex',
              gap: '6px',
              overflowX: 'auto',
              scrollbarWidth: 'none'
            }}
          >
            {QUICK_ACTIONS.map((action, idx) => (
              <button
                key={idx}
                type="button"
                className="veda-quick-nav-btn"
                onClick={() => handleNavClick(action)}
                style={{
                  background: 'rgba(232, 210, 181, 0.6)',
                  border: '1px solid rgba(28, 25, 23, 0.22)',
                  color: '#1C1917',
                  borderRadius: '2px',
                  padding: '4px 8px',
                  fontFamily: 'var(--font-mono, monospace)',
                  fontSize: '10px',
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  transition: 'background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease'
                }}
              >
                {action.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            style={{
              padding: '12px 14px',
              background: '#E8D2B5',
              borderTop: '1px solid rgba(28, 25, 23, 0.22)',
              display: 'flex',
              gap: '8px'
            }}
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Veda about software, services, pricing..."
              style={{
                flex: 1,
                background: '#FAF6F0',
                border: '1px solid rgba(28, 25, 23, 0.22)',
                borderRadius: '2px',
                padding: '8px 12px',
                color: '#1C1917',
                fontFamily: 'var(--font-body, sans-serif)',
                fontSize: '13px',
                outline: 'none'
              }}
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              style={{
                background: input.trim() && !isLoading ? '#590907' : 'rgba(28, 25, 23, 0.22)',
                color: input.trim() && !isLoading ? '#E8D2B5' : '#44403C',
                border: 'none',
                borderRadius: '2px',
                padding: '0 14px',
                cursor: input.trim() && !isLoading ? 'pointer' : 'default',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.15s ease, color 0.15s ease'
              }}
            >
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </>
  );
};
