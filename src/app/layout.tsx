import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI食谱推荐 - 今天吃什么？",
  description: "AI食谱推荐助手 - 今天吃什么？AI帮你选！",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
