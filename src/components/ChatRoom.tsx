import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Send, LogOut, MoreVertical, Search, Phone, Video, Paperclip, Smile, Mic, Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatRoomProps {
  onLogout: () => void;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({ onLogout }) => {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    document.documentElement.classList.toggle('dark');
  };

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome! Thank you for your payment. How can I help you today?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue('');

    // Simulate bot reply
    setTimeout(() => {
      const botReplies = [
        "That's interesting! Tell me more.",
        "I'm here to assist you with anything you need.",
        "Understood. Let me look into that for you.",
        "Your payment has been successfully processed. You have unlimited access.",
        "Is there anything else I can help you with?"
      ];
      const randomReply = botReplies[Math.floor(Math.random() * botReplies.length)];
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: randomReply,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleClearSession = () => {
    localStorage.removeItem('hasPaid');
    onLogout();
    toast.success('Logged out successfully');
  };

  return (
    <div className="flex h-screen flex-col bg-whatsapp-bg relative overflow-hidden">
      {/* WhatsApp background pattern overlay (simulated with opacity) */}
      <div className="absolute inset-0 opacity-5 dark:opacity-2 pointer-events-none invert dark:invert-0" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />
      
      {/* Header */}
      <header className="flex h-16 items-center justify-between bg-whatsapp-teal text-white dark:text-whatsapp-text-primary px-4 shadow-md z-10">
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10 border border-white/20 dark:border-white/10">
            <AvatarImage src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=80&h=80&fit=crop" />
            <AvatarFallback>AD</AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-sm font-bold leading-none">Premium Support</h2>
            <p className="text-[11px] opacity-80 dark:text-whatsapp-text-secondary mt-1">online</p>
          </div>
        </div>
        <div className="flex items-center gap-1 md:gap-2">
          <Button variant="ghost" size="icon" className="hidden sm:flex text-white hover:bg-white/10 rounded-full">
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="hidden sm:flex text-white hover:bg-white/10 rounded-full">
            <Video className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full" onClick={toggleTheme}>
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 rounded-full">
            <MoreVertical className="h-4 w-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-white hover:bg-white/10 rounded-full"
            onClick={handleClearSession}
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Messages */}
      <main 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-3 sm:p-4 pb-6 space-y-3 sm:space-y-4 scroll-smooth z-0"
      >
        <div className="mx-auto max-w-3xl space-y-4">
          <div className="flex justify-center my-4">
            <span className="bg-[#D1E4F1] dark:bg-[#182229] text-[#54656F] dark:text-whatsapp-text-secondary text-[11px] font-medium px-2 py-1 rounded shadow-sm uppercase tracking-wider">
              Today
            </span>
          </div>
          
          <AnimatePresence initial={false}>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className="relative group max-w-[85%] sm:max-w-[70%]">
                  <div 
                    className={`rounded-lg px-3 py-2 shadow-[0_1px_0.5px_rgba(0,0,0,0.13)] ${
                      message.sender === 'user' 
                        ? 'bg-whatsapp-bubble-user rounded-tr-none' 
                        : 'bg-whatsapp-bubble-bot rounded-tl-none'
                    }`}
                  >
                    <p className="text-[14.2px] text-whatsapp-text-primary leading-relaxed whitespace-pre-wrap">{message.text}</p>
                    <div className="flex justify-end items-center gap-1 mt-1">
                      <span className="text-[11px] text-whatsapp-text-secondary">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      {message.sender === 'user' && (
                        <span className="text-[#53bdeb]">
                          <svg viewBox="0 0 16 15" width="16" height="15" fill="currentColor"><path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.879 5.817 7.7a.374.374 0 0 0-.531.024l-.394.455a.456.456 0 0 0 .025.591l3.584 3.277a.456.456 0 0 0 .633-.026l5.94-7.751a.456.456 0 0 0-.064-.654zm-4.43 0l-.478-.372a.365.365 0 0 0-.51.063L4.236 9.879 1.387 7.7a.374.374 0 0 0-.531.024l-.394.455a.456.456 0 0 0 .025.591l3.584 3.277a.456.456 0 0 0 .633-.026l5.94-7.751a.456.456 0 0 0-.064-.654z"></path></svg>
                        </span>
                      )}
                    </div>
                  </div>
                  {/* Bubble Triangle/Tail */}
                  <div className={`absolute top-0 w-3 h-3 ${
                    message.sender === 'user' 
                      ? '-right-2 text-whatsapp-bubble-user' 
                      : '-left-2 text-whatsapp-bubble-bot'
                  }`}>
                    <svg viewBox="0 0 8 13" width="8" height="13" fill="currentColor">
                      {message.sender === 'user' ? (
                        <path d="M0 0.5C3.5 0.5 8 0 8 0V13L0 0.5Z" />
                      ) : (
                        <path d="M8 0.5C4.5 0.5 0 0 0 0V13L8 0.5Z" />
                      )}
                    </svg>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </main>

      {/* Input */}
      <footer className="bg-transparent dark:bg-whatsapp-bg p-2 sm:p-4 z-10" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
        <form 
          onSubmit={handleSendMessage}
          className="mx-auto max-w-4xl flex items-end gap-2"
        >
          <div className="flex-1 bg-white dark:bg-[#2a3942] rounded-full flex items-center px-3 py-1 shadow-sm border border-black/5 dark:border-none">
            <Button type="button" variant="ghost" size="icon" className="text-[#54656f] dark:text-whatsapp-text-secondary hover:bg-transparent shrink-0">
              <Smile className="h-6 w-6" />
            </Button>
            <Input
              placeholder="Type a message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="h-10 border-none focus-visible:ring-0 bg-transparent text-whatsapp-text-primary text-[15px] flex-1 placeholder:text-whatsapp-text-secondary"
            />
            <Button type="button" variant="ghost" size="icon" className="text-[#54656f] dark:text-whatsapp-text-secondary hover:bg-transparent shrink-0">
              <Paperclip className="h-5 w-5 rotate-45" />
            </Button>
          </div>
          
          <Button 
            type="submit" 
            size="icon" 
            className={`h-12 w-12 rounded-full shadow-md transition-all active:scale-95 flex items-center justify-center shrink-0 ${
              inputValue.trim() ? 'bg-[#00a884] hover:bg-[#008f6f]' : 'bg-[#00a884]'
            }`}
          >
            {inputValue.trim() ? (
              <Send className="h-5 w-5 text-white ml-0.5" />
            ) : (
              <Mic className="h-5 w-5 text-white" />
            )}
          </Button>
        </form>
      </footer>
    </div>
  );
};
