import { useEffect } from "react";
import { useRouter } from "next/router";

/*
 * Scroll reveals without a dependency.
 *
 * Markup API:
 *   data-reveal="fade" | "up" | "mask" | "rise"   element animates in once
 *   style={{ "--rd": "120ms" }}                     optional delay
 *   data-stagger="80" on a parent                   children with data-reveal get
 *                                                   index * 80ms added to their delay
 *   <MaskLines lines={[...]} />                     heading lines that slide up from a clip edge
 *
 * Elements are revealed when 15% of them is visible (or, for elements taller
 * than the viewport, when they fill 15% of it). Afterwards the data-reveal
 * attribute is removed so hover transitions behave normally again.
 */

const REVEAL_MS = 500;
const MASK_STEP_MS = 80;

function readMs(el, prop) {
  const v = getComputedStyle(el).getPropertyValue(prop);
  return parseFloat(v) || 0;
}

export function useScrollReveal() {
  const { asPath } = useRouter();

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("js") || root.classList.contains("no-motion")) return undefined;
    root.classList.add("motion-ready");

    // Stagger children of [data-stagger] containers
    document.querySelectorAll("[data-stagger]").forEach((container) => {
      const step = Number(container.dataset.stagger) || 80;
      const base = readMs(container, "--rd");
      Array.from(container.children)
        .filter((el) => el.hasAttribute("data-reveal"))
        .forEach((el, i) => el.style.setProperty("--rd", `${base + i * step}ms`));
    });

    const finish = (el) => {
      const lines = el.querySelectorAll(".mask-inner").length;
      const total = readMs(el, "--rd") + REVEAL_MS + Math.max(0, lines - 1) * MASK_STEP_MS + 100;
      window.setTimeout(() => {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-visible");
      }, total);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const tallEnough = entry.intersectionRect.height >= window.innerHeight * 0.15;
          if (entry.intersectionRatio < 0.15 && !tallEnough) return;
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
          finish(entry.target);
        });
      },
      { threshold: [0, 0.05, 0.1, 0.15, 0.25, 0.5] }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [asPath]);
}

/* Heading lines that slide up from behind a clip edge, one after another. */
export function MaskLines({ lines, lineClassName = [] }) {
  return lines.map((line, i) => (
    <span key={i} className="mask-line">
      <span className={`mask-inner ${lineClassName[i] || ""}`} style={{ "--mi": i }}>
        {line}
      </span>
    </span>
  ));
}
