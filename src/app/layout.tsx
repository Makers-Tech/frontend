// src/app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Header } from "@/components/header";
import { ChatWidget } from "@/components/chat-widget";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Makers Tech",
  description: "Makers Tech ChatBot",
  icons: {
    icon: [{ url: "/makers.svg", type: "image/svg+xml" }],
    apple: [{ url: "/makers.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background`}
      >
        <Header />
        {/* Contenedor centrado + paddings + espacio vertical entre hijos */}
        <main className="container mx-auto px-4 sm:px-6 lg:px-8 pb-24">
          {children}
        </main>
        {/* pb-24 en <main> deja aire si el chat flota abajo a la derecha */}
        <ChatWidget />
      </body>
    </html>
  );
}
