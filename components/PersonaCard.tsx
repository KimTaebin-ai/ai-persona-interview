import type { Persona } from "@/lib/types";

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
        {label}
      </div>
      <div className="mt-0.5 text-sm text-slate-200">{value}</div>
    </div>
  );
}

export default function PersonaCard({ persona }: { persona: Persona }) {
  return (
    <div className="space-y-4 rounded-lg border border-slate-700 bg-slate-900/60 p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-white">{persona.name}</h2>
        {persona.isAntiPersona && (
          <span className="rounded-full bg-rose-500/20 px-2 py-0.5 text-xs font-semibold text-rose-300">
            anti-persona
          </span>
        )}
      </div>
      <Field label="역할" value={persona.role} />
      <Field label="인구통계" value={persona.demographics} />
      <Field label="현재 상황(트리거)" value={persona.situation} />
      <Field label="핵심 감정" value={persona.emotion} />
      <Field label="지금 쓰는 임시방편" value={persona.competingSolutions} />
      <Field label="그게 별로인 이유" value={persona.painPoints} />
    </div>
  );
}
