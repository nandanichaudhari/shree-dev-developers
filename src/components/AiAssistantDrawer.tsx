import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, ArrowRight, ShieldCheck, Calendar, Phone, RefreshCw, Copy, Check, FileText, Landmark, TrendingUp, Navigation } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

interface QuestionCategory {
  id: string;
  label: string;
  icon: React.ReactNode;
  questions: string[];
}

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBookingModal: (projectName?: string) => void;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  onOpenBookingModal,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: "Namaste! I am your Shree Dev AI Project Assistant. How can I assist you today with your plot investment, legal documentation (DTCP/RERA), or scheduling a VIP site visit?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const categories: QuestionCategory[] = [
    {
      id: 'all',
      label: 'All Topics',
      icon: <Sparkles className="w-3.5 h-3.5 text-[#C8A96A]" />,
      questions: [
        "How to verify DTCP & RERA approvals?",
        "What bank loan percentage is supported?",
        "Schedule a free VIP site visit with pickup",
        "What is the expected ROI in Airport Corridor?",
      ],
    },
    {
      id: 'legal',
      label: 'Legal & Titles',
      icon: <ShieldCheck className="w-3.5 h-3.5 text-[#C8A96A]" />,
      questions: [
        "How to verify DTCP & RERA approvals?",
        "Are parent documents & EC guaranteed clear?",
        "How does Patta transfer work after registration?",
        "What is the difference between DTCP and Panchayat layout?",
      ],
    },
    {
      id: 'financial',
      label: 'Financials & Loans',
      icon: <Landmark className="w-3.5 h-3.5 text-[#C8A96A]" />,
      questions: [
        "What bank loan options & interest rates apply?",
        "What are the registration charges & stamp duty?",
        "What is the booking token amount & payment timeline?",
        "Are there any hidden maintenance fees?",
      ],
    },
    {
      id: 'process',
      label: 'Process & Visits',
      icon: <Calendar className="w-3.5 h-3.5 text-[#C8A96A]" />,
      questions: [
        "Schedule a free VIP site visit with pickup",
        "What documents are required for booking?",
        "Can I reserve a specific plot number today?",
        "What are the site visit timings on weekends?",
      ],
    },
    {
      id: 'roi',
      label: 'ROI & Growth',
      icon: <TrendingUp className="w-3.5 h-3.5 text-[#C8A96A]" />,
      questions: [
        "What is the expected ROI in Airport Corridor?",
        "What upcoming infrastructure projects exist near the site?",
        "Why is plot land safer than flat investments?",
        "What is the resale potential in 3 to 5 years?",
      ],
    },
  ];

  const currentCategory = categories.find((c) => c.id === activeCategoryId) || categories[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputMessage;
    if (!query.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: query.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage('');
    setIsLoading(true);

    try {
      // Build conversation history for context
      const history = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({
          role: m.sender === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.text }],
        }));

      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query.trim(),
          history,
        }),
      });

      const data = await res.json();
      const replyText = data.reply || "I am unable to connect right now. Please call our Sales Desk at +91 98765 43210.";

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      const errorMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: "Apologies, I encountered a temporary connection issue. You can speak directly with our senior plot advisors at +91 98765 43210 or schedule a VIP site visit.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-in fade-in duration-300"
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FCFBF8] shadow-2xl flex flex-col border-l border-[#C8A96A]/30 relative z-10 animate-in slide-in-from-right duration-300">
          
          {/* Header */}
          <div className="bg-[#143528] text-[#F8F5EF] p-5 border-b border-[#C8A96A]/30 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1E4D3A] border border-[#C8A96A]/50 flex items-center justify-center text-[#C8A96A] shadow-inner">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#E5D2A8]">Shree Dev AI Assistant</h3>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-[#25D366]/20 text-[#25D366] border border-[#25D366]/40">
                    Live AI
                  </span>
                </div>
                <p className="text-[11px] text-[#F8F5EF]/70">Land Investment & Legal Documentation Guide</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-[#F8F5EF]/80 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Categorized Quick Question Navigator Header Bar */}
          <div className="bg-[#F4EFE6] p-3 border-b border-[#C8A96A]/20 shrink-0 space-y-2">
            
            {/* Category Navigation Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
              {categories.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategoryId(cat.id)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 ${
                      isActive
                        ? 'bg-[#1E4D3A] text-[#F8F5EF] shadow-sm border border-[#C8A96A]/50'
                        : 'bg-white/80 text-[#1E4D3A] hover:bg-white border border-[#C8A96A]/20'
                    }`}
                  >
                    {cat.icon}
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Questions for Selected Category */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none text-xs">
              {currentCategory.questions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  disabled={isLoading}
                  className="whitespace-nowrap px-3 py-1.5 rounded-full bg-white text-[#1E4D3A] border border-[#C8A96A]/30 text-[11px] font-medium hover:bg-[#1E4D3A] hover:text-[#F8F5EF] hover:border-[#1E4D3A] transition-all shrink-0 cursor-pointer disabled:opacity-50 shadow-2xs"
                >
                  {q}
                </button>
              ))}
            </div>

          </div>

          {/* Chat Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FCFBF8]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="w-8 h-8 rounded-full bg-[#143528] text-[#C8A96A] flex items-center justify-center shrink-0 border border-[#C8A96A]/40 mt-1 shadow-sm">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div className={`max-w-[85%] rounded-2xl p-4 shadow-sm text-xs leading-relaxed relative group ${
                  msg.sender === 'user'
                    ? 'bg-[#1E4D3A] text-[#F8F5EF] rounded-tr-none border border-[#C8A96A]/30'
                    : 'bg-white text-[#202020] rounded-tl-none border border-black/10'
                }`}>
                  
                  {/* Message text with basic paragraph break support */}
                  <div className="whitespace-pre-wrap font-sans">
                    {msg.text}
                  </div>

                  {/* If assistant response mentions site visit, show quick CTA */}
                  {msg.sender === 'assistant' && (msg.text.toLowerCase().includes('visit') || msg.text.toLowerCase().includes('schedule')) && (
                    <div className="mt-3 pt-2 border-t border-black/10 flex items-center justify-between">
                      <span className="text-[10px] text-[#1E4D3A] font-bold">Ready to inspect plots?</span>
                      <button
                        onClick={() => {
                          onClose();
                          onOpenBookingModal();
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#C8A96A] text-[#143528] text-[10px] font-bold uppercase tracking-wider hover:bg-[#E5D2A8] transition-colors"
                      >
                        <Calendar className="w-3 h-3" />
                        <span>Book Site Visit</span>
                      </button>
                    </div>
                  )}

                  {/* Timestamp & Copy Action */}
                  <div className={`flex items-center justify-between text-[10px] mt-2 opacity-70 ${
                    msg.sender === 'user' ? 'text-[#E5D2A8]' : 'text-gray-500'
                  }`}>
                    <span>{msg.timestamp}</span>
                    {msg.sender === 'assistant' && (
                      <button
                        onClick={() => handleCopyText(msg.id, msg.text)}
                        className="p-1 hover:text-[#1E4D3A] transition-colors ml-2"
                        title="Copy Response"
                      >
                        {copiedId === msg.id ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-[#C8A96A] text-[#143528] flex items-center justify-center shrink-0 mt-1 shadow-sm font-bold text-xs">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}

            {/* Loading typing indicator */}
            {isLoading && (
              <div className="flex gap-3 justify-start items-center">
                <div className="w-8 h-8 rounded-full bg-[#143528] text-[#C8A96A] flex items-center justify-center shrink-0 border border-[#C8A96A]/40 shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white p-3.5 rounded-2xl rounded-tl-none border border-black/10 shadow-sm flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-[#C8A96A] animate-spin" />
                  <span className="text-xs text-gray-500 font-medium">Consulting Shree Dev knowledge engine...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Footer */}
          <div className="p-4 bg-white border-t border-[#C8A96A]/20 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Ask about plots, DTCP, legal check or visits..."
                disabled={isLoading}
                className="flex-1 px-4 py-3 rounded-full bg-[#F8F5EF] border border-[#C8A96A]/30 text-xs text-[#202020] placeholder-gray-400 focus:outline-none focus:border-[#1E4D3A] focus:ring-1 focus:ring-[#1E4D3A] transition-all"
              />

              <button
                type="submit"
                disabled={!inputMessage.trim() || isLoading}
                className="w-11 h-11 rounded-full bg-[#1E4D3A] text-[#F8F5EF] hover:bg-[#143528] disabled:opacity-40 transition-all flex items-center justify-center border border-[#C8A96A]/40 shadow-md shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4 text-[#C8A96A]" />
              </button>
            </form>

            <div className="flex items-center justify-between mt-2.5 px-2 text-[10px] text-gray-500">
              <span className="flex items-center gap-1 text-[#1E4D3A] font-semibold">
                <Sparkles className="w-3 h-3 text-[#C8A96A]" /> Powered by Gemini 3.6 Flash
              </span>
              <a
                href="tel:+919876543210"
                className="text-[#1E4D3A] hover:underline font-bold flex items-center gap-1"
              >
                <Phone className="w-2.5 h-2.5 text-[#C8A96A]" /> Sales Desk
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
