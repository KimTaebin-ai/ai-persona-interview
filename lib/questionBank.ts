// §10 질문 은행 (내 5개 베팅 = Day 2 검증 질문)

export type BankQuestion = {
  id: string;
  category: string;
  text: string;
};

export const QUESTION_BANK: BankQuestion[] = [
  {
    id: "q1",
    category: "검색 vs 맥락",
    text: "과거 기록을 다시 찾으려다 헤맨 적 있어요? 그때 못 찾은 게 '파일'이에요, 아니면 '왜 그렇게 했는지'예요?",
  },
  {
    id: "q2",
    category: "긴급성",
    text: "마지막으로 그것 때문에 시간 날린 게 언제예요?",
  },
  {
    id: "q3",
    category: "says vs does",
    text: "옛날 노션/옵시디언 기록 다시 본 적 있어요? 언제·왜요? 안 봤다면 왜 안 봤어요?",
  },
  {
    id: "q4",
    category: "진짜 job",
    text: "다시 찾고 싶을 때 주로 어떤 상황이에요 — 새 결정 직전? 회고? 인수인계?",
  },
  {
    id: "q5",
    category: "B2C vs B2B",
    text: "팀원이 나가면서 그 사람의 결정 맥락이 같이 사라져 곤란했던 적 있어요?",
  },
];

// §7 드릴 힌트 (The Drill — 넓게 → 감정 → 모순)
export type DrillHint = {
  step: number;
  label: string;
  hint: string;
};

export const DRILL_HINTS: DrillHint[] = [
  {
    step: 1,
    label: "넓게 시작",
    hint: '"마지막으로 ___했던 때를 말해줘" (과거의 구체적 경험)',
  },
  {
    step: 2,
    label: "감정 파기",
    hint: '"그때 \'___\'라고 했는데, 정확히 뭐가 그렇게 느끼게 했어?"',
  },
  {
    step: 3,
    label: "모순 테스트",
    hint: '"___ 원한다면서 실제론 ___했네, 그 결정 설명해줘" → 새 제약/인사이트를 끌어내기',
  },
];
