import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/ui/CTABanner";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <ServicesGrid />
      <WhyUs />
      <Testimonials />
      <CTABanner />
    </main>
  );
}
