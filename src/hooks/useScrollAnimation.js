import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const useScrollAnimation = (ref, options = {}, deps = []) => {
  useEffect(() => {
    if (!ref.current) return;

    const elements = Array.isArray(ref.current)
      ? ref.current
      : [ref.current];

    const ctx = gsap.context(() => {
      elements.forEach((el) => {
        if (!el) return;

        gsap.from(el, {
          opacity: 0,
          y: 80,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          ...options,
        });
      });
    });

    return () => ctx.revert();
  }, deps);
};

export default useScrollAnimation;