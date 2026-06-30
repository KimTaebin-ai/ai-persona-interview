"use client";

import { useRef, useState, useEffect } from "react";
import type { Persona, ChatMessage } from "@/lib/types";
import QuestionBankDrawer from "./QuestionBankDrawer";
import InsightReport from "./InsightReport";

function nowTs() {
  return new Date().toISOString();
}

export default function InterviewChat({ persona }: { persona: Persona }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [showInsight, setShowInsight] = useState(false);
  const [coachFeedback, setCoachFeedback] = useState<string | null>(null);
  const [coaching, setCoaching] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, streaming]);

  function insertQuestion(text: string) {
    setInput((prev) => (prev ? prev + " " + text : text));
    inputRef.current?.focus();
  }

  // §6.4 질문 코치 — 보내기 전 검열
  async function coach() {
    const q = input.trim();
    if (!q || coaching) return;
    setCoaching(true);
    setCoachFeedback(null);
    try {
      const res = await fetch("/api/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "점검 실패");
      setCoachFeedback(data.feedback);
    } catch (e) {
      setCoachFeedback(`[오류] ${e instanceof Error ? e.message : "점검 실패"}`);
    } finally {
      setCoaching(false);
    }
  }

  async function send() {
    const trimmed = input.trim();
    if (!trimmed || streaming) return;

    const userMsg: ChatMessage = {
      role: "user",
      content: trimmed,
      ts: nowTs(),
    };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput("");
    setCoachFeedback(null);
    setStreaming(true);

    // assistant placeholder
    setMessages((m) => [...m, { role: "assistant", content: "", ts: nowTs() }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ persona, messages: nextMessages }),
      });

      if (!res.ok || !res.body) {
        const errText = await res.text().catch(() => "");
        throw new Error(errText || `요청 실패 (${res.status})`);
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let acc = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = {
            ...copy[copy.length - 1],
            content: acc,
          };
          return copy;
        });
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "알 수 없는 오류";
      setMessages((m) => {
        const copy = [...m];
        copy[copy.length - 1] = {
          ...copy[copy.length - 1],
          content: `[오류] ${msg}`,
        };
        return copy;
      });
    } finally {
      setStreaming(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  const canEnd = messages.some((m) => m.role === "user") && !streaming;

  return (
    <div className="flex h-full flex-col">
      {/* 상단 바: 인터뷰 종료 → 인사이트 */}
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
        <span className="text-sm font-semibold text-slate-300">
          {persona.name} 와 인터뷰 중
        </span>
        <button
          onClick={() => setShowInsight(true)}
          disabled={!canEnd}
          className="rounded-lg border border-emerald-500/40 px-3 py-1.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          인터뷰 종료 → 인사이트 받기
        </button>
      </div>

      {/* 메시지 영역 */}
      <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.length === 0 && (
          <div className="mx-auto mt-10 max-w-md text-center text-sm text-slate-500">
            {persona.name} 와의 인터뷰를 시작하세요. 아래 질문 은행을 활용하거나,
            과거의 구체적 경험을 묻는 질문으로 넓게 시작해보세요.
          </div>
        )}
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex ${
              m.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[80%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                m.role === "user"
                  ? "bg-sky-600 text-white"
                  : "bg-slate-800 text-slate-100"
              }`}
            >
              {m.content ||
                (streaming && i === messages.length - 1 ? "…" : "")}
            </div>
          </div>
        ))}
      </div>

      {/* 질문 은행 드로어 + 드릴 힌트 */}
      <QuestionBankDrawer onInsert={insertQuestion} />

      {/* 입력창 */}
      <div className="border-t border-slate-700 p-3">
        {/* §6.4 질문 코치 피드백 */}
        {coachFeedback && (
          <div className="mb-2 whitespace-pre-wrap rounded-lg border border-violet-500/40 bg-violet-500/10 px-3 py-2 text-xs text-violet-100">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-semibold text-violet-300">질문 코치</span>
              <button
                onClick={() => setCoachFeedback(null)}
                className="text-violet-300/70 hover:text-violet-200"
              >
                ✕
              </button>
            </div>
            {coachFeedback}
          </div>
        )}
        <div className="flex items-end gap-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            rows={2}
            placeholder="질문을 입력하세요 (Enter 전송, Shift+Enter 줄바꿈)"
            className="flex-1 resize-none rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
          <div className="flex flex-col gap-2">
            <button
              onClick={coach}
              disabled={coaching || !input.trim()}
              title="보내기 전에 유도성/편향인지 점검"
              className="rounded-lg border border-violet-500/50 px-3 py-2 text-sm font-semibold text-violet-300 hover:bg-violet-500/10 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {coaching ? "점검 중…" : "질문 점검"}
            </button>
            <button
              onClick={send}
              disabled={streaming || !input.trim()}
              className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40"
            >
              {streaming ? "응답 중…" : "전송"}
            </button>
          </div>
        </div>
      </div>

      {showInsight && (
        <InsightReport
          messages={messages}
          personaName={persona.name}
          onClose={() => setShowInsight(false)}
        />
      )}
    </div>
  );
}
