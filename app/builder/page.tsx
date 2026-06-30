import PersonaBuilder from "@/components/PersonaBuilder";

// §4-1 Persona Builder
export default function BuilderPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="mb-1 text-xl font-bold text-white">새 페르소나 만들기</h1>
      <p className="mb-6 text-sm text-slate-400">
        직접 폼을 채우거나, 공감 지도/메모를 붙여넣어 자동 생성한 뒤 다듬으세요.
      </p>
      <PersonaBuilder />
    </main>
  );
}
