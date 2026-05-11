import { ClipboardList, SlidersHorizontal, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    step: "01",
    title: "Get Your Free Quote",
    description:
      "Fill out our simple 2-minute form with basic information about what you want to cover. No commitment required.",
  },
  {
    icon: SlidersHorizontal,
    step: "02",
    title: "Choose Your Plan",
    description:
      "Our experts will present you with the best coverage options tailored to your needs and budget. Compare plans side-by-side.",
  },
  {
    icon: ShieldCheck,
    step: "03",
    title: "Get Covered Instantly",
    description:
      "Sign up online or with an agent, make your first payment, and receive your policy documents instantly. Coverage starts same day.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#1B3A6B]/10 text-[#1B3A6B] text-sm font-semibold mb-4">
            Simple Process
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-[#1B3A6B] mb-4">
            Get Covered in 3 Easy Steps
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            We've made getting insurance straightforward. No complicated
            paperwork, no lengthy wait times.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-[#1B3A6B] to-[#F5A623] z-0" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={step.step}
                className="relative flex flex-col items-center text-center group z-10"
              >
                {/* Step number bubble */}
                <div className="relative mb-6">
                  <div className="w-32 h-32 rounded-full bg-[#1B3A6B] flex items-center justify-center shadow-xl group-hover:bg-[#F5A623] transition-colors duration-300">
                    <Icon className="w-12 h-12 text-white" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-9 h-9 rounded-full bg-[#F5A623] text-white text-sm font-bold flex items-center justify-center shadow-md">
                    {index + 1}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1B3A6B] mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-500 leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 rounded-xl bg-[#1B3A6B] text-white font-bold text-lg hover:bg-[#152d54] transition-colors shadow-lg hover:shadow-xl"
          >
            Start Your Free Quote Now
          </a>
        </div>
      </div>
    </section>
  );
}
