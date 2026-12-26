import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsappHref, siteConfig } from "@/config/site";

interface ContactButtonsProps {
  message?: string;
  compact?: boolean;
  showConfigNote?: boolean;
}

export function ContactButtons({
  message = `Hello, I would like details about ${siteConfig.projectName} (${siteConfig.city}) — sample enquiry.`,
  compact = false,
  showConfigNote = true,
}: ContactButtonsProps) {
  const whatsappHref = buildWhatsappHref(message);
  const telHref = buildTelHref();

  const sizeClass = compact
    ? "min-h-[44px] px-3.5 py-2 text-sm"
    : "min-h-[44px] px-4 py-2.5 text-sm";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2.5">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-md bg-whatsapp font-medium text-white transition-colors hover:opacity-90 ${sizeClass}`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Demo WhatsApp number is not configured"
            className={`inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-muted font-medium text-ink-muted ${sizeClass}`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}

        {telHref ? (
          <a
            href={telHref}
            className={`inline-flex items-center justify-center gap-2 rounded-md border border-border-strong bg-surface font-medium text-ink transition-colors hover:bg-surface-muted ${sizeClass}`}
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Call</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            aria-disabled="true"
            title="Demo phone number is not configured"
            className={`inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-muted font-medium text-ink-muted ${sizeClass}`}
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Call</span>
          </button>
        )}
      </div>

      {showConfigNote && !whatsappHref && (
        <p className="text-xs text-ink-muted">
          Demo number not configured. Set <code className="font-mono text-[11px] text-ink">NEXT_PUBLIC_WHATSAPP_NUMBER</code> in your environment to enable WhatsApp.
        </p>
      )}
    </div>
  );
}
