import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "헬로클린 | 입주청소 전문업체",
  description: "믿고 맡기는 입주청소 헬로클린. 실사장이 직접 시공, 투명한 견적, 꼼꼼한 마무리.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-surface-page">{children}</body>
    </html>
  );
}
