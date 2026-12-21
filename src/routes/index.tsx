import { Link, createFileRoute } from "@tanstack/react-router";
import { usePostHog } from "@posthog/react";
import {
  FiArrowDown,
  FiArrowRight,
  FiArrowUpRight,
  FiMail,
  FiMapPin,
} from "react-icons/fi";
import { CompanyLogos } from "#/components/company-logos";
import { YEARS_OF_EXPERIENCE } from "#/const";
import { featureFlags } from "#/lib/feature-flags";
import { getSeoHead } from "#/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    getSeoHead({
      title: "",
      description:
        "Ilham Wahabi is a frontend engineer at Traveloka based in Jakarta, Indonesia.",
      url: "",
      keywords: "about,contact,tentang,hubungi,portfolio,frontend engineer",
    }),
  component: Index,
});

function Index() {
  const posthog = usePostHog();

  return (
    <div className="mx-auto max-w-[60rem] pt-1 pb-2 md:pt-3">
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-white bg-[#fffefa] shadow-xl shadow-slate-300/30 md:rounded-[2.5rem]">
        <img
          src="/jakarta.svg"
          alt="A train passing Jakarta’s National Monument"
          width={600}
          height={400}
          fetchPriority="high"
          className="absolute inset-x-0 bottom-0 -z-10 h-[54vw] w-full object-cover object-bottom [mask-image:linear-gradient(transparent,black_21%)] md:left-auto md:h-full md:w-[59%] md:object-right-bottom md:[mask-image:linear-gradient(to_right,transparent_14%,black_37%)] lg:[mask-image:linear-gradient(to_right,transparent_6%,black_37%)]"
        />
        <div className="px-5 pt-8 pb-[calc(54vw+1rem)] min-[370px]:px-6 sm:px-10 md:w-[56%] md:py-11 lg:px-12 lg:py-12">
          <p className="flex items-center gap-1.5 text-sm font-medium text-slate-600">
            <FiMapPin className="text-sky-700" aria-hidden />
            Jakarta, Indonesia
          </p>
          <h1 className="mt-4 text-[clamp(2.25rem,11vw,4.5rem)] leading-[1.06] font-semibold tracking-[-0.065em] text-slate-950 md:text-[clamp(3.25rem,6.7vw,4.375rem)]">
            Hi, I’m{" "}
            <em className="font-[Georgia,serif] ml-[0.04em] text-[1.09em] font-normal tracking-[-0.06em] text-sky-700">
              Ilham.
            </em>
          </h1>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-pretty text-slate-600 lg:text-lg lg:leading-8">
            I’m a frontend engineer at{" "}
            <a
              href="https://www.traveloka.com"
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-slate-950 hover:text-sky-700"
            >
              Traveloka
            </a>
            . I build web and mobile apps that help people book bus and train
            tickets.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 min-[370px]:gap-x-5 sm:gap-x-7">
            <Link
              className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-3 py-3 min-[370px]:px-4 text-sm font-semibold text-white shadow-md shadow-slate-300/60 transition hover:bg-sky-800 sm:px-5"
              to="/"
              hash="contact"
              hashScrollIntoView={{ behavior: "smooth", block: "start" }}
              activeOptions={{ exact: true, includeHash: true }}
              onClick={() =>
                posthog.capture("home_cta_clicked", { cta: "contact" })
              }
            >
              Get in touch{" "}
              <FiMail className="hidden min-[360px]:block" aria-hidden />
            </Link>
            <Link
              className="inline-flex items-center gap-1.5 py-3 text-sm font-semibold text-slate-700 transition hover:text-sky-700"
              to="/"
              hash="about"
              hashScrollIntoView={{ behavior: "smooth", block: "start" }}
              activeOptions={{ exact: true, includeHash: true }}
              onClick={() =>
                posthog.capture("home_cta_clicked", { cta: "about_me" })
              }
            >
              About me <FiArrowDown aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <CompanyLogos />
      <SelectedWork />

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

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <AboutSection />
        <ContactSection />
      </div>
    </div>
  );
}

const heading =
  "text-xl min-[370px]:text-2xl font-semibold tracking-tight sm:text-3xl";

const selectedWork = [
  {
    name: "Traveloka",
    icon: "/companies/traveloka.webp",
    description: "Ticket booking and tools for the Bus & Train team",
    platform: "Web, Android & iOS",
    href: "https://www.traveloka.com",
  },
  {
    name: "Barakah Days",
    icon: "/projects/barakah-days-icon.png",
    description: "Islamic calendar and reminders in eight languages",
    platform: "iPhone app",
    to: "/project/barakah-days",
  },
  {
    name: "Scenerator",
    description: "A mockup tool for social posts and chats",
    platform: "Web app",
    href: "https://scenerator.com",
  },
] as const;

function SelectedWork() {
  const posthog = usePostHog();

  return (
    <section className="mt-8 rounded-[2rem] border border-white bg-white/80 px-5 pt-5 pb-1 shadow-lg shadow-slate-300/20 sm:px-9 sm:pt-7 sm:pb-3">
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <h2 className={heading}>Selected work</h2>
        <Link
          to="/project"
          className="inline-flex min-h-11 min-w-11 items-center justify-end gap-1.5 text-sm font-semibold text-sky-700 hover:text-sky-900"
        >
          <span className="max-[369px]:sr-only">All projects</span>
          <FiArrowRight aria-hidden />
        </Link>
      </div>
      <div className="mt-2 divide-y divide-slate-200">
        {selectedWork.map((work) => {
          const Arrow = "href" in work ? FiArrowUpRight : FiArrowRight;
          const props = {
            className: "group flex items-center gap-3 py-5 sm:gap-5",
            onClick: () =>
              posthog.capture("project_link_opened", {
                project_name: work.name,
              }),
          };
          const content = (
            <>
              {"icon" in work ? (
                <img
                  src={work.icon}
                  width={52}
                  height={52}
                  alt=""
                  className="size-11 shrink-0 rounded-xl sm:size-13"
                />
              ) : (
                <span
                  aria-hidden
                  className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#fbede2] font-[Georgia,serif] text-3xl font-bold text-[#be4419] sm:size-13"
                >
                  S
                </span>
              )}
              <span>
                <span className="block font-semibold tracking-tight text-slate-950 transition group-hover:text-sky-700 sm:text-lg">
                  {work.name}
                </span>
                <span className="mt-0.5 block text-sm text-pretty text-slate-600 sm:text-base">
                  {work.description}
                </span>
              </span>
              <span className="ml-auto hidden shrink-0 text-sm text-slate-500 md:block">
                {work.platform}
              </span>
              <Arrow
                aria-hidden
                className="ml-auto size-5 shrink-0 text-slate-500 transition group-hover:text-sky-700 md:ml-2"
              />
            </>
          );

          return "href" in work ? (
            <a
              key={work.name}
              href={work.href}
              target="_blank"
              rel="noreferrer"
              {...props}
            >
              {content}
            </a>
          ) : (
            <Link key={work.name} to={work.to} {...props}>
              {content}
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="px-2 pt-3 sm:px-9 lg:pr-0 lg:pt-7">
      <h2 id="about" className={`${heading} scroll-mt-8`}>
        <Link to="/" hash="about">
          About me
        </Link>
      </h2>
      <div className="mt-4 space-y-4 leading-7 text-pretty text-slate-700">
        <p>
          I studied Informatics at Institut Teknologi Bandung. For over{" "}
          {YEARS_OF_EXPERIENCE} years, I’ve worked with teams in Indonesia and
          Singapore, from early-stage startups to companies serving millions of
          people.
        </p>
        <p>
          I’ve built a design system for e-commerce and a dashboard for
          logistics teams. I also enjoy making interfaces faster and mentoring
          junior engineers.
        </p>
        <p>
          Away from the keyboard, I’m usually reading a book or playing
          badminton.
        </p>
        <details className="group text-sm">
          <summary className="inline-flex min-h-11 cursor-pointer font-semibold text-sky-700 list-none items-center gap-1.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
            A few more things about me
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
    <section className="rounded-[2rem] bg-gradient-to-br from-slate-950 to-slate-800 p-6 text-white shadow-lg shadow-slate-300/40 sm:p-8">
      <h2 id="contact" className={`${heading} scroll-mt-8`}>
        <Link to="/" hash="contact">
          Get in touch
        </Link>
      </h2>
      <p className="mt-4 leading-7 text-slate-300">
        I’m open to new opportunities and willing to relocate. Have a role in
        mind?
      </p>
      <a
        className="mt-3 inline-flex items-center gap-2 py-2 font-semibold text-sky-300 hover:text-sky-100"
        href="mailto:hi@ilhamwahabi.com"
      >
        <FiMail aria-hidden /> hi@ilhamwahabi.com
      </a>
      <p className="mt-4 border-t border-slate-600 pt-5 leading-7 text-slate-300">
        For career advice or interview prep,{" "}
        <a
          href="https://cal.com/ilham-wahabi/1-1"
          target="_blank"
          rel="noreferrer"
          className="font-semibold whitespace-nowrap text-white underline underline-offset-4 hover:text-sky-300"
          onClick={() => posthog.capture("contact_meeting_booked")}
        >
          book a 1:1 consultation
        </a>
        .
      </p>
      <div className="mt-4 flex gap-5 text-sm font-semibold">
        <a
          href="https://linkedin.com/in/ilhamwahabi"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 py-2 hover:text-sky-300"
          onClick={() => posthog.capture("contact_linkedin_clicked")}
        >
          LinkedIn <FiArrowUpRight aria-hidden />
        </a>
        <a
          href="https://x.com/ilhamwgx"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 py-2 hover:text-sky-300"
          onClick={() => posthog.capture("contact_x_clicked")}
        >
          X <FiArrowUpRight aria-hidden />
        </a>
      </div>
    </section>
  );
}
