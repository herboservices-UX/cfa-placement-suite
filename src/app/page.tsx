import type { Metadata } from "next";
import { LandingPageShell } from "@/components/LandingPageShell";
import { PROFILES } from "@/data/landingData";

export function generateMetadata(): Metadata {
  const isAlexisOnly = process.env.SITE_PROFILE === "alexis";

  if (isAlexisOnly) {
    return {
      title: "Alexis Menouret — Joe : Conciergerie CV & Placement CFA",
      description:
        "Déploiement de Joe pour les CFA et écoles : standardisation des CV aux couleurs de l'établissement, préparation des étudiants et books de promotion. Contact : Alexis Menouret.",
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
