import Image from "next/image";
import { ProfileConfig } from "@/data/landingData";
import { ContactActions } from "./ContactActions";

interface HeroSectionProps {
  profile: ProfileConfig;
}

export function HeroSection({ profile }: HeroSectionProps) {
  return (
    <section className="relative border-b border-white/[0.08]">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-12 md:pb-24 md:pt-16">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-white/[0.08] pb-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
              {profile.indexLabel}
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-white md:text-3xl">
              {profile.fullName}
            </p>
            <p className="mt-1 text-sm text-[#9BA4B5]">{profile.roleTitle}</p>
          </div>

          <div className="shrink-0 whitespace-nowrap font-mono text-xs text-[#636D7E] md:text-right">
            <div>DIRECT : {profile.phoneDisplay}</div>
            <div className="mt-0.5">{profile.email}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight text-white sm:text-4xl md:text-[44px]">
              {profile.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#9BA4B5] md:text-lg">
              {profile.subheadline}
            </p>

            <div className="mt-8">
              <ContactActions
                phoneDisplay={profile.phoneDisplay}
                phoneHref={profile.phoneHref}
                email={profile.email}
                primaryLabel={profile.primaryCtaLabel}
              />
            </div>

            <div className="mt-12 grid grid-cols-1 border border-white/[0.08] bg-[#0B0D12] sm:grid-cols-3">
              {profile.heroSpecs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`p-5 ${
                    index > 0
                      ? "border-t border-white/[0.08] sm:border-l sm:border-t-0"
                      : ""
                  }`}
                >
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#636D7E]">
                    {spec.label}
                  </div>
                  <div className="mt-2 text-base font-semibold text-white">
                    {spec.value}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9BA4B5]">
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/[0.12] bg-[#0B0D12] p-2">
              <div
                className={`relative aspect-[4/5] w-full overflow-hidden ${
                  profile.photoTone === "light-studio"
                    ? "bg-[#DCE3EC]"
                    : "bg-[#0B0D12]"
                }`}
              >
                <Image
                  src={profile.photoSrc}
                  alt={profile.photoAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className={`object-cover ${
                    profile.photoTone === "light-studio"
                      ? "object-top brightness-[0.94] contrast-[1.04]"
                      : "object-center"
                  }`}
                />
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 ${
                    profile.photoTone === "light-studio"
                      ? "bg-gradient-to-t from-[#060709]/80 via-[#060709]/10 to-[#060709]/25 shadow-[inset_0_0_48px_rgba(6,7,9,0.28)]"
                      : "bg-gradient-to-t from-[#060709]/65 via-transparent to-transparent"
                  }`}
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] px-3 py-3">
                <div>
                  <div className="text-sm font-medium text-white">
                    {profile.fullName}
                  </div>
                  <div className="font-mono text-[11px] text-[#636D7E]">
                    {profile.mode === "alexandre"
                      ? "Relations Entreprises & Conception d'outils"
                      : "Partenariats CFA & Déploiement"}
                  </div>
                </div>
                <a
                  href="#plateformes"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-sky-400 transition-colors hover:text-white"
                >
                  Explorer
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
