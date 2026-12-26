"use client";

import { useMemo, useState } from "react";
import { calculateEmi } from "@/lib/emi";
import { formatInrExact, formatInrShort } from "@/lib/format";

interface EmiCalculatorProps {
  defaultPriceInr: number;
}

export function EmiCalculator({ defaultPriceInr }: EmiCalculatorProps) {
  const [priceInr, setPriceInr] = useState(defaultPriceInr);
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(8.75);
  const [tenureYears, setTenureYears] = useState(20);

  const result = useMemo(
    () => calculateEmi(priceInr, downPaymentPct, interestRate, tenureYears),
    [priceInr, downPaymentPct, interestRate, tenureYears]
  );

  return (
    <section
      aria-label="EMI calculator"
      className="rounded-lg border border-border bg-surface p-5"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <h2 className="font-serif text-2xl font-medium text-ink">
          EMI estimate (indicative)
        </h2>
        <span className="text-[13px] text-ink-muted">For illustration only</span>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="emi-price" className="block text-[13px] font-medium text-ink-muted">
            Property value (INR)
          </label>
          <input
            id="emi-price"
            type="number"
            min={500000}
            step={100000}
            value={priceInr}
            onChange={(e) => setPriceInr(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base tabular-nums text-ink"
          />
          <p className="mt-1 text-[13px] text-ink-muted">{formatInrShort(priceInr)}</p>
        </div>

        <div>
          <label htmlFor="emi-down" className="block text-[13px] font-medium text-ink-muted">
            Down payment (%)
          </label>
          <input
            id="emi-down"
            type="number"
            min={0}
            max={90}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Math.min(90, Math.max(0, Number(e.target.value) || 0)))}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base tabular-nums text-ink"
          />
        </div>

        <div>
          <label htmlFor="emi-rate" className="block text-[13px] font-medium text-ink-muted">
            Interest rate (% p.a.)
          </label>
          <input
            id="emi-rate"
            type="number"
            min={0}
            max={20}
            step={0.1}
            value={interestRate}
            onChange={(e) => setInterestRate(Math.min(20, Math.max(0, Number(e.target.value) || 0)))}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base tabular-nums text-ink"
          />
        </div>

        <div>
          <label htmlFor="emi-tenure" className="block text-[13px] font-medium text-ink-muted">
            Tenure (years)
          </label>
          <input
            id="emi-tenure"
            type="number"
            min={1}
            max={35}
            step={1}
            value={tenureYears}
            onChange={(e) => setTenureYears(Math.min(35, Math.max(1, Number(e.target.value) || 1)))}
            className="mt-1.5 min-h-[44px] w-full rounded-md border border-border-strong bg-surface px-3 text-base tabular-nums text-ink"
          />
        </div>
      </div>

      <dl className="mt-5 grid gap-4 rounded-md border border-deep bg-deep p-4 text-cream-on-deep sm:grid-cols-3">
        <div>
          <dt className="text-[13px] text-brass">Estimated monthly EMI</dt>
          <dd className="mt-1 font-serif text-2xl font-medium tabular-nums text-cream-on-deep">
            {formatInrExact(result.monthlyEmi)}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] text-brass">Loan amount</dt>
          <dd className="mt-1 text-base font-semibold tabular-nums text-cream-on-deep">
            {formatInrShort(result.principal)}
          </dd>
        </div>
        <div>
          <dt className="text-[13px] text-brass">Total interest</dt>
          <dd className="mt-1 text-base font-semibold tabular-nums text-cream-on-deep">
            {formatInrShort(result.totalInterest)}
          </dd>
        </div>
      </dl>
    </section>
  );
}
