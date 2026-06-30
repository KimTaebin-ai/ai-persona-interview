import Anthropic from "@anthropic-ai/sdk";

// API 키는 .env.local 의 ANTHROPIC_API_KEY 에서만 읽는다. 하드코딩 금지.
export function getAnthropic(): Anthropic {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      "ANTHROPIC_API_KEY 가 설정되지 않았습니다. .env.example 을 복사해 .env.local 을 만들고 키를 넣으세요."
    );
  }
  return new Anthropic({ apiKey });
}

// 모델은 claude-sonnet-4-6 고정, 환경변수로 교체 가능 (§9)
export const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6";

// 스트리밍이 필요 없는 단발 호출(페르소나 생성·인사이트·질문코치)용 헬퍼.
// 응답 전체 텍스트를 반환한다.
export async function completeText(opts: {
  system: string;
  user: string;
  maxTokens?: number;
}): Promise<string> {
  const client = getAnthropic();
  const res = await client.messages.create({
    model: MODEL,
    max_tokens: opts.maxTokens ?? 1024,
    system: opts.system,
    messages: [{ role: "user", content: opts.user }],
  });
  return res.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("");
}
