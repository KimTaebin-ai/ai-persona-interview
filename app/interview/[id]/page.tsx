import Link from "next/link";
import { notFound } from "next/navigation";
import { getPersona } from "@/lib/store";
import PersonaCard from "@/components/PersonaCard";
import InterviewChat from "@/components/InterviewChat";

export const dynamic = "force-dynamic";

// §4-2 Interview Chat — 좌측 페르소나 카드, 우측 채팅
export default async function InterviewPage({
  params,
}: {
  params: { id: string };
}) {
  const persona = await getPersona(params.id);
  if (!persona) notFound();

  return (
    <main className="flex h-full">
      <aside className="hidden w-80 shrink-0 overflow-y-auto border-r border-slate-800 p-4 md:block">
        <Link href="/" className="text-xs text-slate-500 hover:text-slate-300">
          ← 라이브러리로
        </Link>
        <div className="mb-3 mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          인터뷰 대상
        </div>
        <PersonaCard persona={persona} />
      </aside>
      <section className="flex-1 overflow-hidden">
        <InterviewChat persona={persona} />
      </section>
    </main>
  );
}
