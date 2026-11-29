"use client";

import { useEffect, useState, type ReactNode } from "react";

type Tab = { id: "clinics" | "trades"; label: string; who: string };

const tabs: Tab[] = [
  { id: "clinics", label: "Healthcare practices", who: "Dentists, GPs, physios, chiropractors, osteopaths" },
  { id: "trades", label: "Trades businesses", who: "Electricians, plumbers, builders, joiners, decorators" },
];

/** One prices section with a separate price list for each kind of business,
 *  so a visitor only ever sees the prices that apply to them. */
export default function Prices({ clinics, trades }: { clinics: ReactNode; trades: ReactNode }) {
  const [active, setActive] = useState<Tab["id"]>("clinics");

  // Links to #clinics or #trades open the matching price list.
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "clinics" || h === "trades") setActive(h);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <section id="prices" className="relative scroll-mt-20 border-y border-ink-line bg-ink-raised/60 py-20 sm:py-28">
      <span id="clinics" className="absolute -top-20" aria-hidden="true" />
      <span id="trades" className="absolute -top-20" aria-hidden="true" />
      <div className="mx-auto max-w-[86rem] px-6 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="type-section">Prices</h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
            Healthcare practices and trades businesses need different websites,
            so each has its own price list. Choose yours.
          </p>
        </div>

        <div role="tablist" aria-label="Price list for" className="mt-10 grid gap-3 sm:inline-grid sm:grid-cols-2">
          {tabs.map((tab) => {
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`prices-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`prices-panel-${tab.id}`}
                onClick={() => setActive(tab.id)}
                className={`rounded-xl border px-6 py-4 text-left transition-colors duration-300 ${
                  selected ? "border-signal/70 bg-ink" : "border-ink-line hover:border-bone/30"
                }`}
              >
                <span className="block font-display text-lg font-semibold text-bone">{tab.label}</span>
                <span className={`mt-1 block text-xs ${selected ? "text-bone/70" : "text-muted"}`}>{tab.who}</span>
              </button>
            );
          })}
        </div>

        {tabs.map((tab) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={`prices-panel-${tab.id}`}
            aria-labelledby={`prices-tab-${tab.id}`}
            hidden={tab.id !== active}
            className="mt-14"
          >
            {tab.id === "clinics" ? clinics : trades}
          </div>
        ))}
      </div>
    </section>
  );
}
