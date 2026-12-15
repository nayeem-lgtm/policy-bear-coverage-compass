import { useEffect } from "react";

const STEP_MS = 90;

/**
 * Fades up every `[data-reveal]` element as it scrolls into view.
 * `data-reveal="2"` delays it by two steps for a staggered group.
 * Content stays visible without JavaScript and for reduced-motion visitors.
 */
export function useScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          const step = Number(el.dataset["reveal"]) || 0;
          el.style.animationDelay = `${step * STEP_MS}ms`;
          el.dataset["revealState"] = "shown";
          el.addEventListener(
            "animationend",
            () => {
              el.dataset["revealState"] = "done";
              el.style.animationDelay = "";
            },
            { once: true },
          );
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    let firstScan = true;
    const scan = () => {
      const fresh = document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal-state])");
      for (const el of fresh) {
        // On first load, leave what is already on screen alone so nothing flashes.
        if (firstScan && el.getBoundingClientRect().top < window.innerHeight) {
          el.dataset["revealState"] = "done";
          continue;
        }
        el.dataset["revealState"] = "hidden";
        io.observe(el);
      }
      firstScan = false;
    };

    scan();
    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(scan);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, []);
}
