"use client";

import PageHero from "@/components/ui/PageHero";
import Pricing from "@/components/Pricing";
import FAQ from "@/components/FAQ";
import CTABanner from "@/components/ui/CTABanner";
import { Check, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function PricingPage() {
  const { tr } = useLanguage();
  const p = tr.pricing;
  const comparison = p.compare.features;

  return (
    <main>
      <PageHero
        title={p.hero.title}
        subtitle={p.hero.subtitle}
        breadcrumbs={[{ label: tr.breadcrumbs.home, href: "/" }, { label: tr.breadcrumbs.pricing, href: "/pricing" }]}
        dark
      />

      <div className="pt-16">
        <Pricing />
      </div>

      {/* Comparison Table */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-b-2 border-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{p.compare.label}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{p.compare.heading1} <span className="text-[#1B3A6B]">{p.compare.heading2}</span></h2>
            </div>
            <p className="text-gray-500 mt-3 text-sm">{p.compare.subtext}</p>
          </div>

          {/* Mobile: one card per plan */}
          <div className="md:hidden flex flex-col gap-5">
            {[
              { name: p.plans[0].name, highlight: false, values: comparison.map(r => ({ feature: r.feature, val: r.basic })) },
              { name: p.plans[1].name, highlight: true, values: comparison.map(r => ({ feature: r.feature, val: r.standard })) },
              { name: p.plans[2].name, highlight: false, values: comparison.map(r => ({ feature: r.feature, val: r.premium })) },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`border-2 border-black ${plan.highlight ? "bg-[#1B3A6B] text-white" : "bg-white"}`}
                style={plan.highlight ? { boxShadow: "5px 5px 0 #F5A623" } : { boxShadow: "5px 5px 0 #0D0D0D" }}
              >
                <div className={`px-5 py-3 border-b-2 border-black ${plan.highlight ? "bg-[#F5A623]" : "bg-[#0D0D0D]"}`}>
                  <span className={`text-xs font-black uppercase tracking-widest ${plan.highlight ? "text-black" : "text-white"}`}>
                    {plan.name}{plan.highlight ? " — ★ Most Popular" : ""}
                  </span>
                </div>
                {plan.values.map((row, i) => (
                  <div
                    key={row.feature}
                    className={`flex items-center justify-between px-5 py-3 ${i < plan.values.length - 1 ? "border-b border-black/20" : ""}`}
                  >
                    <span className={`text-xs font-bold uppercase tracking-wide ${plan.highlight ? "text-blue-200" : "text-gray-500"}`}>
                      {row.feature}
                    </span>
                    <span className="ml-4 flex-shrink-0">
                      {typeof row.val === "boolean" ? (
                        row.val
                          ? <Check className="w-4 h-4 text-green-400" strokeWidth={3} />
                          : <X className="w-4 h-4 text-red-400" strokeWidth={3} />
                      ) : (
                        <span className={`text-xs font-black ${plan.highlight ? "text-[#F5A623]" : "text-[#1B3A6B]"}`}>{row.val}</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Desktop: full table */}
          <div className="hidden md:block overflow-x-auto border-2 border-black" style={{ boxShadow: "6px 6px 0 #0D0D0D" }}>
            <table className="w-full min-w-[580px] bg-white">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="text-left px-6 py-4 text-xs font-black uppercase tracking-widest text-gray-500 w-1/2 border-r-2 border-black">Feature</th>
                  <th className="text-center px-4 py-4 text-xs font-black uppercase tracking-widest text-[#1B3A6B] border-r border-black">{p.plans[0].name}</th>
                  <th className="text-center px-4 py-4 text-xs font-black uppercase tracking-widest text-white bg-[#1B3A6B] border-r border-black">
                    <span className="block">{p.plans[1].name}</span>
                    <span className="text-[#F5A623] text-[10px] normal-case tracking-normal font-bold">★ Most Popular</span>
                  </th>
                  <th className="text-center px-4 py-4 text-xs font-black uppercase tracking-widest text-[#1B3A6B]">{p.plans[2].name}</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={row.feature} className={`border-b-2 border-black last:border-b-0 ${i % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}`}>
                    <td className="px-6 py-4 text-xs font-black uppercase tracking-wide text-[#0D0D0D] border-r-2 border-black">{row.feature}</td>
                    {[row.basic, row.standard, row.premium].map((val, j) => (
                      <td key={j} className={`text-center px-4 py-4 text-sm ${j === 1 ? "bg-[#1B3A6B]/5 border-x border-black" : ""}`}>
                        {typeof val === "boolean" ? (
                          val
                            ? <Check className="w-5 h-5 text-green-500 mx-auto" strokeWidth={3} />
                            : <X className="w-5 h-5 text-red-400 mx-auto" strokeWidth={3} />
                        ) : (
                          <span className="text-xs font-bold text-gray-700">{val}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{p.faqTitle} <span className="text-[#1B3A6B]">{p.faqHeading}</span></h2>
            </div>
          </div>
          <FAQ />
        </div>
      </section>

      <CTABanner title={p.ctaTitle} subtitle={p.ctaSubtitle} />
    </main>
  );
}
