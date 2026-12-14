import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Send,
  X,
  RotateCcw,
  ArrowUpRight,
  ChevronRight,
  FileText,
  Download,
  ExternalLink,
} from 'lucide-react';
import { ChatAction, ChatAttachment, getChatbotReply } from '../utils/chatbotEngine';

interface VisionaryChatbotProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  sourceLabel?: string;
  attachments?: ChatAttachment[];
  actions?: ChatAction[];
  followUps?: string[];
}

const INITIAL_SUGGESTIONS = [
  'All course PDFs',
  'What services do you offer?',
  'Courses & fees?',
  'Who is the founder?',
  'New Dec 2026 Batch',
  'SkillBridge 50% OFF',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text:
    `Hello! Welcome to **Visionary Women™**.\n\n` +
    `Ask me anything from the website—our business services, AI & finance courses, SkillBridge discounts, Networking Wings, leadership team, or office details.`,
  sourceLabel: 'Visionary AI Guide',
  followUps: INITIAL_SUGGESTIONS,
};

function renderInlineFormatting(line: string): React.ReactNode[] {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-brand-navy">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={idx} className="italic text-brand-muted">
          {part.slice(1, -1)}
        </em>
      );
    }
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      return (
        <a
          key={idx}
          href={linkMatch[2]}
          className="underline decoration-brand-gold/60 underline-offset-2 font-medium text-brand-navy hover:text-brand-goldText transition-colors"
        >
          {linkMatch[1]}
        </a>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-[13px] leading-[1.55] text-brand-text">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('• ')) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-[7px] flex-shrink-0" />
              <span>{renderInlineFormatting(trimmed.slice(2))}</span>
            </div>
          );
        }
        return <p key={i}>{renderInlineFormatting(trimmed)}</p>;
      })}
    </div>
  );
}

export const VisionaryChatbot: React.FC<VisionaryChatbotProps> = ({ onOpenContact }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [messages, isOpen, isTyping]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleActionClick = (action: ChatAction) => {
    if (action.url) {
      window.open(action.url, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.contactMode) {
      onOpenContact(action.contactMode);
      setIsOpen(false);
      return;
    }
    if (action.targetSection) {
      const el = document.getElementById(action.targetSection);
      if (el) {
        const offset = el.getBoundingClientRect().top + window.pageYOffset - 76;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
      if (window.innerWidth < 640) {
        setIsOpen(false);
      }
    }
  };

  const sendMessage = async (queryText: string) => {
    const trimmed = queryText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const reply = await getChatbotReply(trimmed);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        sourceLabel: reply.sourceLabel,
        attachments: reply.attachments,
        actions: reply.actions,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setInput('');
    setIsTyping(false);
  };

  return (
    <>
      {/* Chat Window */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Visionary Women AI Assistant"
          className="fixed bottom-[132px] right-4 sm:bottom-[140px] sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[392px] h-[min(70vh,545px)] flex flex-col rounded-2xl bg-white border border-brand-border shadow-[0_20px_50px_-12px_rgba(15,31,61,0.42)] overflow-hidden animate-fadeIn"
        >
          {/* Top Gold Accent Bar (matches NewBatchChatPopup) */}
          <div className="h-[3px] w-full bg-gradient-to-r from-brand-gold/40 via-brand-gold to-amber-300 flex-shrink-0" />

          {/* Header */}
          <div className="bg-gradient-to-br from-[#0f1f3d] via-brand-navy to-[#1b3664] text-white px-4 py-3.5 flex items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-brand-gold/40 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-brand-gold" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold tracking-tight text-white truncate">
                    Visionary AI
                  </h3>
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-white/[0.08] border border-white/10 text-[9px] font-semibold uppercase tracking-wider text-emerald-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Live
                  </span>
                </div>
                <p className="text-[11px] text-white/70 truncate mt-0.5">
                  Ask anything about Visionary Women
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                title="New conversation"
                aria-label="Reset conversation"
                className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/20 text-white/75 hover:text-white flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="w-7 h-7 rounded-full bg-white/[0.08] hover:bg-white/20 text-white/75 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 bg-brand-bgAlt">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'user' ? (
                  <div className="max-w-[84%] rounded-2xl rounded-br-sm bg-brand-navy text-white px-3.5 py-2.5 text-[13px] leading-relaxed shadow-sm">
                    {msg.text}
                  </div>
                ) : (
                  <div className="max-w-[94%] rounded-2xl rounded-tl-sm bg-white border border-brand-border px-3.5 py-3 shadow-card space-y-2.5">
                    {msg.sourceLabel && (
                      <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-brand-goldText">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                        <span>{msg.sourceLabel}</span>
                      </div>
                    )}

                    <FormattedMessage text={msg.text} />

                    {msg.attachments && msg.attachments.length > 0 && (
                      <div className="space-y-2 pt-1">
                        {msg.attachments.map((att, idx) =>
                          att.type === 'pdf' ? (
                            <div
                              key={idx}
                              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-brand-bgAlt border border-brand-border hover:border-brand-gold/60 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <div className="w-8 h-8 rounded-lg bg-brand-navy/10 text-brand-navy flex items-center justify-center flex-shrink-0">
                                  <FileText className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                  <p className="text-xs font-semibold text-brand-navy truncate">
                                    {att.title}
                                  </p>
                                  {att.subtitle && (
                                    <p className="text-[10px] text-brand-muted truncate">
                                      {att.subtitle}
                                    </p>
                                  )}
                                </div>
                              </div>

                              <div className="flex items-center gap-1 flex-shrink-0">
                                <a
                                  href={att.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  title="Open PDF"
                                  aria-label={`Open ${att.title}`}
                                  className="px-2 py-1 rounded-lg bg-white border border-brand-border hover:border-brand-navy text-[10px] font-semibold text-brand-navy inline-flex items-center gap-1 transition-colors"
                                >
                                  <span>Open</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                                <a
                                  href={att.url}
                                  download={att.fileName || true}
                                  title="Download PDF"
                                  aria-label={`Download ${att.title}`}
                                  className="p-1.5 rounded-lg bg-brand-navy hover:bg-[#0f1f3d] text-white inline-flex items-center justify-center transition-colors"
                                >
                                  <Download className="w-3 h-3" />
                                </a>
                              </div>
                            </div>
                          ) : (
                            <div
                              key={idx}
                              className="rounded-xl bg-brand-bgAlt border border-brand-border p-2 space-y-1.5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="min-w-0">
                                  <p className="text-[11px] font-semibold text-brand-navy truncate">
                                    {att.title}
                                  </p>
                                  {att.subtitle && (
                                    <p className="text-[10px] text-brand-muted truncate">
                                      {att.subtitle}
                                    </p>
                                  )}
                                </div>
                                <a
                                  href={att.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[10px] font-semibold text-brand-navy hover:text-brand-goldText inline-flex items-center gap-0.5 flex-shrink-0"
                                >
                                  <span>View</span>
                                  <ExternalLink className="w-2.5 h-2.5" />
                                </a>
                              </div>
                              <img
                                src={att.url}
                                alt={att.title}
                                className="w-full max-h-40 object-contain rounded-lg bg-white border border-brand-border/60"
                                loading="lazy"
                              />
                            </div>
                          )
                        )}
                      </div>
                    )}

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.actions.map((action, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1.5 rounded-lg bg-brand-bgAlt hover:bg-brand-navy text-brand-navy hover:text-white border border-brand-border hover:border-brand-navy transition-colors"
                          >
                            <span>{action.label}</span>
                            {action.url ? (
                              <ArrowUpRight className="w-3 h-3" />
                            ) : (
                              <ChevronRight className="w-3 h-3" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}

                    {msg.followUps && msg.followUps.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2 border-t border-brand-border/70">
                        {msg.followUps.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => sendMessage(q)}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-brand-bgAlt/70 hover:bg-brand-gold/15 text-brand-text border border-brand-border hover:border-brand-gold/60 transition-colors text-left"
                          >
                            {q}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-tl-sm bg-white border border-brand-border px-3.5 py-2.5 shadow-card flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-navy/50 animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-navy/50 animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-navy/50 animate-bounce"
                    style={{ animationDelay: '300ms' }}
                  />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-brand-border flex items-center gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask in any language (EN, HI, GU, etc.)..."
              aria-label="Ask Visionary AI a question"
              className="flex-1 text-[13px] px-3.5 py-2 rounded-xl bg-brand-bgAlt border border-brand-border focus:outline-none focus:border-brand-navy/50 focus:bg-white text-brand-text placeholder:text-brand-muted transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-brand-navy hover:bg-[#0f1f3d] disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors flex-shrink-0 shadow-btn"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Sleek Floating Pill / Close Trigger — positioned directly above WhatsApp button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Visionary AI Assistant' : 'Ask Visionary AI'}
        aria-expanded={isOpen}
        className={`fixed bottom-[76px] right-4 sm:bottom-[84px] sm:right-6 z-40 group focus:outline-none transition-all duration-200 ${
          isOpen
            ? 'w-12 h-12 rounded-full bg-brand-navy hover:bg-[#0f1f3d] border border-white/15 shadow-card-elevated flex items-center justify-center'
            : 'h-11 px-4 rounded-full bg-gradient-to-r from-[#0f1f3d] via-brand-navy to-[#1b3664] hover:from-[#1b3664] hover:to-brand-navy border border-brand-gold/40 shadow-[0_10px_28px_-6px_rgba(23,45,85,0.45)] flex items-center gap-2 hover:scale-[1.03]'
        }`}
      >
        {isOpen ? (
          <X className="w-5 h-5 text-white" aria-hidden="true" />
        ) : (
          <>
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-gold opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-gold" />
            </span>
            <Sparkles className="w-4 h-4 text-brand-gold flex-shrink-0" aria-hidden="true" />
            <span className="text-xs font-semibold tracking-wide text-white whitespace-nowrap">
              Ask AI
            </span>
          </>
        )}
      </button>
    </>
  );
};
