"use client";

import "./globals.css";
import dynamic from "next/dynamic";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const GlowCursor = dynamic(() => import("../components/GlowCursor"), {
  ssr: false,
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-black overflow-x-hidden">
        <GlowCursor />

        <Header />

        <main className="pt-[90px]">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}