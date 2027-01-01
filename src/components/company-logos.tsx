import { useRef } from "react";

type Company = {
  name: string;
  logo: string;
  // Round tile for logos that are circles themselves, like a university seal.
  round?: boolean;
};

// Every logo is a 200x200 square. Logos on a white background are trimmed and
// centred at about 70% of the tile so they line up with the full-bleed ones;
// round logos fill the whole square and get a round tile.
// Ordered so the best-known names (Traveloka, Dekoruma, ITB) sit in the
// middle of the strip when the page first loads.
const COMPANIES: Company[] = [
  { name: "Kargo Tech", logo: "/companies/kargo.webp" },
  { name: "Traveloka", logo: "/companies/traveloka.webp" },
  { name: "Dekoruma", logo: "/companies/dekoruma.webp" },
  { name: "ITB", logo: "/companies/itb.webp", round: true },
  { name: "Sembly", logo: "/companies/sembly.webp" },
  { name: "Bersihin", logo: "/companies/bersihin.webp" },
  { name: "STOQO", logo: "/companies/stoqo.webp" },
  { name: "Chatbiz", logo: "/companies/chatbiz.webp" },
  { name: "eHealth", logo: "/companies/ehealth.webp" },
];

function LogoList({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-8 pr-8 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0"
    >
      {COMPANIES.map((company) => (
        <li key={company.name} className="flex shrink-0 items-center gap-3">
          <span
            className={`flex size-10 shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm shadow-slate-300/60 ${
              company.round ? "rounded-full" : "rounded-xl"
            }`}
          >
            <img
              src={company.logo}
              alt=""
              width={40}
              height={40}
              draggable={false}
              decoding="async"
              className="size-full object-contain"
            />
          </span>
          <span className="text-sm font-semibold text-slate-700">
            {company.name}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function CompanyLogos() {
  const track = useRef<HTMLDivElement>(null);
  const lastX = useRef(0);

  function moveBy(pixels: number) {
    const strip = track.current;
    const animation = strip?.getAnimations()[0];
    const duration = animation?.effect?.getComputedTiming().duration;
    if (!strip || !animation || typeof duration !== "number") return;

    // One cycle covers one of the two identical lists. Seek the existing
    // animation so it resumes from the drop point, even across the seam.
    const cycleWidth = strip.getBoundingClientRect().width / 2;
    const time =
      Number(animation.currentTime) - (pixels / cycleWidth) * duration;
    animation.currentTime = ((time % duration) + duration) % duration;
  }

  return (
    <section aria-label="Companies I've worked at" className="mx-auto mt-8">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.19em] text-slate-600">
        Where I've worked
      </p>
      <div
        role="group"
        aria-label="Company logos"
        aria-keyshortcuts="ArrowLeft ArrowRight"
        tabIndex={0}
        className="group mt-4 cursor-grab touch-pan-y touch-pinch-zoom overflow-hidden rounded-xl select-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] focus-visible:outline-2 focus-visible:outline-sky-600 active:cursor-grabbing motion-reduce:cursor-auto motion-reduce:touch-auto motion-reduce:[mask-image:none]"
        onPointerDown={(event) => {
          if (
            !event.isPrimary ||
            event.button !== 0 ||
            !track.current?.getAnimations().length
          )
            return;
          lastX.current = event.clientX;
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
          moveBy(event.clientX - lastX.current);
          lastX.current = event.clientX;
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          moveBy(event.key === "ArrowLeft" ? 160 : -160);
        }}
      >
        <div
          ref={track}
          className="flex w-max animate-logo-marquee group-hover:[animation-play-state:paused] group-active:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none"
        >
          <LogoList />
          <div className="contents motion-reduce:hidden">
            <LogoList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
