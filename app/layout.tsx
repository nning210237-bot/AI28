import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TeachFlow AI OSCE",
  description: "語言治療 OSCE AI 教學平台"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
