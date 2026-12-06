"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { X, Send, MessageCircle, Loader2 } from "lucide-react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const WELCOME_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hey there! I'm Gully 👋 — your guide to everything Seagull Inflatables. Ask me about our services, what to expect when you bring in your gear, or anything marine safety related. What can I help you with?",
};

export default function GullyChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMessage: Message = { role: "user", content: text };
    const updatedMessages = [...messages, userMessage];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    // Add an empty assistant message we'll stream into
    setMessages((prev) => [...prev, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!res.ok || !res.body) {
        throw new Error("Failed to get response");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setMessages((prev) => {
          const updated = [...prev];
          const last = updated[updated.length - 1];
          if (last.role === "assistant") {
            updated[updated.length - 1] = {
              ...last,
              content: last.content + chunk,
            };
          }
          return updated;
        });
      }
    } catch {
      setMessages((prev) => {
        const updated = [...prev];
        updated[updated.length - 1] = {
          role: "assistant",
          content:
            "Sorry, I hit a snag there. Try again, or give the team a call on +1 (268) 460-6326.",
        };
        return updated;
      });
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Chat panel */}
      {open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm flex flex-col rounded-2xl shadow-2xl overflow-hidden border border-gray-100 bg-white"
          style={{ height: "min(560px, calc(100vh - 8rem))" }}
        >
          {/* Header */}
          <div className="bg-brand-navy px-4 py-3 flex items-center gap-3 shrink-0">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-brand-red shrink-0">
              <Image
                src="/images/gully-avatar.png"
                alt="Gully"
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm leading-tight">Gully</p>
              <p className="text-white/60 text-xs">Seagull Inflatables AI</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/60 hover:text-white p-1 transition-colors"
              aria-label="Close chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {msg.role === "assistant" && (
                  <div className="relative w-7 h-7 rounded-full overflow-hidden border border-brand-red shrink-0 mt-0.5">
                    <Image
                      src="/images/gully-avatar.png"
                      alt="Gully"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-brand-navy text-white rounded-tr-sm"
                      : "bg-white text-gray-700 shadow-sm border border-gray-100 rounded-tl-sm"
                  }`}
                >
                  {msg.content || (
                    loading && i === messages.length - 1 ? (
                      <span className="flex items-center gap-1.5 text-gray-400">
                        <Loader2 size={12} className="animate-spin" />
                        <span className="text-xs">Thinking...</span>
                      </span>
                    ) : null
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-3 border-t border-gray-100 bg-white shrink-0">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Gully anything..."
                rows={1}
                disabled={loading}
                className="flex-1 resize-none rounded-xl border border-gray-200 px-3.5 py-2.5 text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-navy focus:border-transparent transition disabled:opacity-50 max-h-28 overflow-y-auto"
                style={{ lineHeight: "1.5" }}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="bg-brand-red hover:bg-brand-red-dark disabled:opacity-40 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-colors shrink-0"
                aria-label="Send message"
              >
                {loading ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
            <p className="text-center text-gray-400 text-[10px] mt-2">
              Powered by AI · For quotes call{" "}
              <a href="tel:+12684606326" className="underline hover:text-gray-600">
                +1 (268) 460-6326
              </a>
            </p>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-4 right-4 sm:right-6 z-50 group flex items-center gap-2.5 bg-brand-navy hover:bg-brand-navy-light text-white pl-3 pr-4 py-2.5 rounded-full shadow-xl transition-all duration-200 hover:shadow-2xl"
        aria-label={open ? "Close chat" : "Chat with Gully"}
      >
        {open ? (
          <X size={20} />
        ) : (
          <>
            <div className="relative w-7 h-7 rounded-full overflow-hidden border-2 border-brand-red shrink-0">
              <Image
                src="/images/gully-avatar.png"
                alt="Gully"
                fill
                className="object-cover"
              />
            </div>
            <span className="text-sm font-semibold">Chat with Gully</span>
            <MessageCircle size={15} className="opacity-70" />
          </>
        )}
      </button>
    </>
  );
}
