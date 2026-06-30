// §9 에러처리: 코드펜스 제거 후 안전 파싱.
export function safeParseJson<T>(raw: string): T | null {
  let text = raw.trim();
  // ```json ... ``` 또는 ``` ... ``` 코드펜스 제거
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/i);
  if (fence) text = fence[1].trim();
  // 앞뒤 잡텍스트가 있을 때 첫 { ~ 마지막 } 만 추출
  const first = text.indexOf("{");
  const last = text.lastIndexOf("}");
  if (first >= 0 && last > first) {
    text = text.slice(first, last + 1);
  }
  try {
    return JSON.parse(text) as T;
  } catch {
    return null;
  }
}
