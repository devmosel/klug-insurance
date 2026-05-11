import { Car, Home, Heart, Activity, Briefcase, Plane, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Car,
    title: "Auto Insurance",
    description:
      "Comprehensive coverage for your vehicle against accidents, theft, and natural disasters. Drive with confidence.",
    color: "bg-blue-50",
    iconColor: "text-[#1B3A6B]",
    href: "#contact",
  },
  {
    icon: Home,
    title: "Home Insurance",
    description:
      "Protect your home and belongings from fire, theft, floods, and liability. Your biggest asset deserves the best.",
    color: "bg-amber-50",
    iconColor: "text-[#F5A623]",
    href: "#contact",
  },
  {
    icon: Heart,
    title: "Life Insurance",
    description:
      "Secure your family's financial future. Term and whole life policies that give you and your loved ones peace of mind.",
    color: "bg-red-50",
    iconColor: "text-red-500",
    href: "#contact",
  },
  {
    icon: Activity,
    title: "Health Insurance",
    description:
      "Individual and family health plans with wide network coverage. Stay healthy without worrying about costs.",
    color: "bg-green-50",
    iconColor: "text-green-600",
    href: "#contact",
  },
  {
    icon: Briefcase,
    title: "Business Insurance",
    description:
      "Protect your business from liability, property damage, and employee risks. Focus on growth, we handle the risk.",
    color: "bg-purple-50",
    iconColor: "text-purple-600",
    href: "#contact",
  },
  {
    icon: Plane,
    title: "Travel Insurance",
    description:
      "Trip cancellations, medical emergencies abroad, lost luggage — travel anywhere knowing you're fully protected.",
    color: "bg-sky-50",
    iconColor: "text-sky-500",
    href: "#contact",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B3A6B]/10 text-[#1B3A6B] text-sm font-semibold mb-4">
            Our Coverage
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3A6B] mb-4">
            Insurance for Every Stage of Life
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            From the everyday to the unexpected, we offer coverage solutions
            that adapt to your needs and your budget.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-2xl border border-gray-100 p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white"
              >
                <div
                  className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6`}
                >
                  <Icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-[#1B3A6B] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 leading-relaxed mb-6">
                  {service.description}
                </p>
                <a
                  href={service.href}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#F5A623] hover:gap-2 transition-all"
                >
                  Learn More <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
