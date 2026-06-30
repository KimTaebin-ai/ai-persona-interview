import { completeText } from "@/lib/anthropic";
import { PERSONA_GEN_SYSTEM } from "@/lib/prompts";
import { safeParseJson } from "@/lib/json";

export const runtime = "nodejs";

// §6.1 페르소나 생성: 공감 지도 → Persona JSON 필드. 실패 시 1회 재시도.
type GenFields = {
  name: string;
  role: string;
  demographics: string;
  situation: string;
  emotion: string;
  competingSolutions: string;
  painPoints: string;
};

export async function POST(req: Request) {
  let empathyMap = "";
  try {
    const body = (await req.json()) as { empathyMap?: string };
    empathyMap = (body.empathyMap || "").trim();
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }
  if (!empathyMap) {
    return Response.json(
      { error: "공감 지도/메모를 입력하세요." },
      { status: 400 }
    );
  }

  async function attempt(): Promise<GenFields | null> {
    const raw = await completeText({
      system: PERSONA_GEN_SYSTEM,
      user: empathyMap,
      maxTokens: 1500,
    });
    return safeParseJson<GenFields>(raw);
  }

  try {
    let fields = await attempt();
    if (!fields) fields = await attempt(); // 1회 재시도 (§9)
    if (!fields) {
      return Response.json(
        { error: "페르소나 생성 결과를 파싱하지 못했습니다. 다시 시도하세요." },
        { status: 502 }
      );
    }
    return Response.json({ fields });
  } catch (e) {
    return Response.json(
      { error: e instanceof Error ? e.message : "생성 실패" },
      { status: 500 }
    );
  }
}
