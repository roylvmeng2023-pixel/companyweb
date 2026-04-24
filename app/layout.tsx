import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "津康财税 Jinkang Consulting",
  description: "顶尖财税咨询公司官网",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
