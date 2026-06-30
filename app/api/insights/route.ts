import { completeText } from "@/lib/anthropic";
import { INSIGHT_SYSTEM } from "@/lib/prompts";
import { safeParseJson } from "@/lib/json";
import type { ChatMessage, Insight } from "@/lib/types";

export const runtime = "nodejs";

type InsightFields = Omit<Insight, "interviewId">;

// 녹취를 사람이 읽는 형태로 변환 (인터뷰어=나 / 페르소나)
function transcriptOf(messages: ChatMessage[], personaName: string): string {
  return messages
    .map((m) => `${m.role === "user" ? "인터뷰어" : personaName}: ${m.content}`)
    .join("\n");
}

// §6.3 인사이트 추출: 인터뷰 녹취 → 테마·모순·새제약·유도질문경고·미답질문
export async function POST(req: Request) {
  let body: { messages?: ChatMessage[]; personaName?: string };
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const messages = body.messages || [];
  if (messages.length === 0) {
    return Response.json(
      { error: "분석할 인터뷰 내용이 없습니다." },
      { status: 400 }
    );
  }

  const transcript = transcriptOf(messages, body.personaName || "페르소나");

  async function attempt(): Promise<InsightFields | null> {
    const raw = await completeText({
      system: INSIGHT_SYSTEM,
      user: transcript,
      maxTokens: 1500,
    });
    return safeParseJson<InsightFields>(raw);
  }

  try {
    let fields = await attempt();
    if (!fields) fields = await attempt(); // 1회 재시도 (§9)
    if (!fields) {
      return Response.json(
        { error: "인사이트 분석 결과를 파싱하지 못했습니다." },
        { status: 502 }
      );
    }
    // 누락 키 방어
    const insight: InsightFields = {
      themes: fields.themes || [],
      contradictions: fields.contradictions || [],
      newConstraints: fields.newConstraints || [],
      leadingQuestionWarnings: fields.leadingQuestionWarnings || [],
      openQuestions: fields.openQuestions || [],
    };
    return Response.json({ insight });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "분석 실패" },
      { status: 500 }
    );
  }
}
