import type { Metadata } from "next";
import { LandingPageShell } from "@/components/LandingPageShell";
import { PROFILES } from "@/data/landingData";

export function generateMetadata(): Metadata {
  const isAlexisOnly = process.env.SITE_PROFILE === "alexis";

  if (isAlexisOnly) {
    return {
      title: "Alexis Menouret — Infrastructure de Placement CFA : alex.io & Joe",
      description:
        "Déploiement unifié d'alex.io (acquisition d'entreprises partenaires) et Joe (conciergerie de CV marque blanche) pour les CFA et écoles. Contact : Alexis Menouret.",
    };
  }

  return {
    title: "Alexandre Herbin — Relations Entreprises, Alternance & Outils CFA",
    description:
      "Alexandre Herbin — Chargé / Responsable Alternance, Admissions & Relations Entreprises. Présentation des plateformes alex.io et Joe à destination des CFA et écoles.",
  };
}

export default function HomePage() {
  const isAlexisOnly = process.env.SITE_PROFILE === "alexis";
  const profile = isAlexisOnly ? PROFILES.alexis : PROFILES.alexandre;

  return <LandingPageShell profile={profile} />;
}
