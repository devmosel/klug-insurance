"use client";

import PageHero from "@/components/ui/PageHero";
import { useState } from "react";
import { Send, Phone, Mail, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const inputClass = "w-full px-4 py-3 border-2 border-black bg-white focus:border-[#1B3A6B] outline-none text-sm font-medium transition";

export default function ContactPage() {
  const { tr } = useLanguage();
  const c = tr.contact;
  const f = c.form;

  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", coverage: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <main>
      <PageHero
        title={c.hero.title}
        subtitle={c.hero.subtitle}
        breadcrumbs={[{ label: tr.breadcrumbs.home, href: "/" }, { label: tr.breadcrumbs.contact, href: "/contact" }]}
        dark
      />

      <section id="contact" className="py-16 sm:py-20 lg:py-24 bg-white overflow-x-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

            {/* Contact Info */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              <div className="border-2 border-black bg-[#1B3A6B] text-white p-8" style={{ boxShadow: "5px 5px 0 #0D0D0D" }}>
                <h3 className="text-sm font-black uppercase tracking-widest text-[#F5A623] mb-6">{f.labelInfo}</h3>
                <div className="flex flex-col gap-5">
                  {[
                    { icon: Phone, label: "Phone", value: c.phone, sub: "24/7" },
                    { icon: Mail, label: "Email", value: c.email, sub: "< 1h" },
                    { icon: MapPin, label: "Adresse", value: c.address, sub: "" },
                  ].map(({ icon: Icon, label, value, sub }) => (
                    <div key={label} className="flex items-start gap-4">
                      <div className="w-10 h-10 border-2 border-white/30 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#F5A623]" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-0.5">{label}</div>
                        <div className="font-bold text-sm">{value}</div>
                        {sub && <div className="text-xs text-blue-300">{sub}</div>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-2 border-black bg-amber-50 p-6" style={{ boxShadow: "5px 5px 0 #F5A623" }}>
                <h4 className="font-black text-[#0D0D0D] uppercase tracking-tight text-sm mb-3">{c.infoTitle}</h4>
                <ul className="text-sm text-gray-700 flex flex-col gap-2">
                  {c.infoItems.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <span className="w-2 h-2 border-2 border-black bg-[#F5A623] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-3">
              {submitted ? (
                <div className="border-2 border-green-600 bg-green-50 p-12 text-center" style={{ boxShadow: "5px 5px 0 #16a34a" }}>
                  <div className="w-16 h-16 border-2 border-black bg-[#F5A623] flex items-center justify-center mx-auto mb-4">
                    <Send className="w-7 h-7 text-black" />
                  </div>
                  <h3 className="text-2xl font-black text-green-800 uppercase tracking-tight mb-2">{f.successTitle}</h3>
                  <p className="text-green-700 text-sm break-words">{f.successMsg}</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="card-brutal bg-white p-8 flex flex-col gap-5">
                  <p className="text-xs font-black uppercase tracking-widest text-[#1B3A6B] border-b-2 border-black pb-3">{f.labelInfo}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.firstName} <span className="text-red-500">*</span></label>
                      <input type="text" name="firstName" required value={form.firstName} onChange={handleChange} placeholder="Jane" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.lastName} <span className="text-red-500">*</span></label>
                      <input type="text" name="lastName" required value={form.lastName} onChange={handleChange} placeholder="Smith" className={inputClass} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.email} <span className="text-red-500">*</span></label>
                      <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="jane@example.com" className={inputClass} />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.phone}</label>
                      <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="+49 30 000 0000" className={inputClass} />
                    </div>
                  </div>
                  <p className="text-xs font-black uppercase tracking-widest text-[#1B3A6B] border-b-2 border-black pb-3">{f.labelCoverage}</p>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.coverageType} <span className="text-red-500">*</span></label>
                    <select name="coverage" required value={form.coverage} onChange={handleChange} className={`${inputClass} bg-white`}>
                      <option value="">{f.selectCoverage}</option>
                      {f.coverageTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest text-[#1B3A6B] mb-1.5">{f.message}</label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                      placeholder={f.messagePlaceholder}
                      className={`${inputClass} resize-none`} />
                  </div>
                  <button type="submit" className="btn-brutal bg-[#1B3A6B] text-white justify-center">
                    <Send className="w-4 h-4" />
                    {f.submit}
                  </button>
                  <p className="text-xs text-center text-gray-400">{f.privacy}</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
