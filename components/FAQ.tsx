"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import gsap from "gsap";
import { useLanguage } from "@/context/LanguageContext";

type FaqItem = { q: string; a: string };

function AccordionItem({ faq, index, isOpen, onToggle, total }: { faq: FaqItem; index: number; isOpen: boolean; onToggle: () => void; total: number }) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const firstRender = useRef(true);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el) return;

    if (firstRender.current) {
      firstRender.current = false;
      gsap.set(el, { height: 0, opacity: 0 });
      return;
    }

    if (isOpen) {
      gsap.set(el, { display: "block" });
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: "auto", opacity: 1, duration: 0.3, ease: "power2.out" });
    } else {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.22, ease: "power2.in", onComplete: () => gsap.set(el, { display: "none" }) });
    }
  }, [isOpen]);

  return (
    <div className={`bg-white overflow-hidden ${index < total - 1 ? "border-b-2 border-black" : ""}`}>
      <button
        className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F8FAFC] transition-colors"
        onClick={onToggle}
      >
        <span className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm pr-4">{faq.q}</span>
        <ChevronDown
          className={`w-5 h-5 text-[#F5A623] flex-shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      <div ref={bodyRef} style={{ display: "none", height: 0 }}>
        <div className="px-6 pb-6 border-t-2 border-black/10">
          <p className="text-gray-500 leading-relaxed text-sm pt-4">{faq.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const { tr, lang } = useLanguage();
  const faqs = tr.faq.items;
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const heading = lang === "de"
    ? { label: "FAQ", h1: "Häufig gestellte", h2: "Fragen", sub: "Haben Sie Fragen? Wir haben Antworten. Unser Team ist immer für Sie da.", still: "Noch Fragen?", stillSub: "Unser Team ist rund um die Uhr erreichbar.", contact: "Kontakt" }
    : { label: "FAQ", h1: "Frequently Asked", h2: "Questions", sub: "Have questions? We've got answers. Our team is always here to help.", still: "Still Have Questions?", stillSub: "Our team is available 24/7 to help you find the right coverage.", contact: "Contact Us" };

  return (
    <section id="faq" className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14">
          <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{heading.label}</span>
          <div className="border-l-[6px] border-[#F5A623] pl-5">
            <h2 className="heading-brutal text-[#0D0D0D]">{heading.h1} <span className="text-[#1B3A6B]">{heading.h2}</span></h2>
          </div>
          <p className="text-gray-500 mt-4 max-w-xl leading-relaxed text-sm">{heading.sub}</p>
        </div>

        <div className="flex flex-col gap-0 border-2 border-black">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              faq={faq}
              index={index}
              total={faqs.length}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>

        <div className="mt-8 border-2 border-black bg-[#0D0D0D] text-white p-8 text-center" style={{ boxShadow: "4px 4px 0 #F5A623" }}>
          <h3 className="text-lg font-black uppercase tracking-tight mb-2">{heading.still}</h3>
          <p className="text-gray-400 mb-6 text-sm">{heading.stillSub}</p>
          <a href="/contact" className="btn-brutal bg-[#F5A623] text-black inline-flex text-xs">{heading.contact}</a>
        </div>
      </div>
    </section>
  );
}
