"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Parses a stat string like "$2B+", "500K+", "25+", "4.9★", "98%", "50+"
 * into { prefix, number, suffix } so we can animate only the numeric part.
 */
function parseStat(value: string): { prefix: string; number: number; suffix: string } {
  const match = value.match(/^([^0-9]*)([0-9]+\.?[0-9]*)(.*)$/);
  if (!match) return { prefix: "", number: 0, suffix: value };
  return {
    prefix: match[1],
    number: parseFloat(match[2]),
    suffix: match[3],
  };
}

function formatDisplay(prefix: string, num: number, suffix: string): string {
  // Use decimal if original had a decimal point
  const formatted = Number.isInteger(num) ? Math.round(num).toString() : num.toFixed(1);
  return `${prefix}${formatted}${suffix}`;
}

interface UseCountUpOptions {
  duration?: number;
  start?: string;
}

/**
 * Animates a stat string value from 0 to its numeric part on ScrollTrigger.
 * Returns a ref to attach to the trigger element and the current display value.
 */
export function useCountUp(value: string, options: UseCountUpOptions = {}) {
  const { duration = 1.6, start = "top 85%" } = options;
  const triggerRef = useRef<HTMLDivElement>(null);
  const { prefix, number, suffix } = parseStat(value);
  const [display, setDisplay] = useState(`${prefix}0${suffix}`);

  useEffect(() => {
    const el = triggerRef.current;
    if (!el) return;

    const obj = { val: 0 };
    const isDecimal = !Number.isInteger(number);

    const tween = gsap.to(obj, {
      val: number,
      duration,
      ease: "power2.out",
      snap: { val: isDecimal ? 0.1 : 1 },
      onUpdate: () => {
        setDisplay(formatDisplay(prefix, obj.val, suffix));
      },
      onComplete: () => {
        setDisplay(value); // Ensure final value is exactly as specified
      },
      scrollTrigger: {
        trigger: el,
        start,
        once: true,
      },
    });

    return () => {
      tween.kill();
      ScrollTrigger.getAll()
        .filter((t) => t.vars.trigger === el)
        .forEach((t) => t.kill());
    };
  }, [value, duration, start, prefix, number, suffix]);

  return { triggerRef, display };
}
