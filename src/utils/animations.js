import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
  if (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) return;

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.from(element, {
      y: 65,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: element,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  });
}