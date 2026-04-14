import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Bot, User, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getChatResponse } from '../services/geminiService';

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: 'Welcome to Horizon Estates. I am your personal luxury real estate advisor. How can I help you find your dream property today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    const chatHistory = messages.map(m => ({ role: m.role, text: m.text }));
    const response = await getChatResponse(userMessage, chatHistory);

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setIsLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-20 right-0 w-[350px] sm:w-[400px] h-[500px] bg-white dark:bg-charcoal border border-charcoal/10 dark:border-warm-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal dark:bg-black p-5 flex items-center justify-between border-b border-gold/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gold/10 border border-gold/30 rounded-full flex items-center justify-center">
                  <Bot size={20} className="text-gold" />
                </div>
                <div>
                  <h3 className="text-white font-serif text-base tracking-tight">Elite Advisor</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <p className="text-gold/80 text-[10px] uppercase tracking-[0.2em] font-medium">Horizon Estates</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-white/40 hover:text-white transition-colors p-1"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#FDFCFB] dark:bg-charcoal/95">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-sm ${
                      msg.role === 'user' ? 'bg-charcoal dark:bg-warm-white/10' : 'bg-gold'
                    }`}>
                      {msg.role === 'user' ? <User size={14} className="text-white" /> : <Bot size={14} className="text-white" />}
                    </div>
                    <div className={`p-4 text-sm leading-relaxed shadow-sm ${
                      msg.role === 'user' 
                        ? 'bg-charcoal text-white rounded-2xl rounded-tr-none' 
                        : 'bg-white dark:bg-charcoal/50 border border-gold/10 text-charcoal dark:text-warm-white rounded-2xl rounded-tl-none'
                    }`}>
                      {msg.text.split(/(\[View Property Details\]\(property:\d+\))/g).map((part, index) => {
                        const match = part.match(/\[View Property Details\]\(property:(\d+)\)/);
                        if (match) {
                          const propertyId = match[1];
                          return (
                            <button
                              key={index}
                              onClick={() => {
                                navigate(`/property/${propertyId}`);
                                setIsOpen(false);
                              }}
                              className="mt-3 flex items-center gap-2 bg-gold/10 hover:bg-gold/20 text-gold font-medium py-2 px-4 rounded-lg border border-gold/30 transition-all w-full justify-center group"
                            >
                              <ExternalLink size={14} className="group-hover:scale-110 transition-transform" />
                              View Property Details
                            </button>
                          );
                        }
                        return part;
                      })}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3 items-center ml-11">
                    <div className="flex gap-1">
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                      <motion.span animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-gold rounded-full" />
                    </div>
                    <span className="text-gold/60 text-[10px] uppercase tracking-widest font-medium">Advisor is searching...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-5 bg-white dark:bg-black border-t border-gold/10">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Inquire about our estates..."
                  className="w-full bg-charcoal/5 dark:bg-warm-white/5 border border-charcoal/10 dark:border-warm-white/10 rounded-full py-3.5 pl-5 pr-14 text-sm focus:ring-1 focus:ring-gold focus:border-gold outline-none text-charcoal dark:text-warm-white transition-all placeholder:text-charcoal/30 dark:placeholder:text-warm-white/30"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 p-2.5 text-gold hover:text-gold/80 disabled:opacity-30 transition-all"
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gold text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-gold/90 transition-colors"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
      </motion.button>
    </div>
  );
};

export default ChatAssistant;
