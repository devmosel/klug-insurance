"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

interface Breadcrumb {
  label: string;
  href: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  dark?: boolean;
}

export default function PageHero({ title, subtitle, breadcrumbs, dark = false }: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const breadcrumbRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      if (breadcrumbRef.current) {
        tl.from(Array.from(breadcrumbRef.current.children), {
          x: -30,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          delay: 0.1,
        });
      }

      tl.from(titleRef.current, { y: 40, opacity: 0, duration: 0.6 }, breadcrumbRef.current ? "-=0.2" : "+=0.1")
        .from(subtitleRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.3");
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`-mt-16 lg:-mt-[72px] pt-28 sm:pt-32 lg:pt-36 pb-12 border-b-4 border-black ${
        dark ? "bg-[#1B3A6B] text-white" : "bg-white text-[#0D0D0D]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {breadcrumbs && (
          <nav ref={breadcrumbRef} className="flex items-center gap-2 mb-5" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {i > 0 && (
                  <span className={`font-black ${dark ? "text-white/40" : "text-black/30"}`}>/</span>
                )}
                {i < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className={`text-xs font-bold uppercase tracking-widest border-b-2 transition-colors ${
                      dark
                        ? "border-white/30 text-blue-200 hover:text-white hover:border-white"
                        : "border-black/20 text-black/50 hover:text-black hover:border-black"
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-xs font-bold uppercase tracking-widest text-[#F5A623] border-b-2 border-[#F5A623]">
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div ref={titleRef} className="border-l-[6px] border-[#F5A623] pl-5 mb-4">
          <h1 className="heading-brutal">{title}</h1>
        </div>

        {subtitle && (
          <p
            ref={subtitleRef}
            className={`text-base max-w-2xl leading-relaxed mt-4 ${
              dark ? "text-blue-200" : "text-gray-500"
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
