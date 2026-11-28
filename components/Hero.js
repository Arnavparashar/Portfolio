import { Fragment, useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import resumeData from "../lib/resumeData";

// Hero cut-out. To swap in a new photo, change these three values.
// It is never displayed larger than its natural size (see maxWidth/maxHeight below).
const PHOTO = {
  src: "/IMG_8604-removebg-preview.png",
  width: 456,
  height: 528,
};

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Renders text as masked words; after layout each word is tagged with its
   visual line number so lines can slide up one after another. */
function Words({ text, className }) {
  return (
    <span className={className}>
      {text.split(" ").map((w, i, all) => (
        <Fragment key={i}>
          <span className="word">
            <span className="word-inner">{w}</span>
          </span>
          {i < all.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

export default function Hero() {
  const titleRef = useRef(null);
  const parallaxRef = useRef(null);

  // Measure the headline (runs before paint, again once fonts load and on resize):
  //  - number its visual lines, so they can slide up one after another
  //  - give each word of the gradient line its slice of ONE gradient that spans
  //    the whole visual line (each word is its own clip box for the animation,
  //    so a single background-clip:text on the parent can't reach the text)
  useIsoLayoutEffect(() => {
    const title = titleRef.current;
    if (!title) return undefined;

    const measure = () => {
      const lines = [];
      let lastTop = null;
      title.querySelectorAll(".word").forEach((w) => {
        const top = w.offsetTop;
        if (lastTop === null || Math.abs(top - lastTop) > 4) {
          lines.push([]);
          lastTop = top;
        }
        w.style.setProperty("--li", lines.length - 1);
        lines[lines.length - 1].push(w);
      });

      lines.forEach((ws) => {
        const accent = ws.filter((w) => w.closest(".hero-title-accent"));
        if (!accent.length) return;
        const left = Math.min(...accent.map((w) => w.offsetLeft));
        const right = Math.max(...accent.map((w) => w.offsetLeft + w.offsetWidth));
        accent.forEach((w) => {
          const inner = w.firstElementChild;
          inner.style.setProperty("--grad-w", `${right - left}px`);
          inner.style.setProperty("--grad-x", `${left - w.offsetLeft}px`);
        });
      });
    };

    measure();
    document.fonts?.ready.then(measure);
    let frame = 0;
    const onResize = () => {
      if (!frame) frame = window.requestAnimationFrame(() => { frame = 0; measure(); });
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Parallax: the circle drifts down at a fraction of scroll speed (max 40px)
  useEffect(() => {
    const el = parallaxRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = Math.min(window.scrollY * 0.2, 40);
      el.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero relative overflow-hidden pt-16 md:pt-20">
      <div className="wrap hero-grid relative">
        {/* Left column */}
        <div className="hero-copy relative z-20">
          <p className="eyebrow hero-eyebrow">Software &amp; AI Engineer</p>

          <h1 ref={titleRef} className="hero-title display mt-6" aria-label="Software that scales. AI that ships.">
            <Words text="Software that scales." className="block text-fg" />
            <Words text="AI that ships." className="block hero-title-accent" />
          </h1>

          <p className="hero-text mt-7 max-w-[460px] text-[17px] leading-[1.6] text-muted">
            I'm Arnav Parashar — a GenAI engineer and Technology Consultant at EY, focused on building production-grade AI systems, multi-agent pipelines, and data-driven solutions for enterprise environments.
          </p>
          {/* Resume button, directly under the intro paragraph */}
          <a
            href={resumeData.downloadUrl}
            target="_blank"
            rel="noreferrer"
            className="hero-resume"
          >
            Download resume <span aria-hidden="true">↓</span>
          </a>
        </div>

        {/* Right column: accent-gradient circle with the cut-out in front */}
        <div className="hero-visual relative z-10">
          <div ref={parallaxRef} className="hero-parallax" aria-hidden="true">
            <div className="hero-circle" />
          </div>
          <Image
            src={PHOTO.src}
            alt="Arnav Parashar"
            width={PHOTO.width}
            height={PHOTO.height}
            quality={90}
            priority
            sizes="(min-width: 1024px) 640px, (min-width: 768px) 400px, 86vw"
            className="hero-photo"
            style={{ maxWidth: `${PHOTO.width}px`, maxHeight: `${PHOTO.height}px` }}
          />

        </div>

        {/* Giant name BEHIND the photo (name row z-0 < visual z-10). */}
        <div className="hero-name-wrap">
          <div className="hero-name-row relative z-0">
            <p className="hero-name display text-fg">
              <span className="hero-name-line"><span className="hero-name-inner">Arnav</span></span>{" "}
              <span className="hero-name-line"><span className="hero-name-inner">Parashar</span></span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
