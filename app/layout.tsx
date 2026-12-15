import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Header from '@/components/Layout/Header'
import Footer from '@/components/Layout/Footer'
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "DEISI Shop",
    description: "Programming-inspired clothing and accessories."
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex flex-col h-dvh overflow-hidden">
        <Header/>
          <main className="flex-1 min-h-0 overflow-y-auto p-4">
            {children}
          </main>
        <Footer/>
      </body>
    </html>
  );
}
