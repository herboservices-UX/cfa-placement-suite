import type { Metadata } from "next";
import { LandingPageShell } from "@/components/LandingPageShell";
import { PROFILES } from "@/data/landingData";

export const metadata: Metadata = {
  title: "Alexandre Herbin — Relations Entreprises, Alternance & Outils CFA",
  description:
    "Alexandre Herbin — Chargé / Responsable Alternance, Admissions & Relations Entreprises. Présentation des plateformes alex.io et Joe à destination des CFA et écoles.",
};

export default function HomePage() {
  return <LandingPageShell profile={PROFILES.alexandre} />;
}
