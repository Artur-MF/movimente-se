"use client";

import { useEffect } from "react";

const animatedSections = [
  ".section-heading", ".activity-card", ".activity-group__header", ".impact-item", ".step",
  ".info-card", ".split__media", ".institutional-banner", ".timeline article",
  ".team-directory__top", ".team-tabs", ".person-card", ".cta-band__inner",
].join(", ");

export function RevealSections() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(`#conteudo :is(${animatedSections})`));
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("is-visible");
        observer.unobserve(target);
      }
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

    for (const element of elements) {
      const siblings = Array.from(element.parentElement?.children ?? []);
      const order = siblings.indexOf(element);
      element.classList.add("reveal-ready", `reveal-delay-${order % 4}`);
      if (element.offsetParent !== null && element.getBoundingClientRect().top < window.innerHeight * 0.92) {
        element.classList.add("is-visible");
      } else {
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove(
        "reveal-ready", "is-visible", "reveal-delay-0", "reveal-delay-1", "reveal-delay-2", "reveal-delay-3",
      ));
    };
  }, []);

  return null;
}
