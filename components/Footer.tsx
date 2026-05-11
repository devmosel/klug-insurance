"use client";

import { Shield, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const socials = ["F", "X", "in", "IG"];

export default function Footer() {
  const { tr } = useLanguage();
  const f = tr.footer;

  return (
    <footer className="bg-[#0f2447] text-white border-t-[6px] border-[#F5A623]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">

          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 border-2 border-[#F5A623] bg-[#F5A623] flex items-center justify-center">
                <Shield className="w-5 h-5 text-black" />
              </div>
              <span className="font-black text-lg tracking-tight">
                KLUG<span className="text-[#F5A623]">VERSICHERUNG</span>
              </span>
            </Link>
            <p className="text-blue-300 text-sm leading-relaxed mb-6">{f.tagline}</p>
            <div className="flex flex-col gap-2 mb-6">
              <a
                href={`tel:+49${f.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-2 text-sm text-blue-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F5A623]" />
                {f.phone}
              </a>
              <a
                href={`mailto:${f.email}`}
                className="flex items-center gap-2 text-sm text-blue-300 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-[#F5A623]" />
                {f.email}
              </a>
            </div>
            <div className="flex gap-2">
              {socials.map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="w-9 h-9 border-2 border-white/30 flex items-center justify-center hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-black transition-colors text-xs font-black"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {(Object.keys(f.links) as Array<keyof typeof f.links>).map((key) => (
            <div key={key} className="lg:col-span-1 col-span-1">
              <h4 className="font-black text-xs uppercase tracking-widest mb-4 text-white border-b-2 border-[#F5A623] pb-2 w-fit">
                {f.columns[key]}
              </h4>
              <ul className="flex flex-col gap-2">
                {f.links[key].map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-blue-300 hover:text-white transition-colors hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t-2 border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-blue-400 font-medium">{f.copyright}</p>
          <div className="flex gap-5 text-xs text-blue-400">
            <a href="#" className="hover:text-white transition-colors font-medium uppercase tracking-wider">Privacy</a>
            <a href="#" className="hover:text-white transition-colors font-medium uppercase tracking-wider">Terms</a>
            <a href="#" className="hover:text-white transition-colors font-medium uppercase tracking-wider">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
