"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.fromTo(
      el,
      { y: 20 },
      { y: 0, duration: 0.35, ease: "power3.out", clearProps: "all" }
    );
  }, [pathname]);

  return (
    <div ref={ref} className="pt-16 lg:pt-[72px]">
      {children}
    </div>
  );
}
