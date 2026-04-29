"use client";

import { FormEvent, useState } from "react";
import { ChatCompletionStream } from "together-ai/lib/ChatCompletionStream";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "done">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus("pending");

    const res = await fetch("/api/answer", {
      method: "POST",
      body: JSON.stringify({ question }),
    });

    if (!res.body) return;

    ChatCompletionStream.fromReadableStream(res.body)
      .on("content", (delta) => setAnswer((text) => text + delta))
      .on("end", () => setStatus("done"));
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl grow flex-col px-4 py-12">
      {status === "idle" ? (
        <div className="flex grow flex-col justify-center animate-in fade-in zoom-in duration-700">
          <div className="mb-8 text-center">
            <div className="mx-auto mb-6 flex w-fit rounded-3xl bg-indigo-50 p-4 text-indigo-600">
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
                  d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
                />
              </svg>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              How can I help you today?
            </h1>
            <p className="mt-4 text-slate-500">
              Ask any question to your local <span className="font-semibold text-indigo-600">Gemma</span> model.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="relative flex items-center">
            <input
              placeholder="Type your question here..."
              autoFocus
              name="prompt"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="block w-full rounded-2xl border border-slate-200 bg-white p-5 pr-16 text-lg shadow-xl shadow-indigo-500/5 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/5"
            />
            <button
              className="absolute right-3 rounded-xl bg-indigo-600 px-5 py-2.5 font-semibold text-white transition-all hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-500/20"
              type="submit"
            >
              Ask
            </button>
          </form>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {["Explícame la fotosíntesis", "Escribe un poema corto", "¿Qué es el interés compuesto?"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setQuestion(suggestion)}
                className="rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-10 flex items-start justify-between gap-4 border-b border-slate-100 pb-8">
            <h2 className="text-2xl font-semibold text-slate-900 leading-tight">
              {question}
            </h2>
            <button
              className="shrink-0 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 disabled:opacity-50"
              disabled={status === "pending"}
              onClick={() => {
                setQuestion("");
                setAnswer("");
                setStatus("idle");
              }}
            >
              New Question
            </button>
          </div>

          <div className="relative rounded-3xl bg-white p-8 border border-slate-100 shadow-sm min-h-[200px]">
            {status === "pending" && !answer && (
              <div className="flex items-center gap-2 text-indigo-600 font-medium animate-pulse">
                 <span className="w-2 h-2 bg-indigo-600 rounded-full" />
                 Gemma is thinking...
              </div>
            )}
            <p className="whitespace-pre-wrap leading-relaxed text-slate-700 text-lg">
              {answer}
            </p>
            {status === "done" && (
              <div className="mt-8 flex justify-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-300">
                  Response Complete
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
