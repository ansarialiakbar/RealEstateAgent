import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsappHref, siteConfig } from "@/config/site";

interface ContactButtonsProps {
  message?: string;
  compact?: boolean;
  showConfigNote?: boolean;
  onDark?: boolean;
}

export function ContactButtons({
  message = `Hello, I would like details about ${siteConfig.projectName} (${siteConfig.city}) — sample enquiry.`,
  compact = false,
  showConfigNote = true,
  onDark = false,
}: ContactButtonsProps) {
  const whatsappHref = buildWhatsappHref(message);
  const telHref = buildTelHref();

  const sizeClass = compact
    ? "min-h-[44px] px-3.5 py-2 text-sm"
    : "min-h-[44px] px-4 py-2.5 text-sm";

  const waEnabledClass = onDark
    ? "border border-cream-on-deep bg-whatsapp text-white hover:opacity-90"
    : "border border-whatsapp bg-whatsapp text-white hover:opacity-90";

  const waDisabledClass = onDark
    ? "cursor-not-allowed border border-cream-on-deep bg-deep text-cream-on-deep opacity-85"
    : "cursor-not-allowed border border-border-strong bg-surface-muted text-ink-muted";

  const callEnabledClass = onDark
    ? "border border-cream-on-deep bg-deep text-cream-on-deep hover:bg-brass hover:border-brass hover:text-deep"
    : "border border-deep bg-surface text-deep hover:bg-surface-muted";

  const callDisabledClass = onDark
    ? "cursor-not-allowed border border-cream-on-deep bg-deep text-cream-on-deep opacity-85"
    : "cursor-not-allowed border border-border-strong bg-surface-muted text-ink-muted";

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2.5">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors ${waEnabledClass} ${sizeClass}`}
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
            className={`inline-flex items-center justify-center gap-2 rounded-md font-medium ${waDisabledClass} ${sizeClass}`}
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}

        {telHref ? (
          <a
            href={telHref}
            className={`inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors ${callEnabledClass} ${sizeClass}`}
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
            className={`inline-flex items-center justify-center gap-2 rounded-md font-medium ${callDisabledClass} ${sizeClass}`}
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Call</span>
          </button>
        )}
      </div>

      {showConfigNote && !whatsappHref && (
        <p className={`text-[13px] ${onDark ? "text-cream-on-deep" : "text-ink-muted"}`}>
          Demo number not configured. Set{" "}
          <code className={`font-mono text-[13px] ${onDark ? "text-brass" : "text-ink"}`}>
            NEXT_PUBLIC_WHATSAPP_NUMBER
          </code>{" "}
          in your environment to enable WhatsApp.
        </p>
      )}
    </div>
  );
}
