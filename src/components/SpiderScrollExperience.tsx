"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Drop final transparent artwork into /public/assets/spiderman/ (see the
 * README.md in that folder) and point these two constants at the files.
 * Leave both `null` to keep the built-in placeholder illustration.
 */
const HANGING_IMAGE_SRC: string | null = "/assets/spiderman/spiderman-hanging.png";
const STANDING_IMAGE_SRC: string | null = "/assets/spiderman/spiderman-standing.png";
// Portrait aspect ratio of the art above — update if you swap in art with a
// different ratio.
const IMAGE_ASPECT = "3 / 4";
// Where the hanging artwork's own baked-in rope actually sits within the
// crop, as a fraction of the box width from its left edge — measured
// directly from spiderman-hanging.png's alpha channel (topmost visible
// pixels are at x=416-439 of 768, i.e. ~0.557), not the box's horizontal
// center. The rope starts at the very top row (y=0), so no vertical
// equivalent is needed. Re-measure and update this if the art changes.
const ROPE_X_FRACTION = 0.557;
// Which side of the viewport the thread/character is anchored to. The Hero's
// headline block runs the full height of the left column (unlike the right
// side, which only has the floating product-showcase card to dodge), so on
// "left" the entry fade is tied to clearing the Hero's actual measured
// height rather than a fixed fraction of total scroll — see heroSelector.
const SIDE: "left" | "right" = "left";

// Scroll-driven vertical travel range for the character, in vh units.
const TRAVEL_START_VH = 10;
// End stays well above the viewport's bottom corner (where the existing
// BackToTop / FloatingContact buttons live) so the landed pose + message
// never overlap them.
const TRAVEL_END_VH = 55;
// Portion of the story (0-1) spent transitioning hanging -> standing +
// revealing the final message. Keep close to 1 so most of the scroll is
// spent simply descending.
const LANDING_START = 0.82;
// How far through the Hero section's own height (0-1) the visitor must
// scroll before the character starts fading in / is fully visible. Keeps it
// off the headline text without depending on how tall the rest of the page is.
const ENTRY_FADE_START_OF_HERO = 0.65;
const ENTRY_FADE_END_OF_HERO = 0.95;

export type SpiderScrollExperienceProps = {
  /** Section the character "lands" at — drives the scroll end + final CTA. */
  endSelector?: string;
  /** Landmark whose approach fades the whole experience out, so it never sits on top of footer content/links. */
  footerSelector?: string;
  /** Hero landmark used to time the entry fade (see ENTRY_FADE_*_OF_HERO). */
  heroSelector?: string;
  ctaHref?: string;
  ctaLabel?: string;
  heading?: string;
  subheading?: string;
};

export default function SpiderScrollExperience({
  endSelector = "#contact",
  footerSelector = "footer",
  heroSelector = "#top",
  ctaHref = "#contact",
  ctaLabel = "Let's talk",
  heading = "You made it this far.",
  subheading = "Let's build something worth scrolling for.",
}: SpiderScrollExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const hangingRef = useRef<HTMLDivElement>(null);
  const standingRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const pegRef = useRef<SVGCircleElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const character = characterRef.current;
    const hanging = hangingRef.current;
    const standing = standingRef.current;
    const path = pathRef.current;
    const peg = pegRef.current;
    const message = messageRef.current;
    if (!root || !character || !hanging || !standing || !path || !peg || !message) return;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    let cleanup: (() => void) | null = null;

    const setupAnimated = () => {
      const ctx = gsap.context(() => {
        const state = { scrollP: 0, swayX: 0, swayR: 0, exitP: 0 };
        // Character is anchored via CSS `left`/`right`; its resting horizontal
        // center only changes on resize/breakpoint shifts, never per-frame —
        // cached here so render() never has to read layout (no reflow cost).
        // Rotation pivots from this same top-center point (see origin-top on
        // the element + the transformOrigin set below), so however much the
        // idle sway rotates the box, its top never moves — which is exactly
        // where the procedural thread and the artwork's own baked-in rope
        // are drawn to meet. That's what keeps them from drifting apart.
        let baseX = 0;
        let charW = 0;
        let charH = 0;
        let heroBottomPx = 0;

        const measure = () => {
          const cs = getComputedStyle(character);
          charW = character.offsetWidth;
          charH = character.offsetHeight;
          const boxLeft =
            SIDE === "left"
              ? parseFloat(cs.left) || 0
              : window.innerWidth - (parseFloat(cs.right) || 0) - charW;
          baseX = boxLeft + charW * ROPE_X_FRACTION;
          const heroEl = document.querySelector(heroSelector) as HTMLElement | null;
          heroBottomPx = heroEl ? heroEl.offsetTop + heroEl.offsetHeight : 0;
        };

        const render = () => {
          const vh = window.innerHeight;
          const p = state.scrollP;
          const eased = gsap.parseEase("power2.out")(p);
          const topPx = ((TRAVEL_START_VH + (TRAVEL_END_VH - TRAVEL_START_VH) * eased) / 100) * vh;
          const landP = gsap.utils.clamp(0, 1, (p - LANDING_START) / (1 - LANDING_START));
          const msgP = gsap.utils.clamp(0, 1, (landP - 0.35) / 0.65);

          // Entry fade is tied to how far past the Hero's own measured height
          // we've scrolled (in real pixels), not a fraction of total page
          // scroll — the Hero's left column is full of headline text for its
          // entire height, so this is what keeps the character off it
          // regardless of how long the rest of the page is.
          const heroP = heroBottomPx > 0 ? window.scrollY / heroBottomPx : 1;
          const entryFade = gsap.utils.clamp(
            0,
            1,
            (heroP - ENTRY_FADE_START_OF_HERO) / (ENTRY_FADE_END_OF_HERO - ENTRY_FADE_START_OF_HERO)
          );
          const exitFade = 1 - state.exitP;
          const fade = entryFade * exitFade;
          const interactive = msgP > 0.6 && state.exitP < 0.4;

          // Pure pendulum rotation around the fixed top-center pivot — no
          // horizontal translation, so the attachment point never moves.
          gsap.set(character, { y: topPx, rotation: state.swayR, opacity: fade });
          gsap.set(hanging, { opacity: 1 - landP });
          gsap.set(standing, { opacity: landP });
          gsap.set(path, { opacity: (1 - landP * 0.9) * fade });
          gsap.set(peg, { opacity: (1 - landP * 0.9) * fade });
          gsap.set(message, {
            y: topPx + charH + 16 + (1 - msgP) * 14,
            opacity: msgP * fade,
            pointerEvents: interactive ? "auto" : "none",
          });

          // Web thread: fixed anchor near the top edge -> the top of the character's
          // box (which is also the rotation pivot, so this point is exact even
          // mid-swing). The hanging artwork already draws its own thread from
          // there down to its hands; swayX only bows the curve for a little
          // "under tension" life, it never moves the endpoint itself.
          const cx = baseX;
          const cy = topPx;
          const ctrlX = baseX + state.swayX;
          const ctrlY = cy * 0.5;
          path.setAttribute("d", `M ${baseX} 0 Q ${ctrlX} ${ctrlY}, ${cx} ${cy}`);
          peg.setAttribute("cx", String(baseX));
        };

        // Pivot from the rope's actual attachment point (ROPE_X_FRACTION), not
        // the box's horizontal center — otherwise rotation alone reintroduces
        // the same drift this whole setup exists to prevent.
        gsap.set(character, { transformOrigin: `${ROPE_X_FRACTION * 100}% 0%` });
        measure();
        render();

        const st = ScrollTrigger.create({
          trigger: document.body,
          start: "top top",
          endTrigger: document.querySelector(endSelector) || document.body,
          end: document.querySelector(endSelector) ? "center center" : "bottom bottom",
          scrub: 0.6,
          onUpdate: (self) => {
            state.scrollP = self.progress;
          },
        });

        // Fade the whole experience out as the footer approaches so it
        // never sits fixed on top of footer links/text once landed.
        const footerEl = document.querySelector(footerSelector);
        const exitSt = footerEl
          ? ScrollTrigger.create({
              trigger: footerEl,
              start: "top 85%",
              end: "top 35%",
              scrub: 0.6,
              onUpdate: (self) => {
                state.exitP = self.progress;
              },
            })
          : null;

        const idle = gsap.to(state, {
          swayX: 7,
          swayR: 3.2,
          duration: 2.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });

        gsap.ticker.add(render);

        const onResize = () => {
          measure();
          ScrollTrigger.refresh();
        };
        window.addEventListener("resize", onResize);

        return () => {
          gsap.ticker.remove(render);
          window.removeEventListener("resize", onResize);
          idle.kill();
          st.kill();
          exitSt?.kill();
        };
      }, root);

      return () => ctx.revert();
    };

    const setupStatic = () => {
      const vh = window.innerHeight;
      const topPx = (TRAVEL_START_VH / 100) * vh;
      gsap.set(character, { y: topPx, x: 0, rotation: 0 });
      gsap.set(hanging, { opacity: 1 });
      gsap.set(standing, { opacity: 0 });
      gsap.set(path, { opacity: 0 });
      gsap.set(peg, { opacity: 0 });
      gsap.set(message, { opacity: 0, pointerEvents: "none" });
      return () => {};
    };

    const applyMode = (reduced: boolean) => {
      cleanup?.();
      cleanup = reduced ? setupStatic() : setupAnimated();
    };

    applyMode(mql.matches);
    const onChange = (e: MediaQueryListEvent) => applyMode(e.matches);
    mql.addEventListener("change", onChange);

    return () => {
      mql.removeEventListener("change", onChange);
      cleanup?.();
    };
  }, [endSelector, footerSelector, heroSelector]);

  return (
    <div
      ref={rootRef}
      className="pointer-events-none fixed inset-0 z-40"
      data-testid="spider-scroll-experience"
    >
      <svg className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="spiderWebGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(255,255,255,0.55)" />
            <stop offset="100%" stopColor="rgba(199,210,254,0.25)" />
          </linearGradient>
        </defs>
        <circle ref={pegRef} cx="0" cy="0" r="3" fill="rgba(255,255,255,0.5)" />
        <path ref={pathRef} d="" stroke="url(#spiderWebGrad)" strokeWidth="1.25" fill="none" strokeLinecap="round" />
      </svg>

      <div
        ref={characterRef}
        className={`absolute origin-top top-0 ${
          SIDE === "left"
            ? "left-0 sm:left-1 md:left-2 lg:left-3 xl:left-4 w-12 sm:w-14 md:w-16 lg:w-20 xl:w-24"
            : "right-3 sm:right-5 md:right-8 lg:right-12 w-12 sm:w-16 md:w-20 lg:w-24 xl:w-28"
        }`}
        style={{ aspectRatio: IMAGE_ASPECT }}
        aria-hidden="true"
      >
        <div ref={hangingRef} className="absolute inset-0">
          <CharacterArt pose="hanging" imageSrc={HANGING_IMAGE_SRC} />
        </div>
        <div ref={standingRef} className="absolute inset-0" style={{ opacity: 0 }}>
          <CharacterArt pose="standing" imageSrc={STANDING_IMAGE_SRC} />
        </div>
      </div>

      {/*
        Left-anchored, same side as the character. Unlike the right side (which
        has the Contact section's empty-below side panel to nestle into), the
        left side is the contact form itself at every breakpoint — there's no
        gutter wide enough for a normal card without landing on top of it. So
        this stays deliberately small/narrow (matching the character's own
        tight edge margin) and only shows once the viewport is wide enough for
        that margin to actually exist (2xl / 1536px+) — below that there's
        nowhere on the left it can sit without covering the form.
      */}
      <div
        ref={messageRef}
        className="absolute top-0 hidden 2xl:block w-28 opacity-0 left-3 text-left"
      >
        <div className="glass rounded-xl px-3 py-3">
          <p className="text-[9px] mono uppercase tracking-[0.2em] text-zinc-400">{heading}</p>
          <p className="mt-1.5 text-white text-sm font-medium tighter leading-snug">{subheading}</p>
          <a href={ctaHref} className="mt-3 inline-flex btn-primary text-[11px] !py-1.5 !px-3" data-testid="spider-cta">
            {ctaLabel}
          </a>
        </div>
      </div>
    </div>
  );
}

function CharacterArt({ pose, imageSrc }: { pose: "hanging" | "standing"; imageSrc: string | null }) {
  if (imageSrc) {
    return (
      <Image
        src={imageSrc}
        alt=""
        fill
        sizes="112px"
        className="object-contain drop-shadow-[0_8px_24px_rgba(79,70,229,0.35)]"
      />
    );
  }
  // Clearly-marked placeholder — swap in real art via HANGING_IMAGE_SRC / STANDING_IMAGE_SRC above.
  const gradId = `spiderCharGrad-${pose}`;
  return (
    <svg
      viewBox="0 0 100 100"
      className={`w-full h-full drop-shadow-[0_8px_24px_rgba(79,70,229,0.35)] transition-transform duration-300 ${
        pose === "hanging" ? "rotate-180" : ""
      }`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="34" r="16" fill={`url(#${gradId})`} />
      <path d="M40 32 Q50 40 60 32" stroke="#030303" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path
        d="M50 48 L38 82 M50 48 L62 82 M50 48 L50 86"
        stroke={`url(#${gradId})`}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M36 30 Q28 20 18 24 M64 30 Q72 20 82 24 M36 40 Q24 42 16 50 M64 40 Q76 42 84 50"
        stroke={`url(#${gradId})`}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />
    </svg>
  );
}
