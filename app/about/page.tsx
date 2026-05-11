"use client";

import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import { Award, Users, Heart, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { useGsapReveal, useGsapRevealSingle } from "@/hooks/useGsapReveal";
import { useCountUp } from "@/hooks/useCountUp";
import { useLanguage } from "@/context/LanguageContext";

const valueIcons = [ShieldCheck, Heart, Users];
const memberInitials = ["MH", "DP", "AN", "CR"];

function StoryStatTile({ value, label, className }: { value: string; label: string; className?: string }) {
  const { triggerRef, display } = useCountUp(value, { duration: 1.6 });
  return (
    <div ref={triggerRef} className={`bg-[#1B3A6B] text-white p-5 sm:p-8 text-center ${className ?? ""}`}>
      <div className="text-2xl sm:text-4xl font-black text-[#F5A623] tabular-nums mb-2">{display}</div>
      <div className="text-xs font-bold uppercase tracking-widest text-blue-300">{label}</div>
    </div>
  );
}

export default function AboutPage() {
  const { tr } = useLanguage();
  const a = tr.about;

  const storyTextRef = useRef<HTMLDivElement>(null);
  const statsGridRef = useRef<HTMLDivElement>(null);
  const valuesGridRef = useRef<HTMLDivElement>(null);
  const teamGridRef = useRef<HTMLDivElement>(null);
  const awardsRef = useRef<HTMLDivElement>(null);
  const awardsListRef = useRef<HTMLDivElement>(null);

  useGsapRevealSingle(storyTextRef, { direction: "left", distance: 40, start: "top 85%" });
  useGsapRevealSingle(statsGridRef, { direction: "right", distance: 40, start: "top 85%" });
  useGsapReveal(valuesGridRef, { direction: "up", stagger: 0.1, start: "top 82%" });
  useGsapReveal(teamGridRef, { direction: "up", stagger: 0.1, start: "top 82%" });
  useGsapRevealSingle(awardsRef, { direction: "left", distance: 30, start: "top 85%" });
  useGsapReveal(awardsListRef, { direction: "left", stagger: 0.07, distance: 30, start: "top 82%" });

  return (
    <main>
      <PageHero
        title={a.hero.title}
        subtitle={a.hero.subtitle}
        breadcrumbs={[{ label: tr.breadcrumbs.home, href: "/" }, { label: tr.breadcrumbs.about, href: "/about" }]}
        dark
      />

      {/* Story */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div ref={storyTextRef}>
              <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{a.story.label}</span>
              <div className="border-l-[6px] border-[#F5A623] pl-5 mb-6">
                <h2 className="heading-brutal text-[#0D0D0D]">{a.story.heading1}<br /><span className="text-[#1B3A6B]">{a.story.heading2}</span></h2>
              </div>
              <div className="space-y-4 text-gray-600 leading-relaxed text-sm">
                <p>{a.story.p1}</p>
                <p>{a.story.p2}</p>
              </div>
            </div>
            <div ref={statsGridRef} className="grid grid-cols-2 gap-0 border-2 border-black">
              {a.stats.map((stat, i) => (
                <StoryStatTile
                  key={stat.label}
                  value={stat.value}
                  label={stat.label}
                  className={`${i % 2 === 0 ? "border-r-2 border-black" : ""} ${i < 2 ? "border-b-2 border-black" : ""}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{a.values.label}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{a.values.heading1} <span className="text-[#1B3A6B]">{a.values.heading2}</span></h2>
            </div>
          </div>
          <div ref={valuesGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {a.values.items.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div key={v.title} className="card-brutal bg-white p-8 text-center">
                  <div className="w-14 h-14 border-2 border-black bg-[#F5A623] flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-sm font-black text-[#0D0D0D] uppercase tracking-tight mb-3">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-t-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{a.team.label}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{a.team.heading1} <span className="text-[#1B3A6B]">{a.team.heading2}</span></h2>
            </div>
          </div>
          <div ref={teamGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {a.team.members.map((member, i) => (
              <div key={member.name} className="card-brutal bg-white p-6 text-center">
                <div className="w-20 h-20 border-2 border-black bg-[#1B3A6B] text-white flex items-center justify-center text-xl font-black mx-auto mb-4">
                  {memberInitials[i]}
                </div>
                <h3 className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm mb-1">{member.name}</h3>
                <div className="text-xs font-bold text-[#F5A623] uppercase tracking-widest mb-3">{member.role}</div>
                <p className="text-xs text-gray-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] border-t-2 border-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={awardsRef} className="mb-10">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{a.awards.label}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{a.awards.heading1} <span className="text-[#1B3A6B]">{a.awards.heading2}</span></h2>
            </div>
          </div>
          <div ref={awardsListRef} className="flex flex-col gap-0 border-2 border-black">
            {a.awards.items.map((award, i) => (
              <div key={award} className={`flex items-center gap-4 bg-white px-6 py-4 ${i < a.awards.items.length - 1 ? "border-b-2 border-black" : ""}`}>
                <Award className="w-5 h-5 text-[#F5A623] flex-shrink-0" />
                <span className="text-gray-700 font-medium text-sm">{award}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner title={a.ctaTitle} subtitle={a.ctaSubtitle} />
    </main>
  );
}
