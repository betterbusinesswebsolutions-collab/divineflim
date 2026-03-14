import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSendChatMessage } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([
    { role: "assistant", content: "Welcome to Divine Film Studio. I'm Director Birdi's AI assistant. How can I help you today?" }
  ]);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { mutate, isPending } = useSendChatMessage();

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [history, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    const userMessage = input.trim();
    setInput("");
    const newHistory: Message[] = [...history, { role: "user", content: userMessage }];
    setHistory(newHistory);

    mutate(
      { data: { message: userMessage, history: history } },
      {
        onSuccess: (res) => {
          setHistory([...newHistory, { role: "assistant", content: res.reply }]);
        },
        onError: () => {
          setHistory([...newHistory, { 
            role: "assistant", 
            content: "I'm having a bit of trouble connecting to the studio network right now. Please reach out via our contact form!" 
          }]);
        }
      }
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[80vh] bg-card border border-border shadow-2xl shadow-black/50 rounded-2xl mb-4 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-black border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm">Studio Assistant</h4>
                  <p className="text-xs text-primary">Online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/50">
              {history.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                    msg.role === "user" 
                      ? "bg-primary text-primary-foreground ml-auto rounded-br-sm" 
                      : "bg-muted text-foreground mr-auto rounded-bl-sm border border-border"
                  )}
                >
                  {msg.content}
                </div>
              ))}
              {isPending && (
                <div className="max-w-[85%] rounded-2xl px-4 py-3 text-sm bg-muted text-foreground mr-auto rounded-bl-sm border border-border flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span className="opacity-70">Typing...</span>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-black border-t border-border flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our services..."
                className="flex-1 bg-card border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors"
                disabled={isPending}
              />
              <button 
                type="submit"
                disabled={!input.trim() || isPending}
                className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl shadow-primary/20 transition-all duration-300 z-50",
          isOpen ? "bg-card border border-border text-foreground hover:bg-muted" : "bg-primary text-primary-foreground hover:scale-110"
        )}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </div>
  );
}
