import { useMemo, useState } from "react";
import { Bot, Send, Sparkles, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useDashboardStore from "../store/useDashboardStore";
import { suggestedPrompts } from "../constants/nav";
import MagneticButton from "../components/ui/MagneticButton";
import { formatTime } from "../utils/format";

function ChatbotDock() {
  const { open, messages, loading } = useDashboardStore((state) => state.chat);
  const toggleChat = useDashboardStore((state) => state.toggleChat);
  const sendChatMessage = useDashboardStore((state) => state.sendChatMessage);
  const clearChat = useDashboardStore((state) => state.clearChat);
  const [question, setQuestion] = useState("");

  const emptyState = useMemo(() => messages.length === 0, [messages.length]);

  const handleSend = async (prompt) => {
    const value = prompt || question.trim();
    if (!value) return;
    setQuestion("");
    await sendChatMessage(value);
  };

  return (
    <>
      <section id="chat" className="section-shell">
        <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="section-kicker">Orbital AI</p>
            <h2 className="section-title">State-bound mission assistant</h2>
            <p className="section-copy max-w-2xl">
              Orbital AI answers only from dashboard telemetry, astronaut data, and cached news state. No external knowledge, no hallucinated mission facts.
            </p>
          </div>
          <MagneticButton onClick={toggleChat}>
            Open assistant
            <Bot className="ml-2 h-4 w-4" />
          </MagneticButton>
        </div>
      </section>

      <button
        type="button"
        onClick={toggleChat}
        className="fixed bottom-24 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full border border-neon-cyan/20 bg-black/35 shadow-glow backdrop-blur-2xl sm:bottom-8 sm:right-8"
        aria-label="Toggle Orbital AI"
      >
        <Bot className="h-7 w-7 text-neon-cyan" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            className="fixed bottom-24 right-4 z-[60] h-[min(75vh,720px)] w-[min(100%,420px)] overflow-hidden rounded-[32px] border border-white/10 bg-[rgba(5,10,20,0.82)] shadow-panel backdrop-blur-2xl sm:bottom-8 sm:right-8"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="section-kicker">Orbital AI</p>
                <h3 className="font-display text-xl font-semibold">Mission companion</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearChat}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400"
                  aria-label="Clear chat"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={toggleChat}
                  className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400"
                  aria-label="Close chat"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex h-[calc(100%-84px)] flex-col">
              <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
                {emptyState ? (
                  <div className="glass-panel rounded-[28px] p-4">
                    <div className="mb-3 flex items-center gap-2 text-neon-cyan">
                      <Sparkles className="h-4 w-4" />
                      <span className="text-sm">Suggested prompts</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {suggestedPrompts.map((prompt) => (
                        <button
                          key={prompt}
                          type="button"
                          onClick={() => handleSend(prompt)}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-slate-200"
                        >
                          {prompt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`max-w-[88%] rounded-[24px] px-4 py-3 ${
                      message.role === "user"
                        ? "ml-auto bg-neon-cyan/12 text-slate-100"
                        : "mr-auto bg-white/6 text-slate-200"
                    }`}
                  >
                    <p className="text-sm leading-7">{message.content}</p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.25em] text-slate-500">
                      {formatTime(message.timestamp)}
                    </p>
                  </div>
                ))}

                {loading ? (
                  <div className="mr-auto max-w-[88%] rounded-[24px] bg-white/6 px-4 py-3 text-slate-300">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-bounce rounded-full bg-neon-cyan" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-neon-cyan [animation-delay:120ms]" />
                      <span className="h-2 w-2 animate-bounce rounded-full bg-neon-cyan [animation-delay:240ms]" />
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="border-t border-white/10 p-4">
                <div className="flex items-end gap-3">
                  <textarea
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    rows={1}
                    placeholder="Ask Orbital AI about the current dashboard state"
                    className="max-h-40 min-h-[52px] flex-1 resize-none rounded-[24px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleSend()}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue text-space-950 shadow-glow"
                    aria-label="Send message"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default ChatbotDock;
