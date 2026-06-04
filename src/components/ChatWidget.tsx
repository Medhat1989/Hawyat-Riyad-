import React, { useState, useEffect, useRef } from 'react';
import { Language, ChatMessage } from '../types';
import { TRANSLATIONS } from '../data';
import { MessageCircle, X, Send, Loader2, Sparkles, User, HelpCircle, FileText } from 'lucide-react';

interface ChatWidgetProps {
  currentLang: Language;
  onOpenBookingModal: () => void;
}

export default function ChatWidget({ currentLang, onOpenBookingModal }: ChatWidgetProps) {
  const t = TRANSLATIONS[currentLang];
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with greeting
  useEffect(() => {
    setMessages([
      {
        id: 'init',
        sender: 'bot',
        text: t.chatInitialHello,
        timestamp: new Date().toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'ar-EG', {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
  }, [currentLang, t.chatInitialHello]);

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputText,
      timestamp: new Date().toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'ar-EG', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      // Send chat context and history back to server-side Gemini route
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg.text,
          history: messages.map((m) => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }],
          })),
          lang: currentLang,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: 'bot',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString(currentLang === 'en' ? 'en-US' : 'ar-EG', {
            hour: '2-digit',
            minute: '2-digit',
          }),
        };
        setMessages((prev) => [...prev, botMsg]);
      } else {
        throw new Error('Chat API returned an error');
      }
    } catch (err) {
      console.error('Error during chat:', err);
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'bot',
        text: currentLang === 'en'
          ? 'Sorry, we encountered a connection error. Please call +966552529696 or open the Booking Form directly for fast assistance!'
          : 'عذراً، واجهنا خطأ في خادم الدردشة. يمكنك الاتصال بنا مباشرة على +966552529696 أو فتح نموذج حجز الحاوية الفوري للمساعدة العاجلة!',
        timestamp: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const handlePresetQuestion = (question: string) => {
    setInputText(question);
    // Submit on next tick
    setTimeout(() => {
      const button = document.getElementById('chat-submit-btn');
      button?.click();
    }, 50);
  };

  return (
    <div id="hawyat-chat-widget" className="fixed bottom-6 z-40 flex flex-col items-end" style={{ right: currentLang === 'en' ? '24px' : 'auto', left: currentLang === 'ar' ? '24px' : 'auto' }}>
      {/* Floating launcher button with Apple Liquid Glass aesthetic */}
      {!isOpen && (
        <button
          id="chat-widget-launcher"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-brand-dark border border-white/15 text-white flex items-center justify-center shadow-2xl hover:bg-brand-blue hover:scale-110 transition-all duration-300 relative group cursor-pointer"
        >
          {/* Ripple Pulse Effect */}
          <span className="absolute inset-0 rounded-full bg-brand-blue/20 animate-ping pointer-events-none" />
          <MessageCircle className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-brand-blue border-2 border-brand-dark flex items-center justify-center text-[8px] font-bold text-white">
            1
          </span>
        </button>
      )}

      {/* Main Glass Chat Drawer */}
      {isOpen && (
        <div
          id="chat-widget-window"
          dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
          className="w-[360px] sm:w-[390px] h-[540px] bg-white/80 border border-white/50 rounded-[32px] shadow-2xl shadow-black/10 backdrop-blur-2xl flex flex-col overflow-hidden relative"
        >
          {/* Gloss overlay */}
          <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-white/85 via-white/10 to-transparent pointer-events-none z-0" />

          {/* Chat Header */}
          <div className="p-4 bg-brand-dark text-white flex items-center justify-between border-b border-white/10 z-10 relative">
            <div className="flex items-center gap-2.5">
              <img
                src="https://i.ibb.co/RTx4D8bt/4-removebg-preview.png"
                alt="Hawyat AI"
                className="w-10 h-10 object-contain"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-white tracking-wide font-sans leading-none">
                  {t.chatHeader}
                </span>
                <span className="text-[9px] font-bold text-brand-skyblue tracking-wider font-mono mt-0.5 uppercase leading-none">
                  {t.chatOnlineStatus}
                </span>
              </div>
            </div>

            <button
              id="close-chat-window"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Messages Body */}
          <div
            id="chat-messages-container"
            className="flex-1 p-4 overflow-y-auto flex flex-col gap-3.5 z-10 relative bg-[#f5f5f7]/30 scrollbar-thin"
          >
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'} w-full animate-fade-in`}
                >
                  <div className={`max-w-[85%] flex flex-col gap-1`}>
                    {/* Username indicator */}
                    <span className={`text-[9px] font-semibold text-brand-gray px-1 font-mono flex items-center gap-1 ${isUser ? 'justify-end' : 'justify-start'}`}>
                      {isUser ? <User className="w-2.5 h-2.5 text-brand-blue" /> : <Sparkles className="w-2.5 h-2.5 text-brand-gray" />}
                      {isUser ? (currentLang === 'en' ? 'Visitor' : 'زائر') : t.brand}
                    </span>
                    <div
                      className={`p-3 rounded-2xl text-[12px] leading-relaxed shadow-sm ${
                        isUser
                          ? 'bg-brand-blue text-white rounded-tr-none'
                          : 'bg-white/70 text-brand-dark rounded-tl-none border border-white/50 backdrop-blur'
                      }`}
                    >
                      <p className="whitespace-pre-line font-semibold font-sans">{msg.text}</p>
                    </div>
                    {msg.timestamp && (
                      <span className={`text-[8px] text-brand-gray px-1 font-mono ${isUser ? 'text-right' : 'text-left'}`}>
                        {msg.timestamp}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start w-full">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] font-semibold text-brand-gray px-1 font-mono">
                    {t.brand} AI
                  </span>
                  <div className="p-3.5 rounded-2xl bg-white/70 text-brand-gray rounded-tl-none border border-white/50 shadow-sm flex items-center gap-1.5 backdrop-blur">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-brand-blue" />
                    <span className="text-[10px] font-bold font-mono text-brand-dark">
                      {currentLang === 'en' ? 'Typing dispatch report...' : ' جاري صياغة الرد...'}
                    </span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick preset chips to enhance prompt conversion */}
          {messages.length < 3 && !isTyping && (
            <div className="p-2.5 bg-white/30 border-t border-black/5 flex gap-1.5 overflow-x-auto shrink-0 z-10 scrollbar-none">
              <button
                onClick={() =>
                  handlePresetQuestion(
                    currentLang === 'en'
                      ? 'What sizes of dumpsters do you rent in Riyadh?'
                      : 'ما هي مقاسات الحاويات المتوفرة لديكم بالرياض؟'
                  )
                }
                className="px-3 py-1.5 rounded-full bg-white/70 border border-black/10 hover:bg-white text-[10px] font-bold text-brand-dark transition shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3 h-3 text-brand-gray" />
                <span>{currentLang === 'en' ? 'Dumpster Sizes' : 'مقاسات الحاويات'}</span>
              </button>
              <button
                onClick={() =>
                  handlePresetQuestion(
                    currentLang === 'en'
                      ? 'Is a 12 yard container big enough for kitchen renovation?'
                      : 'هل تكفي حاوية ١٢ ياردة لترميم المطبخ؟'
                  )
                }
                className="px-3 py-1.5 rounded-full bg-white/70 border border-black/10 hover:bg-white text-[10px] font-bold text-brand-dark transition shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <HelpCircle className="w-3 h-3 text-brand-gray" />
                <span>{currentLang === 'en' ? 'Kitchen Project' : 'مشروع ترميم مطبخ'}</span>
              </button>
            </div>
          )}

          {/* Form Lead Shortcut Button */}
          <div className="p-3 bg-white/50 border-t border-black/5 flex items-center justify-between gap-3 shrink-0 z-10">
            <p className="text-[9px] text-brand-gray font-bold max-w-xs font-sans">
              * {t.chatFormPrompt}
            </p>
            <button
              id="chat-modal-shortcut"
              onClick={() => {
                setIsOpen(false);
                onOpenBookingModal();
              }}
              className="px-3.5 py-2.5 rounded-full bg-brand-blue/10 hover:bg-brand-blue/20 text-[10px] font-bold text-brand-blue border border-brand-blue/20 flex items-center gap-1.5 transition shrink-0 hover:scale-[1.02] cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{t.fillFormButton}</span>
            </button>
          </div>

          {/* Message Input Form */}
          <form
            id="chat-input-form"
            onSubmit={handleSendMessage}
            className="p-3.5 bg-white/40 border-t border-black/5 flex gap-2.5 z-10 shrink-0 backdrop-blur-md"
          >
            <input
              id="chat-text-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={t.chatPlaceholderEn}
              className="flex-1 px-4 py-2.5 rounded-xl text-xs font-semibold bg-white border border-black/10 outline-none focus:border-brand-blue focus:ring-1 focus:ring-brand-blue/50 transition"
              disabled={isTyping}
            />
            <button
              id="chat-submit-btn"
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="p-2.5 rounded-xl bg-brand-dark border border-white/10 text-white hover:bg-brand-blue disabled:bg-slate-205 transition cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
