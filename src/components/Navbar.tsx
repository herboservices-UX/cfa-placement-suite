import { Phone } from "lucide-react";
import { ProfileConfig } from "@/data/landingData";

interface NavbarProps {
  profile: ProfileConfig;
}

export function Navbar({ profile }: NavbarProps) {
  const agreementLabel =
    profile.mode === "alexandre" ? "Accord" : "Déploiement";

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#060709]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <div className="flex shrink-0 items-center gap-4">
          <div className="flex h-7 w-7 items-center justify-center border border-white/20 bg-white/[0.04] font-mono text-xs font-semibold tracking-wider text-white">
            {profile.mode === "alexandre" ? "AH" : "AM"}
          </div>
          <div className="flex flex-col">
            <span className="whitespace-nowrap text-sm font-medium tracking-tight text-white">
              {profile.fullName}
            </span>
            <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.16em] text-[#636D7E] sm:block">
              {profile.brandSublabel}
            </span>
          </div>
        </div>

        <nav className="hidden items-center gap-7 text-xs font-medium tracking-wide text-[#9BA4B5] lg:flex">
          <a
            href="#plateformes"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            {profile.navPlatformLabel}
          </a>
          <a
            href="#dispositif"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            {profile.navCapabilityLabel}
          </a>
          <a
            href="#accord"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            {agreementLabel}
          </a>
          <a
            href="#contact"
            className="whitespace-nowrap transition-colors hover:text-white"
          >
            Contact
          </a>
        </nav>

        <a
          href={profile.phoneHref}
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap border border-white/20 bg-white/[0.05] px-3.5 py-2 font-mono text-xs font-medium text-white transition-colors hover:border-sky-400/60 hover:bg-sky-400/10"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-sky-400" strokeWidth={1.75} />
          <span>{profile.navActionLabel}</span>
        </a>
      </div>
    </header>
  );
}
