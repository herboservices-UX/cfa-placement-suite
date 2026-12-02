"use client";

import { useState } from "react";
import { Check, Copy, Mail, Phone } from "lucide-react";

interface ContactActionsProps {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  primaryLabel: string;
  compact?: boolean;
}

export function ContactActions({
  phoneDisplay,
  phoneHref,
  email,
  primaryLabel,
  compact = false,
}: ContactActionsProps) {
  const [copiedField, setCopiedField] = useState<"phone" | "email" | null>(
    null
  );

  const handleCopy = async (value: string, field: "phone" | "email") => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={phoneHref}
          className="inline-flex items-center gap-2.5 bg-white px-5 py-3 text-sm font-medium text-[#060709] transition-colors hover:bg-sky-100"
        >
          <Phone className="h-4 w-4" strokeWidth={1.75} />
          <span>
            {primaryLabel} — {phoneDisplay}
          </span>
        </a>

        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-2.5 border border-white/20 bg-[#0B0D12] px-5 py-3 text-sm font-medium text-[#F4F6F9] transition-colors hover:border-white/40 hover:bg-[#11151D]"
        >
          <Mail className="h-4 w-4 text-sky-400" strokeWidth={1.75} />
          <span>{email}</span>
        </a>
      </div>

      {!compact && (
        <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[#636D7E]">
          <button
            type="button"
            onClick={() => handleCopy(phoneDisplay.replace(/\s+/g, ""), "phone")}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#9BA4B5]"
          >
            {copiedField === "phone" ? (
              <>
                <Check className="h-3 w-3 text-sky-400" />
                <span className="text-sky-400">Numéro copié</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copier le numéro</span>
              </>
            )}
          </button>

          <span className="text-white/15">|</span>

          <button
            type="button"
            onClick={() => handleCopy(email, "email")}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#9BA4B5]"
          >
            {copiedField === "email" ? (
              <>
                <Check className="h-3 w-3 text-sky-400" />
                <span className="text-sky-400">E-mail copié</span>
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                <span>Copier l&apos;e-mail</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
