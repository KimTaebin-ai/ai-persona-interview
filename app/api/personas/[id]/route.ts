import { deletePersona } from "@/lib/store";

export const runtime = "nodejs";

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  // 시드 페르소나는 파일에 없으므로 deletePersona 가 무해하게 통과한다.
  await deletePersona(params.id);
  return Response.json({ ok: true });
}
