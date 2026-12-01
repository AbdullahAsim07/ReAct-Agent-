
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "ReAct AI Agent",
    template: "%s | ReAct AI Agent",
  },
  description:
    "An intelligent ReAct AI Agent powered by LangGraph, Groq, and Tavily. Think, Reason, Act, Observe.",
  applicationName: "ReAct AI Agent",
  keywords: [
    "ReAct AI Agent",
    "LangGraph",
    "Artificial Intelligence",
    "Groq",
    "Tavily",
    "AI Agent",
  ],
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
