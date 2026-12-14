import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { CHAT_QUICK_PROMPTS, sendPublicChatMessage } from '../../services/publicChatService';

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    'Welcome to Fairmacs Learning Academy. Ask me about our logistics services, courses, or how to get started.',
  actions: [],
};

const ROUTE_LABELS = {
  '/services/air-freight': 'Air Freight',
  '/services/sea-freight': 'Sea Freight',
  '/services/project-cargo': 'Project Cargo',
  '/services/customs-clearance': 'Custom Clearance',
  '/services/domestic-transportation': 'Domestic Transportation',
  '/services/warehousing-and-distribution': 'Warehousing & Distribution',
  '/services/coastal-cargo': 'Coastal Cargo',
  '/services/vessel-chartering': 'Vessel Chartering',
  '/courses': 'Browse Courses',
  '/login': 'Sign In',
  '/dashboard': 'Dashboard',
};

function renderRouteLink(path, label, key, onNavigate) {
  return (
    <button
      key={key}
      type="button"
      onClick={() => onNavigate?.(path)}
      className="inline font-semibold text-[#0B5CAB] underline underline-offset-2 decoration-[#0B5CAB]/45 hover:text-[#08498A] hover:decoration-[#08498A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] rounded-sm cursor-pointer"
    >
      {label || ROUTE_LABELS[path] || path}
    </button>
  );
}

function renderInlineMarkdown(line, keyPrefix, onNavigate) {
  const tokens = [];
  const pattern =
    /(\[[^\]]+\]\((?:\/[a-z0-9/-]+|https?:\/\/[^\s)]+)\)|\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`|https?:\/\/[^\s),]+|(?:\/services\/[a-z-]+|\/courses|\/login|\/dashboard))/gi;
  let lastIndex = 0;
  let match;
  let partIdx = 0;

  while ((match = pattern.exec(line)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(line.slice(lastIndex, match.index));
    }
    const token = match[0];

    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        const [, linkLabel, href] = linkMatch;
        if (href.startsWith('/')) {
          tokens.push(renderRouteLink(href, linkLabel, `${keyPrefix}-rl-${partIdx++}`, onNavigate));
        } else {
          tokens.push(
            <a
              key={`${keyPrefix}-el-${partIdx++}`}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#0B5CAB] underline underline-offset-2 decoration-[#0B5CAB]/45 hover:text-[#08498A]"
            >
              {linkLabel}
            </a>
          );
        }
      } else {
        tokens.push(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={`${keyPrefix}-b-${partIdx++}`} className="font-semibold text-[#1F2328]">
          {renderInlineMarkdown(token.slice(2, -2), `${keyPrefix}-bi-${partIdx}`, onNavigate)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      tokens.push(
        <em key={`${keyPrefix}-i-${partIdx++}`} className="italic">
          {token.slice(1, -1)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      const inner = token.slice(1, -1).trim();
      if (ROUTE_LABELS[inner] || /^\/services\/[a-z-]+$/.test(inner)) {
        tokens.push(renderRouteLink(inner, ROUTE_LABELS[inner], `${keyPrefix}-cl-${partIdx++}`, onNavigate));
      } else {
        tokens.push(
          <code
            key={`${keyPrefix}-c-${partIdx++}`}
            className="px-1 py-0.5 rounded bg-[#0B5CAB]/8 text-[#0B5CAB] text-[0.85em] font-mono"
          >
            {inner}
          </code>
        );
      }
    } else if (token.startsWith('http://') || token.startsWith('https://')) {
      tokens.push(
        <a
          key={`${keyPrefix}-url-${partIdx++}`}
          href={token}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#0B5CAB] underline underline-offset-2 decoration-[#0B5CAB]/45 hover:text-[#08498A]"
        >
          {token.replace(/^https?:\/\//, '')}
        </a>
      );
    } else if (token.startsWith('/')) {
      tokens.push(renderRouteLink(token, ROUTE_LABELS[token], `${keyPrefix}-r-${partIdx++}`, onNavigate));
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < line.length) {
    tokens.push(line.slice(lastIndex));
  }

  return tokens.length > 0 ? tokens : line;
}

function FormattedAssistantMessage({ content, onNavigate }) {
  const lines = String(content || '').split(/\r?\n/);

  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={`sp-${idx}`} className="h-1" aria-hidden="true" />;
        }

        const bulletMatch = line.match(/^(?:[-*•])\s+(.*)$/);
        if (bulletMatch) {
          return (
            <div key={`li-${idx}`} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B5CAB]" aria-hidden="true" />
              <span className="flex-1">{renderInlineMarkdown(bulletMatch[1], `li-${idx}`, onNavigate)}</span>
            </div>
          );
        }

        const headingMatch = line.match(/^#{1,3}\s+(.*)$/);
        if (headingMatch) {
          return (
            <p key={`h-${idx}`} className="font-semibold text-[#1F2328]">
              {renderInlineMarkdown(headingMatch[1], `h-${idx}`, onNavigate)}
            </p>
          );
        }

        return (
          <p key={`p-${idx}`}>
            {renderInlineMarkdown(line, `p-${idx}`, onNavigate)}
          </p>
        );
      })}
    </div>
  );
}

const GREETING_DISMISSED_KEY = 'fla_chatbot_greeting_dismissed';

export default function LandingChatbot({ onNavigate }) {
  const { isAuthenticated } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  const [isOpen, setIsOpen] = useState(false);
  const [showGreeting, setShowGreeting] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);

  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const messagesContainerRef = useRef(null);

  useEffect(() => {
    if (isOpen) return undefined;
    try {
      if (sessionStorage.getItem(GREETING_DISMISSED_KEY) === '1') {
        return undefined;
      }
    } catch {
      // Ignore storage access restrictions
    }
    const timer = setTimeout(() => {
      setShowGreeting(true);
    }, prefersReducedMotion ? 100 : 900);
    return () => clearTimeout(timer);
  }, [isOpen, prefersReducedMotion]);

  const dismissGreeting = () => {
    setShowGreeting(false);
    try {
      sessionStorage.setItem(GREETING_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage access restrictions
    }
  };

  const openChat = () => {
    dismissGreeting();
    setIsOpen(true);
  };

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }, [messages, isSending, isOpen, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    setTimeout(() => launcherRef.current?.focus(), 0);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setInputValue('');
    inputRef.current?.focus();
  };

  const handleActionClick = (to) => {
    if (!to) return;
    setIsOpen(false);
    if (typeof onNavigate === 'function') {
      onNavigate(to);
    }
  };

  const submitQuery = async (rawText) => {
    const trimmed = (rawText || '').trim();
    if (!trimmed || isSending) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      actions: [],
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInputValue('');
    setIsSending(true);

    try {
      const result = await sendPublicChatMessage(trimmed, nextHistory, isAuthenticated);
      const assistantMsg = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: result.text,
        actions: result.actions || [],
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } finally {
      setIsSending(false);
      requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    }
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    submitQuery(inputValue);
  };

  const showStarterPrompts = messages.length === 1 && !isSending;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="fla-chatbot-dialog"
            role="dialog"
            aria-label="Fairmacs Learning Academy Assistant"
            aria-modal="false"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.97 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-4 right-3 left-3 sm:left-auto sm:bottom-6 sm:right-6 sm:w-[390px] flex flex-col overflow-hidden rounded-[24px]"
            style={{
              maxHeight: 'min(560px, calc(100svh - 32px))',
              background:
                'linear-gradient(155deg, rgba(255, 255, 255, 0.92) 0%, rgba(251, 248, 243, 0.94) 55%, rgba(235, 245, 255, 0.92) 100%)',
              backdropFilter: 'blur(22px) saturate(160%)',
              WebkitBackdropFilter: 'blur(22px) saturate(160%)',
              border: '1px solid rgba(255, 255, 255, 0.92)',
              boxShadow:
                '0 4px 12px rgba(31, 35, 40, 0.06), 0 18px 42px rgba(31, 35, 40, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
              color: '#1F2328',
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between gap-2 px-4 py-3.5 border-b"
              style={{
                borderColor: 'rgba(31, 35, 40, 0.08)',
                background: 'rgba(255, 255, 255, 0.65)',
              }}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold leading-tight text-[#1F2328] truncate">
                    Fairmacs Assistant
                  </h2>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="Reset conversation"
                  title="Reset conversation"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#4A5058] hover:bg-[#0B5CAB]/10 hover:text-[#0B5CAB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close assistant"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#4A5058] hover:bg-[#0B5CAB]/10 hover:text-[#0B5CAB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
              aria-live="polite"
              aria-relevant="additions"
            >
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-[1.55] break-words ${
                        isUser
                          ? 'bg-[#0B5CAB] text-white rounded-br-md shadow-sm whitespace-pre-line'
                          : 'bg-white/80 text-[#1F2328] rounded-bl-md border border-white/90 shadow-[0_2px_10px_rgba(31,35,40,0.05)]'
                      }`}
                    >
                      {isUser ? (
                        msg.content
                      ) : (
                        <FormattedAssistantMessage content={msg.content} onNavigate={handleActionClick} />
                      )}
                    </div>

                    {!isUser && Array.isArray(msg.actions) && msg.actions.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1.5 max-w-[92%]">
                        {msg.actions.map((action) => (
                          <button
                            key={`${msg.id}-${action.to}`}
                            type="button"
                            onClick={() => handleActionClick(action.to)}
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold text-[#0B5CAB] bg-white/85 border border-[#0B5CAB]/20 hover:bg-[#0B5CAB] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                          >
                            <span>{action.label}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {showStarterPrompts && (
                <div className="pt-1">
                  <p className="text-xs font-medium text-[#575E68] mb-2">
                    Suggested questions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CHAT_QUICK_PROMPTS.map((prompt) => (
                      <button
                        key={prompt.label}
                        type="button"
                        onClick={() => submitQuery(prompt.query)}
                        className="min-h-[40px] px-3 py-1.5 rounded-full text-xs font-medium text-[#1F2328] bg-white/80 border border-[#0B5CAB]/18 hover:border-[#0B5CAB]/45 hover:bg-white transition-colors text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                      >
                        {prompt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {isSending && (
                <div className="flex items-start">
                  <div className="rounded-2xl rounded-bl-md bg-white/80 border border-white/90 px-4 py-2.5 text-xs font-medium text-[#4A5058]">
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 border-t flex items-center gap-2"
              style={{
                borderColor: 'rgba(31, 35, 40, 0.08)',
                background: 'rgba(255, 255, 255, 0.72)',
              }}
            >
              <label htmlFor="fla-chatbot-input" className="sr-only">
                Ask a question about Fairmacs
              </label>
              <input
                ref={inputRef}
                id="fla-chatbot-input"
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about services, courses..."
                maxLength={500}
                className="flex-1 min-w-0 min-h-[44px] px-3.5 py-2 rounded-full bg-white/90 border border-[#1F2328]/12 text-[16px] sm:text-sm text-[#1F2328] placeholder:text-[#575E68] focus:outline-none focus:ring-2 focus:ring-[#0B5CAB]"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isSending}
                aria-label="Send message"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0B5CAB] text-white hover:bg-[#08498A] disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Greeting Pop-up Bubble & Launcher Button */}
      {!isOpen && (
        <div className="flex flex-col items-end gap-2.5">
          <AnimatePresence>
            {showGreeting && (
              <motion.div
                key="fla-chatbot-greeting"
                initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
                animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
                transition={{ duration: prefersReducedMotion ? 0.1 : 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-[calc(100vw-24px)] sm:max-w-[305px] rounded-2xl p-3 pr-9"
                style={{
                  background:
                    'linear-gradient(145deg, rgba(255, 255, 255, 0.94) 0%, rgba(251, 248, 243, 0.95) 60%, rgba(235, 245, 255, 0.94) 100%)',
                  backdropFilter: 'blur(20px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(160%)',
                  border: '1px solid rgba(255, 255, 255, 0.92)',
                  boxShadow:
                    '0 4px 12px rgba(31, 35, 40, 0.06), 0 14px 32px rgba(31, 35, 40, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.95)',
                  color: '#1F2328',
                }}
              >
                <button
                  type="button"
                  onClick={openChat}
                  className="flex items-start gap-2.5 text-left w-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-[#1F2328]">
                      Hi! Welcome to Fairmacs Learning Academy.
                    </span>
                    <span className="mt-0.5 block text-xs text-[#4A5058]">
                      Ask me about our services or courses.
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={dismissGreeting}
                  aria-label="Dismiss welcome message"
                  className="absolute top-1.5 right-1.5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#575E68] hover:bg-[#0B5CAB]/10 hover:text-[#0B5CAB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            ref={launcherRef}
            type="button"
            onClick={openChat}
            aria-label="Open Fairmacs AI Assistant"
            aria-expanded={isOpen}
            className="inline-flex items-center gap-2.5 min-h-[48px] px-4 py-2.5 rounded-full text-sm font-semibold text-white bg-[#0B5CAB] hover:bg-[#08498A] transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5CAB] focus-visible:ring-offset-2"
            style={{
              boxShadow:
                '0 8px 24px rgba(11, 92, 171, 0.28), 0 2px 6px rgba(31, 35, 40, 0.12)',
            }}
          >
            <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Ask Fairmacs AI</span>
          </button>
        </div>
      )}
    </div>
  );
}
