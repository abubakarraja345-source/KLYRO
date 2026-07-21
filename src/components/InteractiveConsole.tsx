import React, { useState, useEffect, useRef } from 'react';
import { Bot, User, Check, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  isStatus?: boolean;
}

export default function InteractiveConsole() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'user',
      text: 'Hey, I never got my order confirmation email — can you check?',
    },
    {
      id: '2',
      sender: 'bot',
      text: 'Of course! I found order #48213 — confirmation was sent to your inbox 2 minutes ago. Want me to resend it?',
    },
  ]);

  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [activeSuggestions, setActiveSuggestions] = useState<string[]>([
    'Resend email',
    'Track order',
    'Talk to a human',
    'Check pricing',
  ]);
  
  const consoleEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSuggestionClick = (suggestion: string) => {
    // 1. Add user message
    const userMsgId = Date.now().toString();
    setMessages((prev) => [
      ...prev,
      { id: userMsgId, sender: 'user', text: suggestion },
    ]);
    
    // Remove the chosen suggestion
    setActiveSuggestions((prev) => prev.filter((s) => s !== suggestion));
    
    // 2. Trigger typing effect
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      let botResponse = '';
      
      switch (suggestion) {
        case 'Resend email':
          botResponse = '✉️ Confirmation resent! I\'ve triggered a copy of the receipt and confirmation for order **#48213** to your email. Please check your spam folder if it doesn\'t arrive in 60 seconds.';
          break;
        case 'Track order':
          botResponse = '🚚 Order **#48213** is currently in transit! It was processed at our Seattle distribution hub and is scheduled for delivery tomorrow by 5:00 PM.';
          break;
        case 'Talk to a human':
          botResponse = '🤝 Handing you over to a customer champion now. Rayyan or Maryum from our support team will be right with you! Average wait time is < 2 mins. (Full context of this chat has been synchronized).';
          break;
        case 'Check pricing':
          botResponse = '🏷️ KLYRO plans start at $49/mo for up to 500 successful resolutions. We offer unlimited human handoffs and a 14-day trial. Let\'s set up a custom pilot for your team during a demo!';
          break;
        default:
          botResponse = 'I am here to help you automate, assist, and accelerate your customer support! Let me know if you would like to book a live demo.';
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: 'bot', text: botResponse },
      ]);
    }, 1100);
  };

  const resetChat = () => {
    setMessages([
      {
        id: '1',
        sender: 'user',
        text: 'Hey, I never got my order confirmation email — can you check?',
      },
      {
        id: '2',
        sender: 'bot',
        text: 'Of course! I found order #48213 — confirmation was sent to your inbox 2 minutes ago. Want me to resend it?',
      },
    ]);
    setActiveSuggestions([
      'Resend email',
      'Track order',
      'Talk to a human',
      'Check pricing',
    ]);
    setIsTyping(false);
  };

  return (
    <div className="relative w-full">
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 to-lime-500 opacity-25 blur-lg" />
      <div className="relative rounded-2xl border border-white/10 bg-zinc-950 shadow-2xl overflow-hidden flex flex-col h-[480px]">
        
        {/* Console Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-zinc-900/50">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </span>
            <span className="h-4 w-px bg-white/15" />
            <span className="flex items-center gap-2 text-xs font-semibold tracking-wider text-gray-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              KLYRO Assistant — Live Sandbox
            </span>
          </div>
          <button 
            onClick={resetChat} 
            className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors uppercase tracking-wider"
          >
            Reset Chat
          </button>
        </div>

        {/* Message Panel */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-thin scrollbar-thumb-zinc-800">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.sender === 'user' ? 'bg-blue-600' : 'bg-zinc-800'
                }`}>
                  {msg.sender === 'user' ? (
                    <User size={14} className="text-white" />
                  ) : (
                    <Bot size={14} className="text-lime-400" />
                  )}
                </div>

                {/* Bubble Text */}
                <div className={`p-3.5 rounded-2xl text-[13.5px] leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-tr-none'
                    : 'bg-zinc-900 text-gray-100 border border-white/5 rounded-tl-none'
                }`}>
                  {/* Parse markdown bold format **text** */}
                  {msg.text.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="text-lime-400 font-semibold">{part}</strong> : part)}
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center">
                  <Bot size={14} className="text-lime-400" />
                </div>
                <div className="bg-zinc-900 border border-white/5 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-lime-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div ref={consoleEndRef} />
        </div>

        {/* Dynamic Actions Footer */}
        <div className="p-4 border-t border-white/10 bg-zinc-950 space-y-3">
          {activeSuggestions.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSuggestionClick(suggestion)}
                  disabled={isTyping}
                  className="px-3.5 py-1.5 rounded-full border border-white/10 bg-zinc-900 hover:border-blue-500 hover:bg-zinc-800 text-xs font-medium text-gray-300 hover:text-white transition-all disabled:opacity-50 disabled:pointer-events-none"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}

          {activeSuggestions.length === 0 && !isTyping && (
            <div className="flex items-center gap-2 bg-lime-500/10 border border-lime-500/20 px-3.5 py-2.5 rounded-xl">
              <Check size={14} className="text-lime-400" />
              <span className="text-xs text-lime-400 font-semibold uppercase tracking-wider">
                Resolution complete — no agent required
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
