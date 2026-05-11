"use client";

import { CheckCircle2, Award, Clock, HeadphonesIcon, Zap, Lock } from "lucide-react";
import { useRef } from "react";
import { useGsapReveal, useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { useLanguage } from "@/context/LanguageContext";

const featureIcons = [Award, Clock, HeadphonesIcon, Zap, Lock, CheckCircle2];

function StatTile({ value, label, className }: { value: string; label: string; className?: string }) {
  const { triggerRef, display } = useCountUp(value, { duration: 1.6 });
  return (
    <div ref={triggerRef} className={`text-center p-5 sm:p-8 bg-[#1B3A6B] ${className ?? ""}`}>
      <div className="text-2xl sm:text-4xl font-black text-[#F5A623] tabular-nums tracking-tight mb-2">{display}</div>
      <div className="text-xs font-bold uppercase tracking-widest text-blue-300">{label}</div>
    </div>
  );
}

export default function WhyUs() {
  const { tr } = useLanguage();
  const w = tr.whyUs;

  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useGsapRevealSingle(headerRef, { direction: "left", distance: 40, start: "top 85%" });
  useGsapReveal(featuresRef, { direction: "up", stagger: 0.09, start: "top 82%" });

  return (
    <section id="why-us" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mb-16">
          <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{w.label}</span>
          <div className="border-l-[6px] border-[#F5A623] pl-5">
            <h2 className="heading-brutal text-[#0D0D0D]">{w.heading1} <br /><span className="text-[#1B3A6B]">{w.heading2}</span></h2>
          </div>
          <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">{w.subtext}</p>
        </div>

        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-0 mb-12 sm:mb-20 border-2 border-black">
          {w.stats.map((stat, i) => (
            <StatTile
              key={stat.label}
              value={stat.value}
              label={stat.label}
              className={[
                i % 2 === 0 ? "border-r-2 border-black" : "",
                i >= 2 ? "border-t-2 border-black" : "",
              ].join(" ")}
            />
          ))}
        </div>

        <div ref={featuresRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {w.features.map((feature, i) => {
            const Icon = featureIcons[i];
            return (
              <div key={feature.title} className="card-brutal flex gap-4 p-6 bg-white">
                <div className="flex-shrink-0 w-11 h-11 border-2 border-black flex items-center justify-center bg-[#F5A623]">
                  <Icon className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
