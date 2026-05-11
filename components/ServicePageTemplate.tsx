"use client";

import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import { CheckCircle2, XCircle, ShieldCheck, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

type ServiceKey = "auto" | "home" | "life" | "health" | "business" | "travel";

interface ServicePageTemplateProps {
  serviceKey: ServiceKey;
  slug: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
}

export default function ServicePageTemplate({ serviceKey, slug, ctaTitle, ctaSubtitle }: ServicePageTemplateProps) {
  const { tr } = useLanguage();
  const s = tr.services;
  const svc = s[serviceKey];

  const breadcrumbs = [
    { label: tr.breadcrumbs.home, href: "/" },
    { label: tr.breadcrumbs.services, href: "/services" },
    { label: svc.title, href: `/services/${slug}` },
  ];

  return (
    <main>
      <PageHero
        title={svc.title}
        subtitle={svc.subtitle}
        breadcrumbs={breadcrumbs}
        dark
      />

      {/* What's Covered / Not Covered */}
      <section className="py-14 sm:py-20 bg-white border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <div className="border-l-[6px] border-green-500 pl-4 mb-6">
                <h2 className="text-2xl font-black text-[#0D0D0D] uppercase tracking-tight">{s.covered}</h2>
              </div>
              <ul className="flex flex-col gap-3">
                {svc.covered.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="border-l-[6px] border-red-400 pl-4 mb-6">
                <h2 className="text-2xl font-black text-[#0D0D0D] uppercase tracking-tight">{s.notCovered}</h2>
              </div>
              <ul className="flex flex-col gap-3 mb-8">
                {svc.notCovered.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-700 text-sm">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-14 sm:py-20 bg-[#F8FAFC] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-4 block w-fit">{s.plansLabel}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{s.plansHeading1} <span className="text-[#1B3A6B]">{s.plansHeading2}</span></h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
            {svc.plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`flex flex-col ${i === 1 ? "card-brutal-lg bg-[#1B3A6B] text-white" : "card-brutal bg-white"}`}
                style={i === 1 ? { boxShadow: "8px 8px 0 #F5A623" } : undefined}
              >
                {i === 1 && (
                  <div className="border-b-2 border-black px-6 py-3">
                    <span className="text-xs font-black uppercase tracking-widest text-[#F5A623]">★ Most Popular</span>
                  </div>
                )}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className={`text-xs font-black uppercase tracking-widest mb-1 ${i === 1 ? "text-blue-300" : "text-gray-500"}`}>{plan.name}</h3>
                  <p className={`text-2xl font-black mb-5 tabular-nums ${i === 1 ? "text-white" : "text-[#1B3A6B]"}`}>{plan.price}</p>
                  <ul className="flex flex-col gap-2 flex-1 mb-6">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-center gap-2 text-sm ${i === 1 ? "text-blue-100" : "text-gray-600"}`}>
                        <ShieldCheck className={`w-4 h-4 flex-shrink-0 ${i === 1 ? "text-[#F5A623]" : "text-[#1B3A6B]"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/contact"
                    className={`btn-brutal text-xs justify-center ${i === 1 ? "bg-[#F5A623] text-black border-white" : "bg-[#1B3A6B] text-white border-black"}`}
                    style={i === 1 ? { boxShadow: "3px 3px 0 #fff" } : undefined}
                  >
                    {s.ctaPrimary}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Klug */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-4 block w-fit">{s.whyLabel}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">
                {s.whyLabel} <span className="text-[#1B3A6B]">{svc.title}?</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {svc.why.map((item) => (
              <div key={item.title} className="card-brutal bg-white p-8 text-center">
                <div className="w-12 h-12 border-2 border-black bg-[#F5A623] flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-6 h-6 text-black" />
                </div>
                <h3 className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/services" className="btn-brutal bg-white border-black text-black inline-flex text-xs">
              <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              {tr.breadcrumbs.services}
            </Link>
          </div>
        </div>
      </section>

      <CTABanner title={ctaTitle} subtitle={ctaSubtitle} />
    </main>
  );
}
