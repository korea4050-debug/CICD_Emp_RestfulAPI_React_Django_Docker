/**
 * 루트 레이아웃 (app/layout.tsx)
 * ==============================
 * - 모든 페이지가 공통으로 감싸지는 HTML 구조입니다. (html, body)
 * - 폰트(Geist)와 전역 CSS(globals.css)를 여기서 불러옵니다.
 * - children 에는 page.tsx 등 실제 페이지 내용이 들어갑니다.
 */
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "직원 관리",
  description: "직원 정보 등록·수정·삭제",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
