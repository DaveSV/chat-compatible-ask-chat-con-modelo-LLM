"use client";

import { FormEvent, useState } from "react";
import Together from "together-ai";
import { ChatCompletionStream } from "together-ai/lib/ChatCompletionStream";

export default function Chat() {
  const [prompt, setPrompt] = useState("");
  const [messages, setMessages] = useState<
    Together.Chat.Completions.CompletionCreateParams.Message[]
  >([]);
  const [isPending, setIsPending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setPrompt("");
    setIsPending(true);
    setMessages((messages) => [
      ...messages,
      {
        role: "user",
        content: prompt,
      },
    ]);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({
        messages: [
          ...messages,
          {
            role: "user",
            content: prompt,
          },
        ],
      }),
    });

    if (!res.body) return;

    ChatCompletionStream.fromReadableStream(res.body)
      .on("content", (delta, content) => {
        setMessages((messages) => {
          const lastMessage = messages.at(-1);

          if (lastMessage?.role !== "assistant") {
            return [...messages, { role: "assistant", content }];
          } else {
            return [...messages.slice(0, -1), { ...lastMessage, content }];
          }
        });
      })
      .on("end", () => {
        setIsPending(false);
      });
  }

  return (
    <>
      <div className="flex h-0 grow flex-col-reverse overflow-y-auto scroll-smooth">
        <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 py-12 px-4">
          {messages.length === 0 && !isPending ? (
            <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in zoom-in duration-700">
              <div className="mb-6 rounded-3xl bg-indigo-50 p-4 text-indigo-600">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-12 h-12"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M7.5 8.25h9m-9 3h9m-9 3h4.5M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 0 1-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8Z"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Gemma Chat
              </h1>
              <p className="mt-3 max-w-sm text-slate-500">
                Start a conversation with your local AI. Your data never leaves this machine.
              </p>
              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-md">
                {[
                  "Cuéntame un chiste de programadores",
                  "¿Cómo funciona un motor eléctrico?",
                  "Dame ideas para cenar sano",
                  "Escribe un saludo en Python",
                ].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setPrompt(suggestion)}
                    className="rounded-xl border border-slate-100 bg-white p-3 text-left text-xs font-medium text-slate-600 transition-all hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {messages.map((message, i) => (
                <div
                  key={i}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-5 py-3 text-sm shadow-sm ${
                      message.role === "user"
                        ? "bg-indigo-600 text-white rounded-tr-none"
                        : "bg-white text-slate-800 border border-slate-100 rounded-tl-none"
                    }`}
                  >
                    {message.role === "assistant" && (
                      <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-indigo-500">
                        Gemma
                      </div>
                    )}
                    <div className="whitespace-pre-wrap leading-relaxed">
                      {message.content}
                    </div>
                  </div>
                </div>
              ))}
            </>
          )}
          {isPending && messages.at(-1)?.role === "user" && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-none px-5 py-3 shadow-sm">
                <div className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-slate-100 bg-white/80 backdrop-blur-md pb-10 pt-4 px-4">
        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl">
          <fieldset className="relative flex items-center">
            <input
              autoFocus
              placeholder="Ask anything to Gemma..."
              required
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="block w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-4 pr-16 text-sm outline-none transition-all focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/5 disabled:opacity-50"
              disabled={isPending}
            />
            <button
              className="absolute right-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white transition-all hover:bg-indigo-700 active:scale-95 disabled:opacity-50"
              type="submit"
              disabled={isPending || !prompt.trim()}
            >
              {isPending ? "..." : "Send"}
            </button>
          </fieldset>
          <p className="mt-2 text-center text-[10px] text-slate-400">
            Powered by Local ML Studio &bull; {process.env.AI_MODEL}
          </p>
        </form>
      </div>
    </>
  );
}
