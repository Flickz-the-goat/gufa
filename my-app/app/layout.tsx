import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const bricloage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gufa",
  description: "My gufa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bricloage.variable} h-full antialiased`}
    >
      <body className="max-h-screen max-w-screen flex flex-col overflow-hidden text-white bg-gray-900 gap-2 font-bricolage-grotesque">
      <Navbar />
      <div className="flex-1 px-2">
      {children}
      </div>
      </body>
    </html>
  );
}
