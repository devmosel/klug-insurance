"use client";

import { useState, useEffect } from "react";
import { Shield, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { lang, setLang, tr } = useLanguage();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isTransparent = isHome && !scrolled;

  const navLinks = [
    { label: tr.nav.services, href: "/services" },
    { label: tr.nav.about, href: "/about" },
    { label: tr.nav.pricing, href: "/pricing" },
    { label: tr.nav.claims, href: "/claims" },
    { label: tr.nav.blog, href: "/blog" },
  ];

  const LangToggle = ({ mobile }: { mobile?: boolean }) => (
    <button
      onClick={() => setLang(lang === "de" ? "en" : "de")}
      className={`flex items-center gap-1.5 border-2 px-2 py-1 text-[10px] font-black uppercase tracking-widest transition-colors ${
        mobile
          ? "border-black text-black hover:bg-black hover:text-white mt-4 w-fit"
          : isTransparent
          ? "border-white/60 text-white hover:border-white"
          : "border-black text-black hover:bg-black hover:text-white"
      }`}
      aria-label="Toggle language"
    >
      <span className="text-sm leading-none">{lang === "de" ? "DE" : "EN"}</span>
      <span>{lang === "de" ? "DE" : "EN"}</span>
      <span className={mobile ? "text-gray-400" : isTransparent ? "text-white/40" : "text-gray-300"}>|</span>
      <span className={mobile ? "text-gray-400" : isTransparent ? "text-white/50" : "text-gray-400"}>
        {lang === "de" ? "EN" : "DE"}
      </span>
    </button>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isTransparent
          ? "bg-[#1B3A6B]/80 backdrop-blur-sm border-b-2 border-white/20"
          : "bg-white border-b-2 border-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div
              className={`w-9 h-9 flex items-center justify-center border-2 transition-colors ${
                isTransparent
                  ? "border-white bg-transparent group-hover:bg-[#F5A623] group-hover:border-[#F5A623]"
                  : "border-black bg-[#1B3A6B] group-hover:bg-[#F5A623] group-hover:border-[#F5A623]"
              }`}
            >
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span
              className={`font-black text-lg tracking-tight transition-colors ${
                isTransparent ? "text-white" : "text-[#0D0D0D]"
              }`}
            >
              KLUG<span className="text-[#F5A623]">INSURANCE</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-bold uppercase tracking-widest transition-colors relative ${
                  pathname === link.href
                    ? "text-[#F5A623]"
                    : isTransparent
                    ? "text-white hover:text-[#F5A623]"
                    : "text-[#0D0D0D] hover:text-[#1B3A6B]"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#F5A623]" />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop: lang toggle */}
          <div className="hidden lg:block">
            <LangToggle />
          </div>

          {/* Mobile menu button */}
          <button
            className={`lg:hidden p-1.5 border-2 transition-colors ${
              isTransparent ? "border-white text-white" : "border-black text-black"
            }`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden bg-white border-t-2 border-black overflow-hidden transition-all duration-200 ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-4 flex flex-col gap-0">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-xs font-bold uppercase tracking-widest py-3 border-b-2 border-black transition-colors ${
                pathname === link.href
                  ? "text-[#F5A623]"
                  : "text-[#0D0D0D] hover:text-[#1B3A6B]"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 btn-brutal bg-[#F5A623] text-black justify-center text-xs"
          >
            {tr.nav.cta}
          </Link>
          <LangToggle mobile />
        </div>
      </div>
    </header>
  );
}
