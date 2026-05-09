import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "泡泡窝宠物洗护",
  description: "泡泡窝宠物洗护单页面官网，提供宠物洗护、美容造型、护理套餐与在线预约。"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
