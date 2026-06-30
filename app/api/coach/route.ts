import { completeText } from "@/lib/anthropic";
import { QUESTION_COACH_SYSTEM } from "@/lib/prompts";

export const runtime = "nodejs";

// §6.4 질문 코치 — 보내기 전 검열. 유도성/편향 판정 + Mom Test 형태 제안.
export async function POST(req: Request) {
  let question = "";
  try {
    const body = (await req.json()) as { question?: string };
    question = (body.question || "").trim();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!question) {
    return Response.json({ error: "점검할 질문이 없습니다." }, { status: 400 });
  }

  try {
    const feedback = await completeText({
      system: QUESTION_COACH_SYSTEM,
      user: question,
      maxTokens: 400,
    });
    return Response.json({ feedback });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "점검 실패" },
      { status: 500 }
    );
  }
}
