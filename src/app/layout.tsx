import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Toaster } from "react-hot-toast";
import { NextIntlClientProvider } from "next-intl";
import { TanstackProvider } from "@/lib/tanstack/provider";
import { SocketProvider } from "@/contexts/SocketContext";
import { PostHogProvider } from "@/components/hoc/PostHogProvider";
import { PostHogPageView } from "@/components/hoc/PostHogPageView";
import { PostHogIdentify } from "@/components/hoc/PostHogIdentify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Application Izzzi",
  description: "La meilleure plateforme poue collecter les retours étudiants.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr-FR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        suppressHydrationWarning
      >
        <PostHogProvider>
          <PostHogPageView />
          <TanstackProvider>
            <PostHogIdentify />
            <SocketProvider>
              <NextIntlClientProvider>{children}</NextIntlClientProvider>
            </SocketProvider>
          </TanstackProvider>
        </PostHogProvider>
        <Toaster />
      </body>
    </html>
  );
}
