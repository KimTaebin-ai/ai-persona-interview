import type { Persona } from "./types";

// §10 시드 데이터 — 미리 넣어둔 실제 케이스

// 시드 페르소나 "개발자 민준" (고객 가설)
export const MINJUN: Persona = {
  id: "seed-minjun",
  name: "민준",
  role: "30대 초, 5년차 백엔드 개발자 / 1인 인디 개발자",
  demographics:
    "도시 거주, 생산성 툴 월 결제에 익숙함(노션·GitHub Copilot 구독 중). 혼자 또는 소규모 팀으로 일함.",
  situation:
    "새 기능/아키텍처 설계를 시작하는데 '예전에 비슷한 결정을 어떻게 내렸더라'가 기억이 안 남.",
  emotion: "답답함, 약간의 무력감",
  competingSolutions:
    "Ctrl+F, 노션 전체검색, 안 되면 기억에 의존, 정 안 되면 처음부터 다시 고민, 가끔 ChatGPT에 맥락을 통째로 덤프.",
  painPoints:
    "검색은 파일을 찾아주지만 '왜 그렇게 결정했는지'는 안 나옴. ChatGPT는 대화가 길어지면 환각이 생기고 맥락을 잃음.",
  isAntiPersona: false,
  createdAt: "2026-01-01T00:00:00.000Z",
};

// 시드 anti-persona "기록 안 하는 동현" (내 메시지가 안 먹히는 걸 확인용)
export const DONGHYUN: Persona = {
  id: "seed-donghyun",
  name: "동현",
  role: "기록을 거의 안 하는 개발자",
  demographics: "도시 거주, 도구 구독에 보수적.",
  situation:
    "결정을 머릿속으로만 하고 거의 기록하지 않음. 과거 결정을 다시 찾을 일이 별로 없다고 느낌.",
  emotion: "무덤덤함, 별 불편 없음",
  competingSolutions: "기억. 정 안 되면 그냥 다시 판단함.",
  painPoints:
    "딱히 큰 고통을 못 느낌. 기록하는 것 자체가 더 귀찮다고 생각함.",
  isAntiPersona: true,
  createdAt: "2026-01-01T00:00:00.000Z",
};

export const SEED_PERSONAS: Persona[] = [MINJUN, DONGHYUN];
