"use client";

import { ArrowRight, PhoneCall } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useCountUp } from "@/hooks/useCountUp";
import { useLanguage } from "@/context/LanguageContext";

function StatItem({ value, label }: { value: string; label: string }) {
  const { triggerRef, display } = useCountUp(value, { duration: 1.8, start: "top 90%" });
  return (
    <div ref={triggerRef}>
      <div className="text-3xl font-black text-[#F5A623] tabular-nums tracking-tight">{display}</div>
      <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mt-1">{label}</div>
    </div>
  );
}

export default function Hero() {
  const { tr } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnsRef = useRef<HTMLDivElement>(null);
  const statsBarRef = useRef<HTMLDivElement>(null);
  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);
  const shape3Ref = useRef<HTMLDivElement>(null);
  const shape4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const label = labelRef.current;
      const headline = headlineRef.current;
      const subtitle = subtitleRef.current;
      const btns = btnsRef.current;
      const statsBar = statsBarRef.current;
      if (!label || !headline || !subtitle || !btns || !statsBar) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out", clearProps: "opacity,x,y,transform" } });
      tl.from(label, { x: -40, opacity: 0, duration: 0.6, delay: 0.1 })
        .from(Array.from(headline.children), { y: 50, opacity: 0, duration: 0.7, stagger: 0.12 }, "-=0.3")
        .from(subtitle, { y: 30, opacity: 0, duration: 0.6 }, "-=0.3")
        .from(Array.from(btns.children), { y: 20, opacity: 0, duration: 0.5, stagger: 0.1 }, "-=0.35")
        .from(statsBar, { opacity: 0, y: 20, duration: 0.6 }, "-=0.2");
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth: w, innerHeight: h } = window;
      const dx = (clientX / w - 0.5) * 2;
      const dy = (clientY / h - 0.5) * 2;
      gsap.to(shape1Ref.current, { x: dx * 18, y: dy * 12, duration: 1.2, ease: "power2.out" });
      gsap.to(shape2Ref.current, { x: dx * -12, y: dy * -8, duration: 1.4, ease: "power2.out" });
      gsap.to(shape3Ref.current, { x: dx * 28, y: dy * 20, duration: 1.0, ease: "power2.out" });
      gsap.to(shape4Ref.current, { x: dx * -20, y: dy * 14, duration: 1.6, ease: "power2.out" });
    };
    section.addEventListener("mousemove", handleMouseMove);
    return () => section.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-[#1B3A6B]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div ref={shape1Ref} className="absolute top-0 right-0 w-[420px] h-[420px] bg-[#F5A623] opacity-[0.07]" />
        <div ref={shape2Ref} className="absolute bottom-0 left-0 w-[320px] h-[320px] bg-white opacity-[0.04]" />
        <div ref={shape3Ref} className="absolute top-1/4 right-1/4 w-64 h-64 border-4 border-white/10" style={{ transform: "rotate(15deg)" }} />
        <div ref={shape4Ref} className="absolute bottom-20 right-20 w-32 h-32 border-4 border-[#F5A623]/20" />
      </div>
      <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-44 w-full">
        <div className="max-w-3xl">
          <div ref={labelRef} className="inline-flex items-center gap-2 mb-8">
            <span className="label-brutal border-[#F5A623] text-[#F5A623]">{tr.hero.label}</span>
          </div>

          <div className="border-l-[6px] border-[#F5A623] pl-4 sm:pl-6 mb-8">
            <div ref={headlineRef}>
              <h1 className="heading-brutal text-white">{tr.hero.headline1}</h1>
              <h1 className="heading-brutal text-white">{tr.hero.headline2}</h1>
              <h1 className="heading-brutal text-white"><span className="text-[#F5A623]">{tr.hero.headline3}</span></h1>
            </div>
          </div>

          <p ref={subtitleRef} className="text-base sm:text-lg text-blue-200 mb-10 max-w-xl leading-relaxed">
            {tr.hero.subtitle}
          </p>

          <div ref={btnsRef} className="flex flex-col sm:flex-row gap-4">
            <Link href="/contact" className="btn-brutal bg-[#F5A623] text-black text-sm justify-center sm:justify-start">
              {tr.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="tel:+493055599999" className="btn-brutal border-white text-white text-sm justify-center sm:justify-start hover:bg-white/10" style={{ boxShadow: "5px 5px 0px rgba(255,255,255,0.2)" }}>
              <PhoneCall className="w-4 h-4" />
              {tr.hero.ctaSecondary}
            </a>
          </div>

          <div ref={statsBarRef} className="mt-16 border-t-2 border-white/20 pt-10">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-0 divide-x-0 sm:divide-x-2 sm:divide-white/20">
              {tr.hero.stats.map((stat, i) => (
                <div key={stat.label} className={`py-4 ${i > 0 ? "sm:pl-8" : ""} ${i < tr.hero.stats.length - 1 ? "sm:pr-8" : ""}`}>
                  <StatItem value={stat.value} label={stat.label} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
