import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useSendChatMessage } from "@workspace/api-client-react";
import { cn } from "@/lib/utils";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const FALLBACK = "Thanks for reaching out! Please fill out our contact form or call +1 905-757-1100 and we'll get back to you shortly.";

const WELCOME: Message = {
  role: "assistant",
  content: "Welcome to Divine Film Studio. I'm Director Birdi's AI assistant — ask me anything about our services, pricing, or how to book.",
};

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<Message[]>([WELCOME]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { mutate, isPending } = useSendChatMessage();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isPending]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = input.trim();
    if (!msg || isPending) return;

    setInput("");
    const updated: Message[] = [...history, { role: "user", content: msg }];
    setHistory(updated);

    mutate(
      { data: { message: msg, history: history } },
      {
        onSuccess: (res) => {
          const reply = res.reply && res.reply.trim() ? res.reply.trim() : FALLBACK;
          setHistory([...updated, { role: "assistant", content: reply }]);
        },
        onError: () => {
          setHistory([...updated, { role: "assistant", content: FALLBACK }]);
        },
      }
    );
  };

  return (
    <div className="fixed bottom-6 right-6 z-[90] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.93 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[80vh] bg-card border border-border shadow-2xl shadow-black/60 rounded-2xl mb-4 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 bg-black border-b border-border flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground shrink-0">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 rounded-full border-2 border-black" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm leading-tight">Studio Assistant</h4>
                  <p className="text-[11px] text-green-400">Online · Divine Film Studio</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-background/60">
              {history.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground ml-auto rounded-br-sm"
                      : "bg-card text-foreground mr-auto rounded-bl-sm border border-border"
                  )}
                >
                  {msg.content}
                </motion.div>
              ))}

              {isPending && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-[85%] rounded-2xl px-4 py-3 text-sm bg-card text-foreground mr-auto rounded-bl-sm border border-border flex items-center gap-2"
                >
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                  <span className="text-muted-foreground text-xs">Typing…</span>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {history.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2 bg-background/60">
                {["Wedding films", "Corporate video", "Pricing info", "Book a consult"].map((q) => (
                  <button
                    key={q}
                    onClick={() => {
                      setInput(q);
                      setTimeout(() => inputRef.current?.form?.requestSubmit(), 50);
                    }}
                    className="text-[11px] px-3 py-1.5 rounded-full border border-border bg-card hover:border-primary hover:text-primary transition-all duration-200"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <form onSubmit={handleSend} className="p-4 bg-black border-t border-border flex gap-2 shrink-0">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about our services…"
                className="flex-1 bg-card border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/60"
                disabled={isPending}
              />
              <button
                type="submit"
                disabled={!input.trim() || isPending}
                className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-all disabled:opacity-40 disabled:hover:scale-100"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bubble button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className={cn(
          "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-colors duration-300",
          isOpen
            ? "bg-card border border-border text-foreground"
            : "bg-primary text-primary-foreground shadow-primary/30"
        )}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X className="w-6 h-6" />
            </motion.span>
          ) : (
            <motion.span key="msg" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <MessageSquare className="w-6 h-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
