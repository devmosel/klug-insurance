"use client";

import { Check, Zap } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { useGsapReveal, useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useLanguage } from "@/context/LanguageContext";

export default function Pricing() {
  const { tr, lang } = useLanguage();
  const p = tr.pricing;
  const plans = p.plans;

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGsapRevealSingle(headerRef, { direction: "left", distance: 40, start: "top 85%" });
  useGsapReveal(gridRef, { direction: "up", stagger: 0.12, distance: 60, start: "top 82%" });

  return (
    <section id="pricing" className="py-16 sm:py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mb-16">
          <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{p.label}</span>
          <div className="border-l-[6px] border-[#F5A623] pl-5">
            <h2 className="heading-brutal text-[#0D0D0D]">{p.heading1} <span className="text-[#1B3A6B]">{p.heading2}</span></h2>
          </div>
          <p className="text-gray-500 mt-4 max-w-xl leading-relaxed text-sm">{p.subtext}</p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {plans.map((plan, i) => {
            const isHighlight = i === 1;
            return (
              <div
                key={plan.name}
                className={`flex flex-col h-full relative ${isHighlight ? "card-brutal-lg bg-[#1B3A6B] text-white" : "card-brutal bg-white text-[#0D0D0D]"}`}
                style={isHighlight ? { boxShadow: "8px 8px 0 #F5A623" } : undefined}
              >
                {isHighlight && (
                  <div className="border-b-2 border-black px-6 py-3 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5 text-[#F5A623]" />
                    <span className="text-xs font-black uppercase tracking-widest text-[#F5A623]">Most Popular</span>
                  </div>
                )}
                <div className="p-8 flex flex-col flex-1">
                  <div className="mb-6 pb-6 border-b-2 border-black/20">
                    <h3 className={`text-xs font-black uppercase tracking-widest mb-2 ${isHighlight ? "text-blue-300" : "text-gray-500"}`}>{plan.name}</h3>
                    <div className="flex items-end gap-1 mb-2">
                      <span className={`text-5xl font-black tabular-nums ${isHighlight ? "text-white" : "text-[#1B3A6B]"}`}>€{plan.price}</span>
                      <span className={`text-sm mb-2 font-bold ${isHighlight ? "text-blue-300" : "text-gray-400"}`}>{p.perMonth}</span>
                    </div>
                    <p className={`text-sm ${isHighlight ? "text-blue-200" : "text-gray-500"}`}>{plan.description}</p>
                  </div>
                  <ul className="flex flex-col gap-3 mb-8 flex-1">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${isHighlight ? "text-[#F5A623]" : "text-[#1B3A6B]"}`} />
                        <span className={isHighlight ? "text-blue-100" : "text-gray-600"}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`btn-brutal text-xs justify-center ${isHighlight ? "bg-[#F5A623] text-black border-white" : "bg-[#1B3A6B] text-white border-black"}`}
                    style={isHighlight ? { boxShadow: "3px 3px 0 #fff" } : undefined}
                  >
                    {plan.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <p className="text-center text-xs font-medium text-gray-400 mt-8 uppercase tracking-wider">
          {lang === "de"
            ? "Alle Tarife beinhalten 30 Tage Geld-zurück-Garantie. Keine Verträge."
            : "All plans include a 30-day money-back guarantee. No contracts required."}
        </p>
      </div>
    </section>
  );
}
