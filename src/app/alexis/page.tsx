import type { Metadata } from "next";
import { LandingPageShell } from "@/components/LandingPageShell";
import { PROFILES } from "@/data/landingData";

export const metadata: Metadata = {
  title: "Alexis Menouret — Infrastructure de Placement CFA : alex.io & Joe",
  description:
    "Déploiement unifié d'alex.io (acquisition d'entreprises partenaires) et Joe (conciergerie de CV marque blanche) pour les CFA et écoles. Contact : Alexis Menouret.",
};

export default function AlexisPage() {
  return <LandingPageShell profile={PROFILES.alexis} />;
}
