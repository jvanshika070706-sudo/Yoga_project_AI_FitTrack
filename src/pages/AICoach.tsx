import React, { useState, useRef, useEffect } from 'react';
import { Card, Button, Input } from '../components/ui';
import { 
  MessageSquare, 
  Send, 
  Bot, 
  User as UserIcon, 
  Sparkles,
  Loader2,
  Trash2,
  BrainCircuit
} from 'lucide-react';
import { getAICoachResponse } from '../services/gemini';
import { ChatMessage } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { cn } from '../lib/utils';

export const AICoach = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: "Hello! I'm your FitTrack AI Coach. How can I help you reach your health and fitness goals today? Feel free to ask about nutrition, workouts, yoga, or metabolic health." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    const response = await getAICoachResponse(messages, userMessage);
    setMessages(prev => [...prev, { role: 'model', content: response }]);
    setLoading(false);
  };

  const clearChat = () => {
    setMessages([{ role: 'model', content: "Chat cleared. Ready for your next health query!" }]);
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
      {/* Header Info */}
      <div className="flex items-center justify-between mb-6 px-2">
         <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
              <BrainCircuit className="text-white w-7 h-7" />
            </div>
            <div>
               <h1 className="text-xl font-bold text-slate-900">Intelligence Coach</h1>
               <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Driven by Gemini Pro</span>
               </div>
            </div>
         </div>
         <Button variant="ghost" size="sm" onClick={clearChat} className="text-slate-400 hover:text-red-500">
           <Trash2 className="w-4 h-4 mr-2" /> Clear History
         </Button>
      </div>

      {/* Chat Area */}
      <Card className="flex-1 flex flex-col overflow-hidden shadow-xl border-slate-200">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
          <AnimatePresence initial={false}>
            {messages.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  m.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm",
                  m.role === 'model' ? "bg-emerald-100 text-emerald-600" : "bg-slate-900 text-white"
                )}>
                  {m.role === 'model' ? <Bot className="w-5 h-5" /> : <UserIcon className="w-5 h-5" />}
                </div>
                <div className={cn(
                  "p-5 rounded-2xl text-sm leading-relaxed",
                  m.role === 'model' ? "bg-slate-50 text-slate-700" : "bg-emerald-600 text-white rounded-tr-none"
                )}>
                   <div className="prose prose-sm prose-slate max-w-none prose-p:leading-relaxed prose-a:text-emerald-500 markdown-body">
                      <ReactMarkdown>{m.content}</ReactMarkdown>
                   </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
                <Loader2 className="w-5 h-5 animate-spin" />
              </div>
              <div className="p-5 rounded-2xl bg-slate-50 text-slate-400 text-sm italic">
                FitTrack AI is thinking...
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100">
           <form 
             onSubmit={(e) => { e.preventDefault(); handleSend(); }}
             className="flex gap-3"
           >
             <Input 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               placeholder="Ask anything about your health..."
               className="h-14 rounded-2xl border-slate-200 bg-slate-50"
             />
             <Button 
               type="submit" 
               className="h-14 w-14 rounded-2xl shrink-0" 
               disabled={!input.trim() || loading}
             >
               <Send className="w-5 h-5" />
             </Button>
           </form>
           <div className="flex items-center justify-center gap-6 mt-4 opacity-40">
              <Suggestion label="Fat loss tips" onClick={() => setInput("Give me 3 science-based tips for sustainable fat loss.")} />
              <Suggestion label="Yoga for stress" onClick={() => setInput("What yoga poses help with extreme work stress?")} />
              <Suggestion label="Protein intake" onClick={() => setInput("How much protein do I need for muscle gain at 75kg?")} />
           </div>
        </div>
      </Card>
    </div>
  );
};

const Suggestion = ({ label, onClick }: { label: string, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:text-emerald-600 transition-colors cursor-pointer"
  >
    {label}
  </button>
);
