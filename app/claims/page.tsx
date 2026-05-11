"use client";

import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";
import { FileText, Phone, Upload, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const stepIcons = [Phone, FileText, Upload];
const inputClass = "w-full px-4 py-3 border-2 border-black bg-white focus:border-[#1B3A6B] outline-none text-sm transition font-medium";

export default function ClaimsPage() {
  const { tr } = useLanguage();
  const c = tr.claims;
  const f = c.form;

  const [form, setForm] = useState({ name: "", policy: "", type: "", date: "", description: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <PageHero
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        breadcrumbs={[{ label: tr.breadcrumbs.home, href: "/" }, { label: tr.breadcrumbs.claims, href: "/claims" }]}
        dark
      />

      {/* Emergency Banner */}
      <div className="bg-red-600 text-white py-4 border-b-2 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          {c.emergency}{" "}
          <a href="tel:+493055599999" className="underline">030 555 9999</a>
        </div>
      </div>

      {/* How It Works */}
      <section className="py-16 sm:py-20 bg-white border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{c.howLabel}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{c.howHeading1} <span className="text-[#1B3A6B]">{c.howHeading2}</span></h2>
            </div>
            <p className="text-gray-500 mt-3 text-sm">{c.howSubtext}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.steps.map((s, idx) => {
              const Icon = stepIcons[idx];
              return (
                <div key={s.step} className="card-brutal bg-white p-8 text-center">
                  <div className="relative inline-flex mb-6">
                    <div className="w-20 h-20 border-2 border-black bg-[#1B3A6B] flex items-center justify-center">
                      <Icon className="w-9 h-9 text-white" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-7 h-7 border-2 border-black bg-[#F5A623] text-black text-xs font-black flex items-center justify-center">
                      {s.step}
                    </span>
                  </div>
                  <h3 className="text-sm font-black text-[#0D0D0D] uppercase tracking-tight mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Claim Types */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b-2 border-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit">{c.typesLabel}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5">
              <h2 className="heading-brutal text-[#0D0D0D]">{c.typesHeading1} <span className="text-[#1B3A6B]">{c.typesHeading2}</span></h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
            {c.types.map((ct) => (
              <div key={ct.title} className="card-brutal bg-white p-6 text-center">
                <div className="text-4xl mb-3">{ct.icon}</div>
                <h3 className="font-black text-[#0D0D0D] uppercase tracking-tight text-xs mb-2">{ct.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{ct.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Claim Form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="label-brutal border-[#1B3A6B] text-[#1B3A6B] mb-5 block w-fit mx-auto">{c.formLabel}</span>
            <div className="border-l-[6px] border-[#F5A623] pl-5 inline-block text-left">
              <h2 className="heading-brutal text-[#0D0D0D]">{c.formHeading1} <span className="text-[#1B3A6B]">{c.formHeading2}</span></h2>
            </div>
          </div>

          {submitted ? (
            <div className="border-2 border-green-600 bg-green-50 p-8 sm:p-12 text-center" style={{ boxShadow: "4px 4px 0 #16a34a" }}>
              <div className="w-16 h-16 border-2 border-black bg-[#F5A623] flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-black" />
              </div>
              <h3 className="text-2xl font-black text-green-800 uppercase tracking-tight mb-2">{f.successTitle}</h3>
              <p className="text-green-700 text-sm">{f.successMsg}</p>
              <button
                onClick={() => { setSubmitted(false); setForm({ name: "", policy: "", type: "", date: "", description: "" }); }}
                className="mt-6 btn-brutal bg-[#1B3A6B] text-white text-xs"
              >
                {f.successClose}
              </button>
            </div>
          ) : (
            <form
              onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
              className="card-brutal bg-white p-8 flex flex-col gap-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.name} <span className="text-red-500">*</span></label>
                  <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="Jane Smith" className={inputClass} />
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.policy} <span className="text-red-500">*</span></label>
                  <input type="text" name="policy" required value={form.policy} onChange={handleChange} placeholder="KLG-00000000" className={inputClass} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.type} <span className="text-red-500">*</span></label>
                  <select name="type" required value={form.type} onChange={handleChange} className={inputClass}>
                    <option value="">{f.selectType}</option>
                    {c.types.map((ct) => <option key={ct.title} value={ct.title}>{ct.title}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.date} <span className="text-red-500">*</span></label>
                  <input type="date" name="date" required value={form.date} onChange={handleChange} className={inputClass} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.description} <span className="text-red-500">*</span></label>
                <textarea name="description" required value={form.description} onChange={handleChange} rows={5}
                  placeholder={f.descPlaceholder}
                  className={`${inputClass} resize-none`} />
              </div>
              <button type="submit" className="btn-brutal bg-[#1B3A6B] text-white justify-center">
                <FileText className="w-4 h-4" />
                {f.submit}
              </button>
            </form>
          )}
        </div>
      </section>

      <CTABanner title={c.ctaTitle} subtitle={c.ctaSubtitle} />
    </main>
  );
}
