import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import GuardrailBanner from "@/components/GuardrailBanner";

export const metadata: Metadata = {
  title: "AI 페르소나 인터뷰 시뮬레이터",
  description: "고객 인터뷰 질문을 연습하는 도구 (검증용 아님)",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="flex min-h-screen flex-col antialiased">
        <header className="flex items-center justify-between border-b border-slate-800 px-4 py-2">
          <Link href="/" className="text-sm font-bold text-white">
            🪞 페르소나 인터뷰 시뮬레이터
          </Link>
          <nav className="flex gap-4 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">
              페르소나 라이브러리
            </Link>
            <Link href="/builder" className="hover:text-white">
              + 새 페르소나
            </Link>
          </nav>
        </header>
        {/* §1 가드레일 배너 — 상시 노출 */}
        <GuardrailBanner />
        <div className="flex-1 overflow-hidden">{children}</div>
      </body>
    </html>
  );
}
