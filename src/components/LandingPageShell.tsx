import { ProfileConfig } from "@/data/landingData";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { PlatformShowcase } from "./PlatformShowcase";
import { CapabilitySection } from "./CapabilitySection";
import { AgreementContactSection } from "./AgreementContactSection";

interface LandingPageShellProps {
  profile: ProfileConfig;
}

export function LandingPageShell({ profile }: LandingPageShellProps) {
  return (
    <div className="relative min-h-screen bg-[#060709] text-[#F4F6F9]">
      <div
        aria-hidden="true"
        className="bg-arch-grid pointer-events-none fixed inset-0 z-0 opacity-80"
      />
      <div
        aria-hidden="true"
        className="bg-top-glow pointer-events-none fixed inset-0 z-0"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar profile={profile} />
        <main className="flex-1">
          <HeroSection profile={profile} />
          <PlatformShowcase profile={profile} />
          <CapabilitySection profile={profile} />
          <AgreementContactSection profile={profile} />
        </main>

        <footer className="border-t border-white/[0.08] bg-[#060709] py-8">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-6 font-mono text-[11px] text-[#636D7E] sm:flex-row sm:items-center">
            <div>
              {profile.fullName} — {profile.footerBrandLabel}
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <a
                href={profile.phoneHref}
                className="transition-colors hover:text-white"
              >
                {profile.phoneDisplay}
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-white"
              >
                {profile.email}
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
