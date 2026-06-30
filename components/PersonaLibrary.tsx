"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Persona } from "@/lib/types";

function isSeed(p: Persona) {
  return p.id.startsWith("seed-");
}

export default function PersonaLibrary({
  personas,
}: {
  personas: Persona[];
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [selected, setSelected] = useState<string[]>([]);

  function toggleSelect(id: string) {
    setSelected((s) =>
      s.includes(id) ? s.filter((x) => x !== id) : [...s, id]
    );
  }

  function compare() {
    if (selected.length < 2) return;
    router.push(`/compare?ids=${selected.join(",")}`);
  }

  async function remove(p: Persona) {
    if (!confirm(`'${p.name}' 페르소나를 삭제할까요?`)) return;
    setBusy(p.id);
    try {
      await fetch(`/api/personas/${p.id}`, { method: "DELETE" });
      router.refresh();
    } finally {
      setBusy(null);
    }
  }

  if (personas.length === 0) {
    return (
      <div className="rounded-lg border border-slate-700 p-8 text-center text-sm text-slate-400">
        아직 페르소나가 없습니다.{" "}
        <Link href="/builder" className="text-sky-400 hover:underline">
          새 페르소나
        </Link>
        를 만들어보세요.
      </div>
    );
  }

  return (
    <>
      {/* 다중 페르소나 비교 바 */}
      <div className="mb-4 flex items-center gap-3 text-sm text-slate-400">
        <span>비교하려면 2명 이상 선택하세요.</span>
        <button
          onClick={compare}
          disabled={selected.length < 2}
          className="rounded-lg border border-slate-700 px-3 py-1.5 font-semibold text-slate-200 hover:border-sky-500/50 disabled:opacity-40"
        >
          선택한 {selected.length}명 비교하기
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {personas.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col rounded-lg border bg-slate-900/60 p-4 ${
              selected.includes(p.id)
                ? "border-sky-500"
                : "border-slate-700"
            }`}
          >
            <div className="mb-1 flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selected.includes(p.id)}
                  onChange={() => toggleSelect(p.id)}
                  className="h-4 w-4 rounded border-slate-600 bg-slate-800"
                />
                <h3 className="text-lg font-bold text-white">{p.name}</h3>
              </label>
              <div className="flex gap-1.5">
              {isSeed(p) && (
                <span className="rounded-full bg-slate-700/60 px-2 py-0.5 text-xs text-slate-300">
                  시드
                </span>
              )}
              {p.isAntiPersona && (
                <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-semibold text-rose-300">
                  anti
                </span>
              )}
            </div>
          </div>
          <div className="text-sm text-slate-300">{p.role}</div>
          <p className="mt-2 line-clamp-3 flex-1 text-xs text-slate-400">
            {p.situation}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <Link
              href={`/interview/${p.id}`}
              className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              인터뷰 시작
            </Link>
            {!isSeed(p) && (
              <button
                onClick={() => remove(p)}
                disabled={busy === p.id}
                className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-400 hover:border-rose-500/50 hover:text-rose-300 disabled:opacity-40"
              >
                삭제
              </button>
            )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
