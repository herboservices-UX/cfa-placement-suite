import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { LandingPageShell } from "@/components/LandingPageShell";
import { PROFILES } from "@/data/landingData";

export const metadata: Metadata = {
  title: "Alexis Menouret — Joe : Conciergerie CV & Placement CFA",
  description:
    "Déploiement de Joe pour les CFA et écoles : standardisation des CV aux couleurs de l'établissement, préparation des étudiants et books de promotion. Contact : Alexis Menouret.",
};

export default function AlexisPage() {
  const siteProfile = process.env.SITE_PROFILE;

  if (siteProfile === "alexis") {
    redirect("/");
  }

  if (siteProfile === "alexandre") {
    notFound();
  }

  return <LandingPageShell profile={PROFILES.alexis} />;
}
