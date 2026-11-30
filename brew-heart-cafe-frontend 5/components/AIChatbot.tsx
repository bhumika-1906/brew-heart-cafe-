
"use client";

import { useState } from "react";

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<
    { role: "user" | "assistant"; text: string }[]
  >([
    {
      role: "assistant",
      text: "Welcome to Brew-heart Cafe! ☕ How can I help you today?",
    },
  ]);
  const [loading, setLoading] = useState(false);

  async function sendMessage() {
    if (!message.trim() || loading) return;

    const userMessage = message.trim();
    setMessages((previous) => [
      ...previous,
      { role: "user", text: userMessage },
    ]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a reply.");
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply || "Please try again.",
        },
      ]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: "Sorry! I am having trouble connecting right now. Please try again later.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[100]">
      {isOpen && (
        <div className="mb-4 flex h-[450px] w-[340px] max-w-[calc(100vw-40px)] flex-col overflow-hidden rounded-2xl border border-[#C89B5C]/40 bg-[#FFFDF9] shadow-2xl">
          <div className="flex items-center justify-between bg-[#3B241C] p-4 text-white">
            <div>
              <h3 className="font-serif text-xl">Brew-heart Assistant</h3>
              <p className="text-xs text-[#E8D5B5]">Your cafe companion ☕</p>
            </div>
            <button onClick={() => setIsOpen(false)} aria-label="Close chat">
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`max-w-[85%] rounded-xl p-3 text-sm ${
                  item.role === "user"
                    ? "ml-auto bg-[#76513C] text-white"
                    : "bg-[#F2E9DC] text-[#3B241C]"
                }`}
              >
                {item.text}
              </div>
            ))}
            {loading && (
              <p className="text-sm text-[#76513C]">Thinking...</p>
            )}
          </div>

          <div className="flex gap-2 border-t border-[#E8DCCB] p-3">
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") sendMessage();
              }}
              placeholder="Ask about our coffee..."
              className="min-w-0 flex-1 rounded-lg border border-[#D8C7B2] px-3 py-2 text-sm outline-none"
            />
            <button
              onClick={sendMessage}
              disabled={loading || !message.trim()}
              className="rounded-lg bg-[#3B241C] px-4 text-white disabled:opacity-50"
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#3B241C] text-2xl text-white shadow-xl"
        aria-label="Open cafe assistant"
      >
        ☕
      </button>
    </div>
  );
}
