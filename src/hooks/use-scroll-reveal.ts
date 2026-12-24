import { useEffect } from "react";

const STEP_MS = 70;

/** One-time scroll entrances without changing React-owned DOM attributes. */
export function useScrollReveal() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) return;

    const seen = new WeakSet<HTMLElement>();
    const animations = new Set<Animation>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          if (motion.matches) continue;
          const step = Math.min(Number(el.dataset["reveal"]) || 0, 3);
          const animation = el.animate(
            [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "none" }],
            {
              duration: window.innerWidth < 640 ? 450 : 650,
              delay: step * STEP_MS,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "backwards",
            },
          );
          animations.add(animation);
          animation.onfinish = () => {
            animations.delete(animation);
            animation.cancel();
          };
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.05 },
    );

    const scan = () => {
      for (const el of document.querySelectorAll<HTMLElement>("[data-reveal]")) {
        if (seen.has(el)) continue;
        seen.add(el);
        // Never hide existing content or animate the first screen during hydration.
        if (el.getBoundingClientRect().top < window.innerHeight) continue;
        io.observe(el);
      }
    };
    const stopMotion = () => {
      if (!motion.matches) return;
      io.disconnect();
      for (const animation of animations) animation.cancel();
      animations.clear();
    };

    scan();
    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    motion.addEventListener("change", stopMotion);

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
      motion.removeEventListener("change", stopMotion);
      for (const animation of animations) animation.cancel();
    };
  }, []);
}
