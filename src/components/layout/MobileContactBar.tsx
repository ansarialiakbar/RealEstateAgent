import { MessageCircle, Phone } from "lucide-react";
import { buildTelHref, buildWhatsappHref, siteConfig } from "@/config/site";

export function MobileContactBar() {
  const whatsappHref = buildWhatsappHref(
    `Hello, I would like details about ${siteConfig.projectName} (${siteConfig.city}) — sample enquiry.`
  );
  const telHref = buildTelHref();

  return (
    <div
      aria-label="Quick contact actions"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface px-4 py-2.5 shadow-[0_-1px_2px_rgba(27,26,23,0.08)] sm:hidden"
    >
      <div className="grid grid-cols-2 gap-2.5">
        {whatsappHref ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-whatsapp bg-whatsapp px-3 text-sm font-medium text-white"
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
            className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-muted px-3 text-sm font-medium text-ink-muted"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp</span>
          </button>
        )}

        {telHref ? (
          <a
            href={telHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-deep bg-surface px-3 text-sm font-medium text-deep"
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
            className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border-strong bg-surface-muted px-3 text-sm font-medium text-ink-muted"
          >
            <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>Call</span>
          </button>
        )}
      </div>
    </div>
  );
}
