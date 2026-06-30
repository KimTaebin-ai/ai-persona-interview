import { savePersona, listAllPersonas } from "@/lib/store";
import type { Persona } from "@/lib/types";

export const runtime = "nodejs";

export async function GET() {
  const personas = await listAllPersonas();
  return Response.json({ personas });
}

// 새 페르소나 저장(폼 제출). id/createdAt 은 서버에서 부여.
export async function POST(req: Request) {
  let body: Partial<Persona>;
  try {
    body = (await req.json()) as Partial<Persona>;
  } catch {
    return Response.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (!body.name || !body.role) {
    return Response.json(
      { error: "최소한 이름과 역할은 필요합니다." },
      { status: 400 }
    );
  }

  const persona: Persona = {
    id: body.id || `p-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: body.name,
    role: body.role,
    demographics: body.demographics || "",
    situation: body.situation || "",
    emotion: body.emotion || "",
    competingSolutions: body.competingSolutions || "",
    painPoints: body.painPoints || "",
    isAntiPersona: Boolean(body.isAntiPersona),
    sourceEmpathyMap: body.sourceEmpathyMap,
    createdAt: body.createdAt || new Date().toISOString(),
  };

  await savePersona(persona);
  return Response.json({ persona });
}
