import { BRAND } from "@/data/portfolio";

// Pure-CSS reveal: the previous implementation gated the overlay's
// disappearance behind React hydration (useEffect -> setTimeout -> setState),
// which meant the opaque, full-viewport overlay stayed painted over the LCP
// content until JS finished loading/parsing/hydrating on the client, no
// matter how short the timer was. A CSS animation starts as soon as the
// element is painted, independent of hydration, so the hero underneath
// becomes visible on a fixed, predictable schedule.
export default function Loader() {
  return (
    <div
      className="loader-overlay fixed inset-0 z-[100] bg-[#030303] flex items-center justify-center overflow-hidden"
      data-testid="loader"
      aria-hidden="true"
    >
      <div className="grid-bg absolute inset-0 opacity-40" />
      <div className="glow-orb w-[380px] h-[380px]" style={{ background: "#4F46E5", opacity: 0.35 }} />

      <div className="relative text-center px-6">
        <div className="text-[10px] mono uppercase tracking-[0.3em] text-zinc-400">
          Loading portfolio
        </div>

        <div className="mt-6 text-4xl md:text-6xl font-medium tighter text-white">
          {BRAND.name}
        </div>

        <div className="loader-bar mt-10 h-[2px] w-56 mx-auto origin-left bg-gradient-to-r from-indigo-500 to-cyan-400" />
      </div>
    </div>
  );
}
