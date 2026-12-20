import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { PrakritiProvider } from "@/lib/prakriti_context";
import { LogsProvider } from "@/lib/log_context";
import { StatusProvider } from "@/lib/status_context";

import "@fontsource/lora/400.css";
import "@fontsource/lora/600.css";

import "@fontsource/noto-serif-devanagari/400.css";
import "@fontsource/noto-serif-devanagari/600.css";

const bricloage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gufa",
  description: "My gufa",
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png"
  }
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricloage.variable} h-full antialiased`}
    >
      <body className="relative max-h-screen max-w-screen flex flex-col overflow-auto text-white bg-gray-900 gap-2 font-bricolage-grotesque">

      <StatusProvider>
        <Navbar />
        <div className="flex-1 px-2">
        <PrakritiProvider>
          <LogsProvider>
              {children}
          </LogsProvider>
        </PrakritiProvider>
        </div>
      </StatusProvider>
      </body>
    </html>
  );
}
