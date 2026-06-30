"use client";

import { useEffect, useState } from "react";
import type { ChatMessage, Insight } from "@/lib/types";

type InsightFields = Omit<Insight, "interviewId">;

function Section({
  title,
  items,
  emphasis,
  emptyText,
}: {
  title: string;
  items: string[];
  emphasis?: boolean;
  emptyText: string;
}) {
  return (
    <div>
      <h3
        className={`mb-2 text-sm font-semibold ${
          emphasis ? "text-rose-300" : "text-sky-300"
        }`}
      >
        {title}
      </h3>
      {items.length === 0 ? (
        <p className="text-xs text-slate-500">{emptyText}</p>
      ) : (
        <ul className="space-y-1.5">
          {items.map((it, i) => (
            <li
              key={i}
              className={`rounded-md border px-3 py-2 text-sm ${
                emphasis
                  ? "border-rose-500/30 bg-rose-500/10 text-rose-100"
                  : "border-slate-700 bg-slate-800/40 text-slate-200"
              }`}
            >
              {it}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function InsightReport({
  messages,
  personaName,
  onClose,
}: {
  messages: ChatMessage[];
  personaName: string;
  onClose: () => void;
}) {
  const [insight, setInsight] = useState<InsightFields | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/insights", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages, personaName }),
        });
        const data = await res.json();
        if (cancelled) return;
        if (!res.ok) throw new Error(data.error || "분석 실패");
        setInsight(data.insight);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "분석 실패");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [messages, personaName]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-xl border border-slate-700 bg-slate-900 shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-700 px-5 py-3">
          <h2 className="text-lg font-bold text-white">인사이트 리포트</h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white"
            aria-label="닫기"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          <p className="rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
            이 리포트는 <b>녹취에 실제로 있는 내용만</b> 분석합니다. 지불의향·시장
            검증이 아니라, 내 질문을 다듬기 위한 거울입니다.
          </p>

          {loading && (
            <div className="py-10 text-center text-sm text-slate-400">
              인터뷰 녹취를 분석하는 중…
            </div>
          )}
          {error && (
            <div className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
              {error}
            </div>
          )}

          {insight && (
            <>
              <Section
                title="🔁 반복된 테마"
                items={insight.themes}
                emptyText="반복 패턴을 찾지 못했습니다."
              />
              <Section
                title="↔️ 모순 (말 vs 행동)"
                items={insight.contradictions}
                emptyText="뚜렷한 say-vs-do 모순이 없었습니다."
              />
              <Section
                title="🧩 새로 발견한 제약/맥락"
                items={insight.newConstraints}
                emptyText="새 제약이 드러나지 않았습니다 — 더 깊게 파보세요."
              />
              <Section
                title="⚠️ 유도질문 경고"
                items={insight.leadingQuestionWarnings}
                emphasis
                emptyText="유도·편향 질문은 발견되지 않았습니다. 잘하고 있어요."
              />
              <Section
                title="❓ 아직 안 물어본 것"
                items={insight.openQuestions}
                emptyText="추가로 검증할 열린 질문이 없습니다."
              />
            </>
          )}
        </div>

        <div className="border-t border-slate-700 px-5 py-3 text-right">
          <button
            onClick={onClose}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
          >
            인터뷰로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
