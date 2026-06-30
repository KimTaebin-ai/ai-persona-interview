// §5 데이터 모델

export type Persona = {
  id: string;
  name: string;
  role: string; // "5년차 백엔드 개발자" 등
  demographics: string; // 나이·거주·소득 등 자유서술
  situation: string; // 트리거가 되는 현재 상황
  emotion: string; // 핵심 감정 (frustrated 등)
  competingSolutions: string; // 지금 쓰는 임시방편 (Ctrl+F, ChatGPT 덤프 등)
  painPoints: string; // 그게 왜 별로인지
  isAntiPersona: boolean; // 고객 아님 여부
  sourceEmpathyMap?: string; // 생성에 쓴 원본
  createdAt: string;
};

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  ts: string;
};

export type Interview = {
  id: string;
  personaId: string;
  messages: ChatMessage[];
  createdAt: string;
};

export type Insight = {
  interviewId: string;
  themes: string[]; // 반복된 패턴
  contradictions: string[]; // say vs do 모순
  newConstraints: string[]; // 내가 생각 못 한 제약
  leadingQuestionWarnings: string[]; // 내가 던진 유도/편향 질문
  openQuestions: string[]; // 아직 안 물어본 것
};
