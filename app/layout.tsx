import Script from "next/script";
import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const mono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  keywords: [
    "양자역학",
    "물리학 역사",
    "플랑크",
    "아인슈타인",
    "보어",
    "하이젠베르크",
    "슈뢰딩거",
    "불확정성 원리",
    "양자 얽힘",
    "표준 모형",
    "QED",
    "양자 컴퓨팅",
    "힉스 보손",
    "타임라인",
  ],
  authors: [{ name: "nalm" }],
  title: "양자역학 125년 타임라인",
  description: "1900년 플랑크의 에너지 양자화부터 2025년까지 양자역학의 125년 역사를 여덟 분야로 정리했습니다. 인물과 개념을 검색하고 주요 발견이 이어지는 흐름을 살펴보세요.",
  alternates: {
    canonical: "https://quantum-mechanics-timeline.vercel.app/",
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "nalm",
    url: "https://quantum-mechanics-timeline.vercel.app/",
    title: "양자역학 125년 타임라인",
    description: "1900년 플랑크의 에너지 양자화부터 2025년까지 양자역학의 125년 역사를 여덟 분야로 정리했습니다. 인물과 개념을 검색하고 주요 발견이 이어지는 흐름을 살펴보세요.",
    images: [{"url": "https://www.nalm.info/assets/work-og/quantum-timeline.png", "alt": "양자역학 125년 타임라인"}],
  },
  twitter: {
    card: "summary_large_image",
    title: "양자역학 125년 타임라인",
    description: "1900년 플랑크의 에너지 양자화부터 2025년까지 양자역학의 125년 역사를 여덟 분야로 정리했습니다. 인물과 개념을 검색하고 주요 발견이 이어지는 흐름을 살펴보세요.",
    images: ["https://www.nalm.info/assets/work-og/quantum-timeline.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={mono.variable}>
      <body>
        {/* Pretendard (한국어 본문) — CDN 로드, 실패 시 시스템 한글 폰트로 폴백 */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
          precedence="default"
        />
        {children}
      <Script src="/public-project-analytics.js" strategy="lazyOnload" /></body>
    </html>
  );
}
