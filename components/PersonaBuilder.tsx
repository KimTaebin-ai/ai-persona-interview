"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type Fields = {
  name: string;
  role: string;
  demographics: string;
  situation: string;
  emotion: string;
  competingSolutions: string;
  painPoints: string;
  isAntiPersona: boolean;
};

const EMPTY: Fields = {
  name: "",
  role: "",
  demographics: "",
  situation: "",
  emotion: "",
  competingSolutions: "",
  painPoints: "",
  isAntiPersona: false,
};

const TEXT_FIELDS: { key: keyof Fields; label: string; ph: string }[] = [
  { key: "name", label: "이름", ph: "민준" },
  { key: "role", label: "역할", ph: "5년차 백엔드 개발자" },
  { key: "demographics", label: "인구통계", ph: "도시 거주, 생산성 툴 월 결제 익숙" },
  { key: "situation", label: "현재 상황(트리거)", ph: "새 설계를 시작하는데 과거 결정이 기억 안 남" },
  { key: "emotion", label: "핵심 감정", ph: "답답함, 약간의 무력감" },
  { key: "competingSolutions", label: "지금 쓰는 임시방편", ph: "Ctrl+F, 노션 검색, ChatGPT 덤프" },
  { key: "painPoints", label: "그게 별로인 이유", ph: "왜 그렇게 결정했는지는 검색이 안 됨" },
];

export default function PersonaBuilder() {
  const router = useRouter();
  const [mode, setMode] = useState<"form" | "empathy">("form");
  const [empathyMap, setEmpathyMap] = useState("");
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((f) => ({ ...f, [key]: value }));
  }

  async function generate() {
    if (!empathyMap.trim()) return;
    setGenerating(true);
    setError(null);
    try {
      const res = await fetch("/api/personas/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ empathyMap }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "생성 실패");
      setFields((f) => ({ ...f, ...data.fields }));
      setMode("form"); // 생성 결과를 폼에서 검토·수정
    } catch (e) {
      setError(e instanceof Error ? e.message : "생성 실패");
    } finally {
      setGenerating(false);
    }
  }

  async function save() {
    if (!fields.name.trim() || !fields.role.trim()) {
      setError("최소한 이름과 역할은 채워주세요.");
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/personas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...fields,
          sourceEmpathyMap: empathyMap || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");
      router.push(`/interview/${data.persona.id}`);
    } catch (e) {
      setError(e instanceof Error ? e.message : "저장 실패");
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      {/* 모드 토글 */}
      <div className="inline-flex rounded-lg border border-slate-700 p-1 text-sm">
        <button
          onClick={() => setMode("form")}
          className={`rounded-md px-3 py-1.5 ${
            mode === "form" ? "bg-sky-600 text-white" : "text-slate-400"
          }`}
        >
          직접 입력
        </button>
        <button
          onClick={() => setMode("empathy")}
          className={`rounded-md px-3 py-1.5 ${
            mode === "empathy" ? "bg-sky-600 text-white" : "text-slate-400"
          }`}
        >
          공감 지도로 자동 생성
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
          {error}
        </div>
      )}

      {mode === "empathy" && (
        <div className="space-y-3">
          <label className="block text-sm font-semibold text-slate-300">
            공감 지도 / 문제 진술 / ICP 붙여넣기
          </label>
          <textarea
            value={empathyMap}
            onChange={(e) => setEmpathyMap(e.target.value)}
            rows={8}
            placeholder="고객이 무엇을 보고/듣고/생각하고/느끼는지, 어떤 고통과 기대가 있는지 자유롭게 붙여넣으세요."
            className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
          />
          <button
            onClick={generate}
            disabled={generating || !empathyMap.trim()}
            className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            {generating ? "생성 중…" : "페르소나 생성 → 폼으로"}
          </button>
        </div>
      )}

      {mode === "form" && (
        <div className="space-y-4">
          {TEXT_FIELDS.map((f) => (
            <div key={f.key}>
              <label className="mb-1 block text-sm font-semibold text-slate-300">
                {f.label}
              </label>
              {f.key === "name" || f.key === "role" || f.key === "emotion" ? (
                <input
                  value={fields[f.key] as string}
                  onChange={(e) => update(f.key, e.target.value)}
                  placeholder={f.ph}
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              ) : (
                <textarea
                  value={fields[f.key] as string}
                  onChange={(e) => update(f.key, e.target.value)}
                  placeholder={f.ph}
                  rows={2}
                  className="w-full resize-y rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              )}
            </div>
          ))}

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              checked={fields.isAntiPersona}
              onChange={(e) => update("isAntiPersona", e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-800"
            />
            이 사람은 <span className="font-semibold">anti-persona</span> 다 (고객이
            아님 — 이 문제를 별로 안 느낌)
          </label>

          <button
            onClick={save}
            disabled={saving}
            className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-500 disabled:opacity-40"
          >
            {saving ? "저장 중…" : "저장하고 인터뷰 시작"}
          </button>
        </div>
      )}
    </div>
  );
}
