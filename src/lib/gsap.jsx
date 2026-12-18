import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const animasiGlobal = (container) => {
  const ctx = gsap.context(() => {
    gsap.utils.toArray(".gsapanimation").forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        y: 40,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: element,
          start: "top 90%",
          toggleActions: "play none none none",
        },
      });
    });
  }, container);

  return ctx;
};

export { gsap, ScrollTrigger };