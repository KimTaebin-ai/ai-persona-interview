import Link from "next/link";
import { listAllPersonas } from "@/lib/store";
import PersonaLibrary from "@/components/PersonaLibrary";

export const dynamic = "force-dynamic";

// §4-5 Persona Library — 시드 + 저장된 페르소나 목록
export default async function Home() {
  const personas = await listAllPersonas();

  return (
    <main className="mx-auto max-w-5xl p-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">페르소나 라이브러리</h1>
        <Link
          href="/builder"
          className="rounded-lg bg-sky-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-sky-500"
        >
          + 새 페르소나
        </Link>
      </div>
      <p className="mb-6 text-sm text-slate-400">
        인터뷰할 페르소나를 고르세요. 민준(고객 가설)과 동현(anti-persona)은 미리
        넣어둔 시드입니다.
      </p>
      <PersonaLibrary personas={personas} />
    </main>
  );
}
