"use client";

import { useRef } from "react";
import { useGsapReveal, useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useLanguage } from "@/context/LanguageContext";

const initials = ["SM", "JO", "PN", "DC", "LF", "MB"];
const rating = 5;

export default function Testimonials() {
  const { tr } = useLanguage();
  const t = tr.testimonials;

  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGsapRevealSingle(headerRef, { direction: "left", distance: 40, start: "top 85%" });
  useGsapReveal(gridRef, { direction: "right", stagger: 0.1, distance: 40, start: "top 82%" });

  return (
    <section id="testimonials" className="py-16 sm:py-20 lg:py-24 bg-white border-t-2 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mb-16">
          <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{t.label}</span>
          <div className="border-l-[6px] border-[#F5A623] pl-5">
            <h2 className="heading-brutal text-[#0D0D0D]">{t.heading1} <br /><span className="text-[#1B3A6B]">{t.heading2}</span></h2>
          </div>
          <p className="text-gray-500 mt-4 max-w-xl leading-relaxed">{t.subtext}</p>
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {t.items.map((item, i) => (
            <div key={item.name} className="card-brutal bg-white p-7 flex flex-col relative overflow-hidden">
              <span className="absolute -top-2 right-4 text-[10rem] leading-none font-black text-[#F5A623] select-none pointer-events-none opacity-10" aria-hidden>"</span>
              <div className="text-[#F5A623] font-black text-lg tracking-widest mb-4">{"★".repeat(rating)}</div>
              <p className="text-[#0D0D0D] leading-relaxed text-sm flex-1 mb-6 relative z-10">"{item.text}"</p>
              <div className="divider-brutal mb-4" />
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 border-2 border-black bg-[#1B3A6B] flex items-center justify-center text-white text-xs font-black flex-shrink-0">{initials[i]}</div>
                <div>
                  <div className="font-black text-[#0D0D0D] text-sm uppercase tracking-tight">{item.name}</div>
                  <div className="text-xs text-gray-400 font-medium">{item.role} · {item.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
