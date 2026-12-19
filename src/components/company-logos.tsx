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
  return (
    <section
      aria-label="Companies I've worked at"
      className="mx-auto mt-8 max-w-3xl lg:mt-10"
    >
      <p className="text-center text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
        Where I've worked
      </p>
      <div className="group mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:[mask-image:none]">
        <div className="flex w-max animate-logo-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          <LogoList />
          <div className="contents motion-reduce:hidden">
            <LogoList hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
