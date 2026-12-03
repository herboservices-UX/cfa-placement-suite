"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, ChevronRight, Globe } from "lucide-react";
import { PLATFORMS, PlatformSpec, ProfileConfig } from "@/data/landingData";

function PlatformBlock({
  platform,
  positionIndex,
}: {
  platform: PlatformSpec;
  positionIndex: number;
}) {
  const [activeModuleId, setActiveModuleId] = useState(
    platform.modules[0].id
  );

  const activeModule =
    platform.modules.find((mod) => mod.id === activeModuleId) ??
    platform.modules[0];

  const sectionLabel = platform.index.replace(
    /^\d+\s*\/\//,
    `0${positionIndex + 1} //`
  );

  return (
    <div className="border border-white/[0.1] bg-[#0B0D12]">
      <div className="grid grid-cols-1 items-center gap-8 border-b border-white/[0.08] p-6 md:p-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
            {sectionLabel}
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-4">
            <h3 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">
              {platform.name}
            </h3>
            <span className="font-mono text-xs text-[#636D7E]">
              {platform.category}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5] md:text-base">
            {platform.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={platform.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-white px-4 py-2.5 text-xs font-medium text-[#060709] transition-colors hover:bg-sky-100"
            >
              <Globe className="h-3.5 w-3.5" strokeWidth={1.75} />
              <span>Accéder à {platform.domainLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>

            <span className="font-mono text-[11px] text-[#636D7E]">
              {platform.externalUrl}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          <a
            href={platform.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Aperçu et accès au site ${platform.externalUrl}`}
            className="group block border border-white/[0.12] bg-[#060709] transition-colors hover:border-sky-400/60"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0E1117] px-3.5 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <Globe
                  className="h-3.5 w-3.5 shrink-0 text-sky-400"
                  strokeWidth={1.75}
                />
                <span className="truncate font-mono text-[11px] text-[#D1D7E0] transition-colors group-hover:text-white">
                  {platform.externalUrl}
                </span>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-sky-400 transition-colors group-hover:text-white">
                <span>Ouvrir le site</span>
                <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#060709]">
              <Image
                src={platform.previewImageSrc}
                alt={platform.previewImageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 540px"
                className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
            </div>
          </a>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="border-b border-white/[0.08] lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="border-b border-white/[0.08] px-6 py-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#636D7E]">
              Intérêt concret pour votre établissement
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9BA4B5]">
              {platform.cfaBenefit}
            </p>
          </div>

          <div className="divide-y divide-white/[0.06]">
            {platform.modules.map((mod) => {
              const isSelected = mod.id === activeModule.id;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActiveModuleId(mod.id)}
                  className={`flex w-full items-center justify-between px-6 py-4 text-left transition-colors ${
                    isSelected
                      ? "bg-[#11151D] text-white"
                      : "bg-transparent text-[#9BA4B5] hover:bg-white/[0.02] hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-[11px] ${
                        isSelected ? "text-sky-400" : "text-[#636D7E]"
                      }`}
                    >
                      {mod.code}
                    </span>
                    <span className="text-sm font-medium">{mod.title}</span>
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected
                        ? "translate-x-0.5 text-sky-400"
                        : "text-[#636D7E]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="border-t border-white/[0.08] px-6 py-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#636D7E]">
              Bénéfices clés constatés
            </div>
            <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {platform.keyOutcomes.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-center gap-2 text-xs text-[#9BA4B5]"
                >
                  <span className="h-1 w-1 shrink-0 bg-sky-400" />
                  <span>{outcome}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-[#080A0E] p-6 md:p-8 lg:col-span-7">
          <div>
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                {activeModule.outcomeHeader}
              </span>
              <span className="font-mono text-[11px] text-[#636D7E]">
                ÉTAPE {activeModule.code}
              </span>
            </div>

            <h4 className="mt-6 text-xl font-semibold text-white">
              {activeModule.title}
            </h4>
            <p className="mt-2.5 text-sm leading-relaxed text-[#9BA4B5]">
              {activeModule.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {activeModule.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm text-[#D1D7E0]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                    strokeWidth={1.75}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 space-y-4">
            <div className="border border-white/[0.08] bg-[#0B0D12]">
              <div className="grid grid-cols-1 divide-y divide-white/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {activeModule.outcomes.map((item) => (
                  <div key={item.beneficiary} className="p-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#636D7E]">
                      {item.beneficiary}
                    </div>
                    <div className="mt-1.5 text-xs font-semibold text-sky-400">
                      {item.gain}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#D1D7E0]">
                      {item.impact}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-white/[0.08] bg-[#0B0D12] p-4">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#636D7E]">
                Parcours utilisateur en 4 temps
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {activeModule.journeySteps.map((step, idx) => (
                  <div
                    key={step}
                    className="border border-white/[0.06] bg-[#060709] px-3 py-2"
                  >
                    <div className="font-mono text-[10px] text-sky-400">
                      0{idx + 1}
                    </div>
                    <div className="mt-1 text-xs text-[#D1D7E0]">{step}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function PlatformShowcase({ profile }: { profile: ProfileConfig }) {
  const visiblePlatforms = PLATFORMS.filter((platform) =>
    profile.platformIds.includes(platform.id)
  );

  return (
    <section
      id="plateformes"
      className="border-b border-white/[0.08] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 max-w-3xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
            {profile.showcaseIndex}
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl md:text-4xl">
            {profile.showcaseHeading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#9BA4B5] md:text-base">
            {profile.showcaseIntro}
          </p>
        </div>

        <div className="space-y-12">
          {visiblePlatforms.map((platform, idx) => (
            <PlatformBlock
              key={platform.id}
              platform={platform}
              positionIndex={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
