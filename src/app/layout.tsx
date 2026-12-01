import { Suspense } from "react";
import Navbar from "@/components/layout/Navbar";
import { getKnowledgeObjects, getObjectUrl } from "@/lib/content";
import type { Metadata } from "next";
import "@fontsource-variable/inter";

import BackgroundGraph from "@/components/graph/BackgroundGraph";

import "./globals.css";

export const metadata: Metadata = {
  title: "Samuel Blasco",
  description:
    "Digital laboratory exploring artificial intelligence, computational social science and digital fabrication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="relative min-h-screen bg-[#FCFCFA] text-[#111827] overflow-x-hidden">
        {/* Permanent Knowledge Graph */}
        <BackgroundGraph />

        {/* Entire application */}
        <div className="relative z-10">
          <Suspense>
            <Navbar
              entries={getKnowledgeObjects().map((o) => ({
                id: o.id,
                href: getObjectUrl(o),
              }))}
            />
          </Suspense>
          {children}
        </div>
      </body>
    </html>
  );
}
