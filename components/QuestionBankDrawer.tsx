"use client";

import { useState } from "react";
import { QUESTION_BANK, DRILL_HINTS } from "@/lib/questionBank";

// §10 질문 은행 드로어 + §7 드릴 힌트
export default function QuestionBankDrawer({
  onInsert,
}: {
  onInsert: (text: string) => void;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="border-t border-slate-700 bg-slate-900/40">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-slate-800/50"
      >
        <span>질문 은행 & 드릴 힌트</span>
        <span className="text-slate-500">{open ? "▾ 접기" : "▸ 펼치기"}</span>
      </button>

      {open && (
        <div className="grid gap-4 px-4 pb-4 md:grid-cols-2">
          {/* §7 The Drill */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              The Drill — 넓게 → 감정 → 모순
            </div>
            <ol className="space-y-1.5">
              {DRILL_HINTS.map((d) => (
                <li
                  key={d.step}
                  className="rounded-md border border-slate-700 bg-slate-800/40 px-3 py-2 text-xs text-slate-300"
                >
                  <span className="font-semibold text-sky-300">
                    {d.step}. {d.label}
                  </span>{" "}
                  — {d.hint}
                </li>
              ))}
            </ol>
          </div>

          {/* §10 질문 은행 */}
          <div>
            <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
              질문 은행 (클릭 → 입력창에 삽입)
            </div>
            <ul className="space-y-1.5">
              {QUESTION_BANK.map((q) => (
                <li key={q.id}>
                  <button
                    onClick={() => onInsert(q.text)}
                    className="w-full rounded-md border border-slate-700 bg-slate-800/40 px-3 py-2 text-left text-xs text-slate-200 hover:border-sky-500/50 hover:bg-slate-700/40"
                  >
                    <span className="font-semibold text-sky-300">
                      {q.category}
                    </span>
                    <div className="mt-0.5 text-slate-300">{q.text}</div>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
