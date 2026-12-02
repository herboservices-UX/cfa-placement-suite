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
  title: "Alexandre Herbin — Alternance, Relations Entreprises & Outils CFA",
  description:
    "Présentation d'alex.io et Joe : deux plateformes en production dédiées à l'acquisition d'entreprises partenaires et à la standardisation des CV pour les CFA et écoles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#060709] text-[#F4F6F9]">
        {children}
      </body>
    </html>
  );
}
