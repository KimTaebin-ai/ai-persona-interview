// §1 가드레일 배너 — 상시 노출. 이 앱은 "질문 연습용"이지 "검증용"이 아니다.
export default function GuardrailBanner() {
  return (
    <div className="border-b border-amber-500/30 bg-amber-500/10 px-4 py-2 text-sm text-amber-200">
      <span className="font-semibold">⚠️ 이건 검증이 아니라 질문 연습입니다.</span>{" "}
      페르소나는 지불의향·시장크기·"살게요"를 검증해주지 않습니다 (Mirror, not
      Market). 좋은 질문엔 풍부하게, 유도·막연한 질문엔 모호하게 답합니다 — 여기서
      질문을 다듬은 뒤 진짜 고객 5명+에게 가세요.
    </div>
  );
}
