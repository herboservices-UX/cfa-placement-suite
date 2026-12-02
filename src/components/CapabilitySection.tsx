import { ProfileConfig } from "@/data/landingData";

interface CapabilitySectionProps {
  profile: ProfileConfig;
}

export function CapabilitySection({ profile }: CapabilitySectionProps) {
  return (
    <section
      id="dispositif"
      className="border-b border-white/[0.08] bg-[#080A0E] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
              {profile.capabilityIndex}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {profile.capabilityHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9BA4B5] md:text-base">
              {profile.capabilityIntro}
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-white/[0.08] border border-white/[0.08] bg-[#0B0D12]">
              {profile.capabilityPoints.map((point) => (
                <div
                  key={point.index}
                  className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-12 sm:p-7"
                >
                  <div className="font-mono text-xs font-medium text-sky-400 sm:col-span-2">
                    {point.index}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-base font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9BA4B5]">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
