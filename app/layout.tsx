
import type { Metadata } from "next";
import type { ReactNode } from "react";

import Header from "./components/Header/header";
import Footer from "./components/Footer/footer";

import "./globals.css";

export const metadata: Metadata = {
  title: "Low-key屋さん | Discover Japan's Hidden Food Gems",
  description:
    "日本の隠れた美味しいご飯屋さんや、知る人ぞ知る名店を紹介するグルメメディア。",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({
  children,
}: RootLayoutProps) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-white text-[#252525] antialiased">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
