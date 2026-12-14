import React, { useEffect, useRef, useState } from 'react';
import {
  Sparkles,
  Send,
  X,
  RotateCcw,
  ArrowUpRight,
  ChevronRight,
  Bot,
} from 'lucide-react';
import { ChatAction, getChatbotReply } from '../utils/chatbotEngine';

interface VisionaryChatbotProps {
  onOpenContact: (mode?: string, serviceTitle?: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  sourceLabel?: string;
  actions?: ChatAction[];
  followUps?: string[];
}

const INITIAL_SUGGESTIONS = [
  'What services do you offer?',
  'Courses & fees?',
  'Who is the founder?',
  'New Dec 2026 Batch',
  'SkillBridge 50% OFF',
  'Contact & offices',
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  sender: 'bot',
  text:
    `Hi! I'm **Visionary AI** 👋\n\n` +
    `Ask me anything about **Visionary Women**—our services, practical AI & finance courses, SkillBridge discounts, Networking Wings, leadership team, or contact details.`,
  sourceLabel: 'Website Assistant',
  followUps: INITIAL_SUGGESTIONS,
};

function renderInlineFormatting(line: string): React.ReactNode[] {
  // Handle **bold**, *italic*, and [label](tel:...)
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
        <em key={idx} className="italic">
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
          className="underline font-medium text-brand-navy hover:text-brand-goldText"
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
    <div className="space-y-1.5 text-[13px] leading-relaxed text-brand-text">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('• ')) {
          return (
            <div key={i} className="flex items-start gap-1.5 pl-1">
              <span className="text-brand-gold font-bold mt-[1px]">•</span>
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
  const [showTooltip, setShowTooltip] = useState(false);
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

  const sendMessage = (queryText: string) => {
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

    window.setTimeout(() => {
      const reply = getChatbotReply(trimmed);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        sourceLabel: reply.sourceLabel,
        actions: reply.actions,
        followUps: reply.followUps,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 260);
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
          className="fixed bottom-[136px] right-4 sm:bottom-[144px] sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[390px] h-[min(70vh,540px)] flex flex-col rounded-2xl bg-white border border-brand-border shadow-[0_20px_50px_-12px_rgba(23,45,85,0.35)] overflow-hidden animate-fadeIn"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0f1f3d] via-brand-navy to-[#1b3664] text-white px-4 py-3 flex items-center justify-between gap-2 border-b border-brand-gold/30 flex-shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-brand-gold/20 border border-brand-gold/60 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-4 h-4 text-brand-gold" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-bold tracking-tight truncate">
                    Visionary AI
                  </h3>
                  <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400" title="Online" />
                </div>
                <p className="text-[11px] text-white/70 truncate">
                  Instant answers from Visionary Women
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-brand-bgAlt/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                {msg.sender === 'user' ? (
                  <div className="max-w-[85%] rounded-2xl rounded-br-sm bg-brand-navy text-white px-3.5 py-2 text-[13px] leading-relaxed shadow-sm">
                    {msg.text}
                  </div>
                ) : (
                  <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-white border border-brand-border px-3.5 py-2.5 shadow-card space-y-2.5">
                    {msg.sourceLabel && (
                      <div className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-brand-goldText bg-brand-gold/10 px-2 py-0.5 rounded-full">
                        <Bot className="w-3 h-3" />
                        <span>{msg.sourceLabel}</span>
                      </div>
                    )}

                    <FormattedMessage text={msg.text} />

                    {msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {msg.actions.map((action, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-brand-navy text-white hover:bg-brand-navy/90 transition-colors"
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
                      <div className="flex flex-wrap gap-1.5 pt-1 border-t border-brand-border/60">
                        {msg.followUps.map((q, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => sendMessage(q)}
                            className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-brand-bgAlt hover:bg-brand-gold/15 text-brand-navy border border-brand-border hover:border-brand-gold/50 transition-colors text-left"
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
                <div className="rounded-2xl rounded-bl-sm bg-white border border-brand-border px-3.5 py-2.5 shadow-card flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-navy/60 animate-bounce" />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-navy/60 animate-bounce"
                    style={{ animationDelay: '150ms' }}
                  />
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-brand-navy/60 animate-bounce"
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
            className="p-2.5 bg-white border-t border-brand-border flex items-center gap-2 flex-shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, courses, team..."
              aria-label="Ask Visionary AI a question"
              className="flex-1 text-[13px] px-3 py-2 rounded-xl bg-brand-bgAlt border border-brand-border focus:outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy/20 text-brand-text placeholder:text-brand-muted"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
              className="w-9 h-9 rounded-xl bg-brand-navy hover:bg-[#0f1f3d] disabled:opacity-40 disabled:cursor-not-allowed text-white flex items-center justify-center transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating AI Chatbot Trigger Button — positioned directly above WhatsApp button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label={isOpen ? 'Close Visionary AI Chatbot' : 'Open Visionary AI Chatbot'}
        aria-expanded={isOpen}
        className="fixed bottom-[76px] right-4 sm:bottom-[84px] sm:right-6 z-40 group min-w-[48px] min-h-[48px] focus:outline-none"
      >
        {showTooltip && !isOpen && (
          <div className="hidden sm:block absolute bottom-full right-0 mb-2 whitespace-nowrap bg-brand-navy text-white text-xs font-medium px-3 py-1.5 rounded-lg shadow-lg animate-fadeIn">
            Ask Visionary AI
            <div className="absolute top-full right-4 w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[5px] border-t-brand-navy" />
          </div>
        )}

        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-brand-navy via-[#1b3664] to-[#0f1f3d] hover:from-[#1b3664] hover:to-brand-navy border-2 border-brand-gold/80 shadow-card-elevated flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
          {isOpen ? (
            <X className="w-5 h-5 text-white" aria-hidden="true" />
          ) : (
            <Sparkles className="w-5 h-5 text-brand-gold" aria-hidden="true" />
          )}

          {!isOpen && (
            <span className="absolute -top-1 -right-1 px-1.5 py-[1px] rounded-full bg-brand-gold text-brand-navy text-[9px] font-extrabold tracking-tight shadow-sm">
              AI
            </span>
          )}
        </div>
      </button>
    </>
  );
};
