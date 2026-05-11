"use client";

import { useRef } from "react";
import Link from "next/link";
import { Car, Home as HomeIcon, Heart, Activity, Briefcase, Plane, ArrowRight } from "lucide-react";
import { useGsapReveal, useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useLanguage } from "@/context/LanguageContext";

const icons = [Car, HomeIcon, Heart, Activity, Briefcase, Plane];
const hrefs = ["/services/auto", "/services/home", "/services/life", "/services/health", "/services/business", "/services/travel"];
const accents = ["#1B3A6B", "#F5A623", "#c0392b", "#27ae60", "#8e44ad", "#0984e3"];

export default function ServicesGrid() {
  const { tr } = useLanguage();
  const sg = tr.servicesGrid;

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useGsapRevealSingle(headerRef, { direction: "left", distance: 40, start: "top 85%" });
  useGsapReveal(gridRef, { direction: "up", stagger: 0.08, distance: 50, start: "top 82%" });
  useGsapRevealSingle(ctaRef, { direction: "up", delay: 0.1, start: "top 90%" });

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mb-12">
          <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{sg.label}</span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">
                {sg.heading1} <br />
                <span className="text-[#1B3A6B]">{sg.heading2}</span>
              </h2>
            </div>
            <p className="text-gray-500 max-w-xs text-sm leading-relaxed">{sg.subtext}</p>
          </div>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {sg.services.map((s, i) => {
            const Icon = icons[i];
            return (
              <Link key={hrefs[i]} href={hrefs[i]} className="card-brutal group p-7 bg-white flex flex-col">
                <div
                  className="w-12 h-12 border-2 border-black flex items-center justify-center mb-5"
                  style={{ backgroundColor: accents[i] }}
                >
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-black text-[#0D0D0D] uppercase tracking-tight mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed flex-1 mb-5">{s.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#F5A623] group-hover:gap-3 transition-all">
                  Learn More <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>

        <div ref={ctaRef} className="mt-10 text-center">
          <Link href="/services" className="btn-brutal bg-[#1B3A6B] text-white inline-flex items-center gap-2">
            {sg.allServices} <ArrowRight className="w-4 h-4 flex-shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
