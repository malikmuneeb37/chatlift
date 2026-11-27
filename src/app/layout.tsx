import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ServiceWorker from "@/components/ServiceWorker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ChatLift — Take Your AI Conversation Anywhere",
    template: "%s | ChatLift",
  },
  description:
    "Paste any ChatGPT, Claude, DeepSeek or Gemini conversation and get a clean summary, structured Markdown/JSON export, or a continue-file to switch AI assistants without losing context. 100% free, in-browser, no uploads.",
  keywords: [
    "chat summary",
    "conversation export",
    "chatgpt export",
    "claude export",
    "deepseek export",
    "gemini export",
    "continue conversation",
    "ai chat summary",
    "switch ai assistant",
    "export chat history",
    "chat to markdown",
  ],
  authors: [{ name: "ChatLift" }],
  openGraph: {
    title: "ChatLift — Take Your AI Conversation Anywhere",
    description:
      "Summarize, export & continue ChatGPT, Claude, DeepSeek and Gemini chats. 100% free and private.",
    type: "website",
    siteName: "ChatLift",
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  metadataBase: new URL("https://chatlift.vercel.app"),
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <ServiceWorker />
      </body>
    </html>
  );
}