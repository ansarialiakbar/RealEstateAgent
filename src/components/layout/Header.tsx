import Link from "next/link";
import { Building2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactButtons } from "./ContactButtons";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/95 shadow-[0_1px_2px_rgba(31,32,30,0.06)]">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2.5 text-ink transition-colors hover:text-bronze-dark"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-border-strong bg-surface text-bronze-dark">
            <Building2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-lg font-medium text-ink">
              {siteConfig.brandName}
            </span>
            <span className="text-[11px] text-ink-muted">
              {siteConfig.projectName} · {siteConfig.city}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink transition-colors hover:bg-surface-muted"
          >
            Home
          </Link>
          <Link
            href="/#residences"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            Residences
          </Link>
          <Link
            href="/#overview"
            className="inline-flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink"
          >
            Overview
          </Link>
        </nav>

        <div className="hidden sm:block">
          <ContactButtons compact showConfigNote={false} />
        </div>
      </div>
    </header>
  );
}
