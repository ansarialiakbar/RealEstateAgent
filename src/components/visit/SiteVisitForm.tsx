"use client";

import { useState } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { buildWhatsappHref, siteConfig } from "@/config/site";

interface SiteVisitFormProps {
  listingTitle: string;
}

const TIME_SLOTS = [
  "Morning (10:00 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 4:00 PM)",
  "Evening (4:00 PM – 7:00 PM)",
] as const;

export function SiteVisitForm({ listingTitle }: SiteVisitFormProps) {
  const [name, setName] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [timeSlot, setTimeSlot] = useState<string>(TIME_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const whatsappHref = preparedMessage
    ? buildWhatsappHref(preparedMessage)
    : null;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 2) {
      setError("Please enter your name (at least 2 characters).");
      setPreparedMessage(null);
      return;
    }

    if (!preferredDate) {
      setError("Please pick a preferred visit date.");
      setPreparedMessage(null);
      return;
    }

    setError(null);
    const lines = [
      `Site visit enquiry — ${siteConfig.projectName} (${siteConfig.city}) [DEMO]`,
      `Residence: ${listingTitle}`,
      `Name: ${trimmedName}`,
      `Preferred date: ${preferredDate}`,
      `Preferred time: ${timeSlot}`,
    ];
    if (notes.trim()) {
      lines.push(`Notes: ${notes.trim()}`);
    }
    setPreparedMessage(lines.join("\n"));
    setCopied(false);
  }

  async function handleCopy() {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="site-visit"
      aria-label="Schedule a sample site visit"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <h2 className="font-serif text-2xl font-medium text-ink">
        Book a site visit (sample)
      </h2>
      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
        Prepares a prefilled WhatsApp message. Nothing is sent automatically or
        stored on a server.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div>
          <label htmlFor="visit-name" className="block text-[13px] font-medium text-ink">
            Your name
          </label>
          <input
            id="visit-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Sample Visitor"
            autoComplete="name"
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="visit-date" className="block text-[13px] font-medium text-ink">
            Preferred date
          </label>
          <input
            id="visit-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base text-ink"
          />
        </div>

        <div>
          <label htmlFor="visit-slot" className="block text-[13px] font-medium text-ink">
            Preferred time
          </label>
          <select
            id="visit-slot"
            value={timeSlot}
            onChange={(e) => setTimeSlot(e.target.value)}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base text-ink"
          >
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="visit-notes" className="block text-[13px] font-medium text-ink">
            Notes (optional)
          </label>
          <textarea
            id="visit-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any questions about floor plan or parking"
            className="mt-1.5 w-full rounded-md border border-border-strong bg-surface px-3 py-2.5 text-base text-ink"
          />
        </div>

        {error && (
          <p role="alert" className="text-[13px] font-medium text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-brass px-4 text-base font-medium text-deep transition-colors hover:bg-brass-hover"
        >
          Prepare WhatsApp message
        </button>
      </form>

      {preparedMessage && (
        <div className="mt-5 space-y-3 rounded-md border border-deep bg-surface-muted p-4">
          <p className="text-[13px] font-medium text-ink">
            Ready to review (not sent automatically):
          </p>
          <pre className="whitespace-pre-wrap rounded-md border border-border bg-surface p-3 font-sans text-[13px] leading-relaxed text-ink">
            {preparedMessage}
          </pre>

          <div className="flex flex-col gap-2">
            {whatsappHref ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-whatsapp bg-whatsapp px-4 text-sm font-medium text-white transition-colors hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Open WhatsApp</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="inline-flex min-h-[44px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-medium text-ink-muted"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                <span>Open WhatsApp (not configured)</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-deep bg-surface px-4 text-sm font-medium text-deep transition-colors hover:bg-bg"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copied message</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                  <span>Copy message</span>
                </>
              )}
            </button>
          </div>

          {!whatsappHref && (
            <p className="text-[13px] text-ink-muted">
              Demo number not configured. Set{" "}
              <code className="font-mono text-[13px] text-ink">
                NEXT_PUBLIC_WHATSAPP_NUMBER
              </code>{" "}
              in your environment to enable the WhatsApp link.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
