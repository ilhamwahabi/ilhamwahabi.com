import { Link, createFileRoute } from "@tanstack/react-router";
import { usePostHog } from "@posthog/react";
import { CompanyLogos } from "#/components/company-logos";
import { YEARS_OF_EXPERIENCE } from "#/const";
import { featureFlags } from "#/lib/feature-flags";
import { textHighlightClass, withTextHighlight } from "#/lib/highlight";
import { getSeoHead } from "#/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    ...getSeoHead({
      title: "",
      description: "UI Engineer based in Jakarta, Indonesia",
      url: "",
      keywords: "about,contact,tentang,hubungi",
    }),
  }),
  component: Index,
});

function Index() {
  const posthog = usePostHog();

  return (
    <div className="py-10">
      <section className="mx-auto grid max-w-3xl items-center gap-10 rounded-[2.5rem] border border-white/80 bg-white/75 p-6 shadow-xl shadow-slate-200/60 backdrop-blur md:grid-cols-[1.15fr_0.85fr] md:p-10 lg:p-14">
        <div>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-6xl">
            Hi, I'm <span className="text-sky-600">Ilham</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 md:text-xl md:leading-9">
            I'm an{" "}
            <span className={textHighlightClass}>experienced software engineer</span>{" "}
            who has built apps that have made billions in revenue, served millions of users,
            and been used by thousands of enterprises.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              className="rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-300 transition hover:-translate-y-0.5 hover:bg-slate-800"
              to="/"
              hash="about"
              hashScrollIntoView={{ behavior: "smooth", block: "start" }}
              activeOptions={{ exact: true, includeHash: true }}
              onClick={() =>
                posthog.capture("home_cta_clicked", { cta: "about_me" })
              }
            >
              About me
            </Link>
            <Link
              className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700 hover:shadow-sm"
              to="/"
              hash="contact"
              hashScrollIntoView={{ behavior: "smooth", block: "start" }}
              activeOptions={{ exact: true, includeHash: true }}
              onClick={() =>
                posthog.capture("home_cta_clicked", { cta: "contact" })
              }
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-slate-950 to-slate-800 p-6 text-white shadow-2xl shadow-slate-300/70">
          <p className="text-sm uppercase tracking-[0.28em] text-sky-200">
            Currently
          </p>
          <p className="mt-4 text-2xl font-semibold leading-snug">
            Software Engineer at{" "}
            <a
              href="https://www.traveloka.com"
              target="_blank"
              rel="noreferrer"
              className="text-sky-300"
            >
              Traveloka
            </a>
            <img
              src="/traveloka-logo.png"
              alt="Traveloka"
              className="-mt-2 ml-1 inline-block h-8 w-8"
            />
          </p>
          <p className="mt-6 text-sm leading-7 text-slate-300">
            Part of the Bus & Train team. I develop customer-facing web,
            Android, and iOS apps, as well as internal tools.
          </p>
        </div>
      </section>

      <CompanyLogos />

      {featureFlags.aiCourses ? (
        <section className="mt-6 flex flex-col gap-6 rounded-[2rem] border border-sky-200/80 bg-gradient-to-br from-sky-50 to-white p-6 shadow-lg shadow-sky-100/80 md:flex-row md:items-center md:justify-between md:p-8 lg:mt-8">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-sky-600">
              Courses and consultation available
            </p>
            <p className="mt-3 text-2xl font-semibold text-slate-950">
              Achieve more with{"\u00A0"}AI
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600 md:text-base">
              I will teach you how to utilize AI so you can get more work done,
              faster, and simpler.
            </p>
          </div>
          <a
            className="inline-flex shrink-0 self-start rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-700 hover:shadow-md md:self-center"
            href="https://ai.ilhamwahabi.com"
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              posthog.capture("home_cta_clicked", { cta: "ai_site" })
            }
          >
            Learn more about AI
          </a>
        </section>
      ) : null}

      <AboutSection />
      <ContactSection />
    </div>
  );
}

function AboutSection() {
  return (
    <section className="mx-auto mt-8 max-w-3xl lg:mt-10">
      <h2
        id="about"
        className="scroll-mt-8 text-left text-sm font-semibold uppercase tracking-[0.28em] text-sky-600"
      >
        <Link
          to="/"
          hash="about"
          activeOptions={{ exact: true, includeHash: true }}
        >
          About
        </Link>
      </h2>
      <div className="mt-6 flex w-full flex-col items-start space-y-6 rounded-[2rem] border border-slate-200/90 bg-white/95 p-6 text-left text-base leading-8 text-slate-900 shadow-md shadow-slate-300/40 md:p-8 md:text-lg">
        <p>
          My name is Ilham Wahabi,{" "}
          <span className={textHighlightClass}>you can call me Ilham</span>. I'm
          a software engineer based in Indonesia 🇮🇩 .
        </p>
        <p>
          Currently I'm working as a{" "}
          <span className={textHighlightClass} tabIndex={0}>
            Frontend Engineer
          </span>{" "}
          at{" "}
          <span
            className={withTextHighlight(
              "group/tvk relative inline cursor-help underline decoration-slate-600 decoration-dotted decoration-2 underline-offset-[5px] outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2",
            )}
            tabIndex={0}
          >
            Traveloka
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-50 w-max max-w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-slate-200/90 bg-white p-2.5 opacity-0 shadow-lg shadow-slate-300/50 transition-opacity duration-200 group-hover/tvk:opacity-100 group-focus-within/tvk:opacity-100"
            >
              <img
                src="/traveloka-logo.png"
                alt="Traveloka logo"
                className="mx-auto block h-auto max-h-20 w-auto max-w-full"
                width={220}
                height={79}
                loading="lazy"
                decoding="async"
              />
            </span>
          </span>
          , a leading online travel platform in Southeast Asia.
        </p>
        <p>
          I'm graduated from{" "}
          <span
            className={withTextHighlight(
              "group/itb relative inline cursor-help underline decoration-slate-600 decoration-dotted decoration-2 underline-offset-[5px] outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2",
            )}
            tabIndex={0}
          >
            Institut Teknologi Bandung
            <span
              role="tooltip"
              className="pointer-events-none absolute bottom-[calc(100%+0.5rem)] left-1/2 z-50 w-max max-w-[min(18rem,calc(100vw-2rem))] -translate-x-1/2 rounded-xl border border-slate-200/90 bg-white p-2.5 opacity-0 shadow-lg shadow-slate-300/50 transition-opacity duration-200 group-hover/itb:opacity-100 group-focus-within/itb:opacity-100"
            >
              <img
                src="/itb-logo.png"
                alt="Institut Teknologi Bandung logo"
                className="mx-auto block h-auto max-h-20 w-auto max-w-full"
                width={220}
                height={88}
                loading="lazy"
                decoding="async"
              />
            </span>
          </span>{" "}
          with bachelor degree in Informatics (Computer Science).
        </p>
        <p>
          I have over{" "}
          <span className={textHighlightClass}>
            {YEARS_OF_EXPERIENCE} years of experience
          </span>{" "}
          as a software engineer especially on frontend web development. I have
          worked across various industries with companies based in Indonesia and
          Singapore, remote and on-site.
        </p>
        <div>
          <p>I've built:</p>
          <ul className="mt-2 list-disc space-y-1 pl-6 marker:text-slate-400">
            <li>A product-market-fit web app at an early-stage startup</li>
            <li>A frontend design system at a Series C e-commerce company</li>
            <li>A management dashboard at a Series B logistics company</li>
            <li>
              A customer-facing app used by millions of users at a unicorn
              company
            </li>
          </ul>
        </div>
        <p>
          I'm used to working in early stage startups, so I'm{" "}
          <span className={textHighlightClass}>
            experienced in building products from the scratch
          </span>{" "}
          and working in a fast-paced environment.
        </p>
        <p>
          I've been working in established companies too, so I know how to
          improve existing products and{" "}
          <span className={textHighlightClass}>
            comfortable with working in large & cross-functional teams
          </span>
          .
        </p>
        <p>
          I'm skilled at crafting clean and intuitive UIs, have
          experience in mentoring junior developers,{" "}
          <span className={textHighlightClass}>
            possess experiences in frontend performance optimization
          </span>
          , and have been utilizing AI to enhance my development workflow.
        </p>
        <p>
          Aside from coding, I enjoy reading books 📖 and playing badminton 🏸{" "}
          which helps keep my mind and body in excellent shape to produce
          high-quality work.
        </p>
        <details className="group w-full">
          <summary className="inline-flex cursor-pointer list-none items-center gap-1.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            More of my preferences
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 shrink-0 text-slate-400 transition duration-200 group-open:rotate-180"
              fill="none"
            >
              <path
                d="M4 6.25 8 10.25 12 6.25"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>
          <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-sky-600">
            <li>I don't drink coffee, but I like tea</li>
            <li>I don't like summer, but I like winter</li>
            <li>I don't like running, but I like swimming</li>
            <li>I don't like trading, but I like investing</li>
            <li>I don't like Windows, but I love Apple</li>
          </ul>
        </details>
      </div>
    </section>
  );
}

function ContactSection() {
  const posthog = usePostHog();

  return (
    <section className="mx-auto mt-8 max-w-3xl lg:mt-10">
      <h2
        id="contact"
        className="scroll-mt-8 text-left text-sm font-semibold uppercase tracking-[0.28em] text-sky-600"
      >
        <Link
          to="/"
          hash="contact"
          activeOptions={{ exact: true, includeHash: true }}
        >
          Contact
        </Link>
      </h2>
      <div className="mt-6 flex w-full flex-col items-start space-y-6 rounded-[2rem] border border-slate-200/90 bg-white/95 p-6 text-left text-base leading-8 text-slate-900 shadow-md shadow-slate-300/40 md:p-8 md:text-lg">
        <p>
          Let's connect on{" "}
          <a
            href="https://linkedin.com/in/ilhamwahabi"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-4"
            onClick={() => posthog.capture("contact_linkedin_clicked")}
          >
            LinkedIn
          </a>{" "}
          and{" "}
          <a
            href="https://x.com/ilhamwgx"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-4"
            onClick={() => posthog.capture("contact_x_clicked")}
          >
            X
          </a>
          !
        </p>
        <p>
          I'm{" "}
          <span className={textHighlightClass}>open to new opportunities</span>{" "}
          and willing to relocate. I'm particularly interested in building
          products that solve real problems for a large number of people. Feel
          free to reach out at{" "}
          <span className="font-semibold">hi@ilhamwahabi.com</span>.
        </p>
        <p>
          If you'd like to chat about career growth, interview preparation,
          software engineering, or product development, you can{" "}
          <a
            href="https://cal.com/ilham-wahabi/1-1"
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline underline-offset-4"
            onClick={() => posthog.capture("contact_meeting_booked")}
          >
            book a 1:1 consultation
          </a>{" "}
          with me. I'd be happy to share what I've learned along the way.
        </p>
        <p>Thanks for stopping by!</p>
      </div>
    </section>
  );
}
