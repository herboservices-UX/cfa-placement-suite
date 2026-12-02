import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { PROFILES } from "@/data/landingData";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateMetadata(): Metadata {
  const siteProfile = process.env.SITE_PROFILE;
  if (siteProfile === "alexis") {
    return {
      title: `${PROFILES.alexis.fullName} — Infrastructure de Placement CFA : alex.io & Joe`,
      description:
        "Déploiement unifié d'alex.io (acquisition d'entreprises partenaires) et Joe (conciergerie de CV marque blanche) pour les CFA et écoles.",
    };
  }

  return {
    title: `${PROFILES.alexandre.fullName} — Alternance, Relations Entreprises & Outils CFA`,
    description:
      "Présentation d'alex.io et Joe : deux plateformes en production dédiées à l'acquisition d'entreprises partenaires et à la standardisation des CV pour les CFA et écoles.",
  };
}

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
