"use client";

import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RevealOptions {
  direction?: "up" | "left" | "right";
  stagger?: number;
  delay?: number;
  duration?: number;
  distance?: number;
  start?: string;
}

export function useGsapReveal(
  containerRef: RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  const {
    direction = "up",
    stagger = 0.08,
    delay = 0,
    duration = 0.6,
    distance = 50,
    start = "top 82%",
  } = options;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = containerRef.current;
      if (!el) return;
      const targets = el.children.length > 0 ? Array.from(el.children) : [el];
      const x = direction === "left" ? -distance : direction === "right" ? distance : 0;
      const y = direction === "up" ? distance : 0;

      // Set ALL targets to initial state immediately so no card is ahead of others
      gsap.set(targets, { opacity: 0, x, y });

      gsap.to(targets, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        ease: "power3.out",
        stagger,
        delay,
        clearProps: "opacity,x,y,transform",
        scrollTrigger: { trigger: el, start, once: true },
      });
    });
    return () => ctx.revert();
  }, [containerRef, direction, stagger, delay, duration, distance, start]);
}

export function useGsapRevealSingle(
  ref: RefObject<HTMLElement | null>,
  options: RevealOptions = {}
) {
  const {
    direction = "up",
    delay = 0,
    duration = 0.6,
    distance = 40,
    start = "top 85%",
  } = options;

  useEffect(() => {
    const ctx = gsap.context(() => {
      const el = ref.current;
      if (!el) return;
      const x = direction === "left" ? -distance : direction === "right" ? distance : 0;
      const y = direction === "up" ? distance : 0;

      gsap.set(el, { opacity: 0, x, y });
      gsap.to(el, {
        opacity: 1,
        x: 0,
        y: 0,
        duration,
        ease: "power3.out",
        delay,
        clearProps: "opacity,x,y,transform",
        scrollTrigger: { trigger: el, start, once: true },
      });
    });
    return () => ctx.revert();
  }, [ref, direction, delay, duration, distance, start]);
}
