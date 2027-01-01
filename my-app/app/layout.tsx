import type { Metadata } from "next";
import { Suspense } from "react";
import { ThemeProvider } from "next-themes";

import { Bricolage_Grotesque, Anton } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/navigation/Navbar";
import BottomNav from "@/components/navigation/BottomNav";

import { PrakritiProvider } from "@/lib/prakriti_context";
import { LogsProvider } from "@/lib/log_context";
import { StatusProvider } from "@/lib/status_context";

import "@fontsource/lora/400.css";
import "@fontsource/lora/600.css";
import "@fontsource/noto-serif-devanagari/400.css";
import "@fontsource/noto-serif-devanagari/600.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Gufa",
  description: "My gufa",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bricolage.variable} ${anton.variable} antialiased`}
    >
      <body className="min-h-dvh bg-background font-sans">
        {/* Migrate retired preferences before next-themes reads storage. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try {
              if (localStorage.getItem("theme") === "dark") {
                localStorage.setItem("theme", "astral");
              }
            } catch {}`,
          }}
        />
        <ThemeProvider
          attribute="class"
          themes={["light", "astral"]}
          defaultTheme="astral"
          enableSystem={false}
          enableColorScheme={false}
          disableTransitionOnChange
        >
          <StatusProvider>
            <PrakritiProvider>
              <LogsProvider>
                <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col">
                  <Suspense fallback={<div className="h-[68px]" />}>
                    <Navbar />
                  </Suspense>
                  <main className="flex-1 pb-[calc(6rem+env(safe-area-inset-bottom))]">
                    {children}
                  </main>

                  <Suspense fallback={null}>
                    <BottomNav />
                  </Suspense>
                </div>
              </LogsProvider>
            </PrakritiProvider>
          </StatusProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
