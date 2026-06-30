import Link from "next/link";
import { getPersona } from "@/lib/store";
import PersonaCard from "@/components/PersonaCard";

export const dynamic = "force-dynamic";

// §4-5 / §1-4 다중 페르소나(고객 vs anti-persona) 나란히 비교
export default async function ComparePage({
  searchParams,
}: {
  searchParams: { ids?: string };
}) {
  const ids = (searchParams.ids || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const personas = (
    await Promise.all(ids.map((id) => getPersona(id)))
  ).filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="mx-auto max-w-6xl p-6">
      <Link href="/" className="text-xs text-slate-500 hover:text-slate-300">
        ← 라이브러리로
      </Link>
      <h1 className="mb-1 mt-2 text-xl font-bold text-white">페르소나 비교</h1>
      <p className="mb-6 text-sm text-slate-400">
        고객 가설과 anti-persona를 나란히 두고 보면, 내 메시지가 아무에게나
        먹힌다는 착각을 깰 수 있습니다 (§1-4).
      </p>

      {personas.length === 0 ? (
        <div className="rounded-lg border border-slate-700 p-8 text-center text-sm text-slate-400">
          비교할 페르소나를 찾지 못했습니다.{" "}
          <Link href="/" className="text-sky-400 hover:underline">
            라이브러리
          </Link>
          에서 2명 이상 선택하세요.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {personas.map((p) => (
            <div key={p.id} className="space-y-3">
              <PersonaCard persona={p} />
              <Link
                href={`/interview/${p.id}`}
                className="block rounded-lg bg-sky-600 px-3 py-1.5 text-center text-sm font-semibold text-white hover:bg-sky-500"
              >
                {p.name} 인터뷰 시작
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
