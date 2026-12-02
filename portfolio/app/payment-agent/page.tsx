"use client";

import { useState } from "react";

type Message = {
  role: "user" | "agent";
  text: string;
};

export default function PaymentAgent() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "agent",
      text: "Hello. I am your AI Payment Operations Agent. Ask me about failed payments, refunds, or pending transactions.",
    },
  ]);

  function generateResponse(question: string) {
    const text = question.toLowerCase();

    if (text.includes("failed") || text.includes("failure")) {
      return "Payment PAY-1024 failed because the customer’s card was expired. Recommended action: request an updated payment method and do not retry automatically.";
    }

    if (text.includes("refund")) {
      return "A refund should be reviewed before approval. Confirm the original payment, refund amount, customer identity, and applicable refund policy.";
    }

    if (text.includes("pending")) {
      return "There are 3 pending payments requiring monitoring. Two are awaiting processor confirmation and one requires customer verification.";
    }

    return "I found no matching payment record in the demo data. Try asking about failed payments, refunds, or pending transactions.";
  }

  function submitQuestion() {
    if (!input.trim()) return;

    const question = input.trim();
    const response = generateResponse(question);

    setMessages((current) => [
      ...current,
      { role: "user", text: question },
      { role: "agent", text: response },
    ]);

    setInput("");
  }

  return (
    <main className="min-h-screen bg-black px-6 py-16 text-white">
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-cyan-400">
          AI Payment Operations
        </p>

        <h1 className="mb-4 text-4xl font-bold">
          Payment Operations Agent
        </h1>

        <p className="mb-8 text-gray-400">
          An AI-powered assistant for payment monitoring, failure analysis, and
          refund escalation.
        </p>

        <div className="mb-6 rounded-xl border border-gray-800 bg-gray-950 p-5">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`mb-4 rounded-lg p-4 ${
                message.role === "user"
                  ? "ml-8 bg-cyan-950 text-cyan-100"
                  : "mr-8 bg-gray-900 text-gray-200"
              }`}
            >
              <p className="mb-1 text-xs uppercase tracking-wider text-gray-500">
                {message.role === "user" ? "You" : "Agent"}
              </p>
              <p>{message.text}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") submitQuestion();
            }}
            placeholder="Ask about a payment..."
            className="flex-1 rounded-lg border border-gray-700 bg-gray-900 px-4 py-3 text-white outline-none focus:border-cyan-400"
          />

          <button
            onClick={submitQuestion}
            className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-black hover:bg-cyan-400"
          >
            Ask Agent
          </button>
        </div>

        <p className="mt-5 text-sm text-gray-500">
          Demo environment using simulated payment records. No real payments
          are processed.
        </p>
      </div>
    </main>
  );
}
