import { Car, Home, Heart, Activity, Briefcase, Plane, ArrowRight } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CTABanner from "@/components/ui/CTABanner";

const services = [
  {
    icon: Car,
    title: "Auto Insurance",
    slug: "auto",
    accent: "#1B3A6B",
    desc: "Comprehensive vehicle coverage for accidents, theft, weather damage, and liability. Drive anywhere with confidence.",
    highlights: ["Collision & Comprehensive", "Liability Protection", "Uninsured Motorist", "Roadside Assistance", "Rental Reimbursement"],
  },
  {
    icon: Home,
    title: "Home Insurance",
    slug: "home",
    accent: "#F5A623",
    desc: "Full protection for your home, belongings, and personal liability. Your biggest investment deserves the best coverage.",
    highlights: ["Dwelling Coverage", "Personal Property", "Liability Protection", "Loss of Use", "Natural Disaster Options"],
  },
  {
    icon: Heart,
    title: "Life Insurance",
    slug: "life",
    accent: "#c0392b",
    desc: "Protect your family's financial future. Choose from term, whole, and universal life policies tailored to your goals.",
    highlights: ["Term Life Plans", "Whole Life Plans", "Universal Life", "Cash Value Accumulation", "Beneficiary Flexibility"],
  },
  {
    icon: Activity,
    title: "Health Insurance",
    slug: "health",
    accent: "#27ae60",
    desc: "Individual and family health plans with wide network access. Stay healthy without the financial stress.",
    highlights: ["Preventive Care", "Prescription Drug Coverage", "Mental Health Support", "Specialist Access", "Telehealth Included"],
  },
  {
    icon: Briefcase,
    title: "Business Insurance",
    slug: "business",
    accent: "#8e44ad",
    desc: "Comprehensive business protection covering liability, property, employees, and more so you can focus on growth.",
    highlights: ["General Liability", "Commercial Property", "Workers' Compensation", "Business Interruption", "Professional Liability"],
  },
  {
    icon: Plane,
    title: "Travel Insurance",
    slug: "travel",
    accent: "#0984e3",
    desc: "From trip cancellations to medical emergencies abroad — travel anywhere in the world with full peace of mind.",
    highlights: ["Trip Cancellation", "Emergency Medical", "Baggage Loss", "Flight Delays", "24/7 Emergency Assistance"],
  },
];

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        title="Our Insurance Services"
        subtitle="Six types of coverage designed to protect every part of your life. Explore each one to find the right fit."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.slug} className="card-brutal p-7 bg-white group">
                  <div className="flex items-start gap-5">
                    {/* Icon block */}
                    <div
                      className="w-14 h-14 border-2 border-black flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: s.accent }}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h2 className="text-lg font-black text-[#0D0D0D] uppercase tracking-tight mb-2">
                        {s.title}
                      </h2>
                      <p className="text-gray-500 text-sm leading-relaxed mb-5">{s.desc}</p>

                      {/* Highlights */}
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-6">
                        {s.highlights.map((h) => (
                          <li key={h} className="flex items-center gap-2 text-xs font-bold text-[#0D0D0D] uppercase tracking-wide">
                            <span
                              className="w-2 h-2 flex-shrink-0 border-2 border-black"
                              style={{ backgroundColor: s.accent }}
                            />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href={`/services/${s.slug}`}
                        className="btn-brutal text-xs"
                        style={{
                          backgroundColor: s.accent,
                          color: "#fff",
                          borderColor: "#0D0D0D",
                        }}
                      >
                        Explore {s.title} <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CTABanner />
    </main>
  );
}
