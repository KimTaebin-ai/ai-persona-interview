import { getAnthropic, MODEL } from "@/lib/anthropic";
import { buildPersonaSystemPrompt } from "@/lib/prompts";
import type { Persona, ChatMessage } from "@/lib/types";

export const runtime = "nodejs";

type ChatRequest = {
  persona: Persona;
  messages: ChatMessage[];
};

export async function POST(req: Request) {
  let body: ChatRequest;
  try {
    body = (await req.json()) as ChatRequest;
  } catch {
    return new Response("Invalid JSON body", { status: 400 });
  }

  const { persona, messages } = body;
  if (!persona || !Array.isArray(messages)) {
    return new Response("persona 와 messages 가 필요합니다.", { status: 400 });
  }

  let client;
  try {
    client = getAnthropic();
  } catch (e) {
    return new Response((e as Error).message, { status: 500 });
  }

  const system = buildPersonaSystemPrompt(persona);
  const apiMessages = messages.map((m) => ({
    role: m.role,
    content: m.content,
  }));

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      try {
        const anthropicStream = client.messages.stream({
          model: MODEL,
          max_tokens: 1024,
          system,
          messages: apiMessages,
        });

        anthropicStream.on("text", (text) => {
          controller.enqueue(encoder.encode(text));
        });

        await anthropicStream.finalMessage();
        controller.close();
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "알 수 없는 오류가 발생했습니다.";
        // 스트림 도중 에러: 사용자에게 표시되도록 본문에 흘려보낸다.
        controller.enqueue(encoder.encode(`\n\n[오류] ${msg}`));
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
