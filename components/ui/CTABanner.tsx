"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useLanguage } from "@/context/LanguageContext";

interface CTABannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function CTABanner({
  title,
  subtitle,
  buttonText,
  buttonHref = "/contact",
}: CTABannerProps) {
  const { tr } = useLanguage();
  const c = tr.cta;

  const resolvedTitle = title ?? c.defaultTitle;
  const resolvedSubtitle = subtitle ?? c.defaultSubtitle;
  const resolvedButton = buttonText ?? c.defaultButton;

  const titleRef = useRef<HTMLHeadingElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);

  useGsapRevealSingle(titleRef, { direction: "left", distance: 30, start: "top 88%" });
  useGsapRevealSingle(btnRef, { direction: "right", distance: 30, delay: 0.1, start: "top 88%" });

  return (
    <section className="py-20 bg-[#0D0D0D] border-t-4 border-black">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-block mb-6">
          <span className="label-brutal border-[#F5A623] text-[#F5A623]">{c.label}</span>
        </div>
        <h2 ref={titleRef} className="heading-brutal text-[#F5A623] mb-4">{resolvedTitle}</h2>
        <p className="text-gray-400 text-base mb-10 max-w-xl mx-auto leading-relaxed">{resolvedSubtitle}</p>
        <Link
          ref={btnRef}
          href={buttonHref}
          className="btn-brutal bg-white text-[#0D0D0D] inline-flex text-sm"
          style={{ boxShadow: "5px 5px 0px #F5A623" }}
        >
          {resolvedButton}
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
