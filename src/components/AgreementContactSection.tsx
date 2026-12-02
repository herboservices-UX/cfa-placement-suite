import { ProfileConfig } from "@/data/landingData";
import { ContactActions } from "./ContactActions";

interface AgreementContactSectionProps {
  profile: ProfileConfig;
}

export function AgreementContactSection({
  profile,
}: AgreementContactSectionProps) {
  return (
    <>
      <section
        id="accord"
        className="border-b border-white/[0.08] py-20 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
              {profile.agreementIndex}
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {profile.agreementHeading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9BA4B5] md:text-base">
              {profile.agreementLead}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {profile.agreementOptions.map((option) => (
              <div
                key={option.code}
                className="flex flex-col justify-between border border-white/[0.1] bg-[#0B0D12] p-6"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-sky-400">
                    {option.code}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-white">
                    {option.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5]">
                    {option.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-white/[0.06] pt-4 font-mono text-[11px] text-[#636D7E]">
                  Modalités ajustées sur échange direct
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="border border-white/[0.12] bg-[#0B0D12] p-8 md:p-12">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-sky-400">
                  05 // CONTACT DIRECT
                </p>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {profile.contactHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#9BA4B5]">
                  {profile.contactSubcopy}
                </p>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-white/[0.08] lg:pl-10">
                <div className="mb-5 font-mono text-xs text-[#636D7E]">
                  INTERLOCUTEUR : {profile.fullName.toUpperCase()}
                </div>
                <ContactActions
                  phoneDisplay={profile.phoneDisplay}
                  phoneHref={profile.phoneHref}
                  email={profile.email}
                  primaryLabel={profile.primaryCtaLabel}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
