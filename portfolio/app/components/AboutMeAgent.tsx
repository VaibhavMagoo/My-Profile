"use client";

import { useState } from "react";

type Message = {
  sender: "genie" | "visitor";
  text: string;
};

const quickQuestions = [
  "What does Vaibhav do?",
  "What are his main skills?",
  "Tell me about his AI experience",
  "What are his hobbies?",
];

export default function AboutMeAgent() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "genie",
      text: "Hi, I’m Genie ✨ Vaibhav’s AI career assistant. Ask me about his experience, skills, projects, AI work, finance knowledge, or interests.",
    },
  ]);

  async function sendMessage(messageText?: string) {
    const question = (messageText ?? input).trim();

    if (!question || isLoading) return;

    setMessages((currentMessages) => [
      ...currentMessages,
      { sender: "visitor", text: question },
    ]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/about-me", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: question,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Genie is unavailable.");
      }

      setMessages((currentMessages) => [
        ...currentMessages,
        {
          sender: "genie",
          text: data.answer,
        },
      ]);
    } catch {
      setMessages((currentMessages) => [
        ...currentMessages,
        {
          sender: "genie",
          text: "I’m temporarily unavailable. Please try again shortly.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open Genie AI assistant"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full border border-cyan-300/40 bg-cyan-500 px-5 py-3 font-semibold text-black shadow-2xl shadow-cyan-500/30 transition hover:scale-105 hover:bg-cyan-400"
        >
          <span className="text-xl">✨</span>
          <span>Ask Genie</span>
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 flex h-[560px] w-[360px] flex-col overflow-hidden rounded-2xl border border-cyan-300/30 bg-slate-950 shadow-2xl shadow-cyan-500/20">
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-4 text-black">
            <div>
              <p className="text-lg font-bold">Genie ✨</p>
              <p className="text-xs opacity-80">
                Vaibhav’s AI Career Assistant
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close Genie"
              className="rounded-full px-2 py-1 text-xl hover:bg-black/10"
            >
              ×
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.sender === "visitor"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    message.sender === "visitor"
                      ? "rounded-br-sm bg-cyan-500 text-black"
                      : "rounded-bl-sm bg-white/10 text-gray-200"
                  }`}
                >
                  {message.text}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="text-sm text-cyan-300">
                Genie is thinking...
              </div>
            )}
          </div>

          <div className="border-t border-white/10 p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickQuestions.slice(0, 2).map((question) => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  disabled={isLoading}
                  className="rounded-full border border-cyan-300/30 px-3 py-1 text-xs text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    sendMessage();
                  }
                }}
                placeholder="Ask Genie something..."
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-cyan-400"
              />

              <button
                onClick={() => sendMessage()}
                disabled={isLoading}
                className="rounded-xl bg-cyan-500 px-4 font-semibold text-black transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isLoading ? "..." : "Send"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
