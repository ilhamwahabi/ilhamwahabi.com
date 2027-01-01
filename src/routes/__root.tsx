/// <reference types="vite/client" />
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import NProgress from "nprogress";
import {
  HeadContent,
  Link,
  Scripts,
  createRootRoute,
  useRouterState,
} from "@tanstack/react-router";
import { PostHogProvider, usePostHog } from "@posthog/react";
import {
  FaGithub,
  FaGoodreads,
  FaLinkedin,
  FaTiktok,
  FaXTwitter,
} from "react-icons/fa6";

import { blogLanguage } from "#/lib/seo";
import appCss from "../styles.css?url";
import nProgressStyles from "nprogress/nprogress.css?url";

function NotFound() {
  return (
    <div className="p-16 text-center">
      <h1 className="text-2xl font-medium">Not found</h1>
      <p className="mt-4 text-gray-600">
        The page you are looking for does not exist.
      </p>
    </div>
  );
}

const AnimatedNavLink = ({
  to,
  hash,
  children,
  isSelected,
  onPointerEnter,
  onClick,
  setLinkRef,
}: {
  to: NavLinkItem["to"];
  hash?: NavSection;
  children: React.ReactNode;
  isSelected: boolean;
  onPointerEnter: () => void;
  onClick: () => void;
  setLinkRef: (node: HTMLAnchorElement | null) => void;
}) => {
  return (
    <Link
      ref={setLinkRef}
      className={`relative z-10 block rounded-full px-3 py-2 text-sm font-semibold transition duration-300 md:px-4 ${
        isSelected ? "text-white" : "text-slate-600 hover:text-slate-950"
      }`}
      onPointerEnter={onPointerEnter}
      onClick={onClick}
      to={to}
      hash={hash}
      hashScrollIntoView={hash ? sectionScrollOptions : undefined}
      activeOptions={{ exact: true, includeHash: true }}
    >
      {children}
    </Link>
  );
};

type NavSection = "about" | "contact";

type NavLinkItem = {
  key: string;
  to: "/" | "/blog" | "/talk" | "/project";
  hash?: NavSection;
  label: string;
};

// About and Contact are sections of the home page, so they link to its headings.
const navLinks: NavLinkItem[] = [
  { key: "/", to: "/", label: "Home" },
  { key: "/#about", to: "/", hash: "about", label: "About" },
  { key: "/blog", to: "/blog", label: "Blog" },
  { key: "/talk", to: "/talk", label: "Talks" },
  { key: "/project", to: "/project", label: "Projects" },
  { key: "/#contact", to: "/", hash: "contact", label: "Contact" },
];

const sectionScrollOptions: ScrollIntoViewOptions = {
  behavior: "smooth",
  block: "start",
};

const getActiveNavPath = (pathname: string, hash: string) => {
  const section = navLinks.find(
    (link) => link.hash && pathname === link.to && hash === link.hash,
  );
  if (section) return section.key;

  return navLinks.find(
    (link) =>
      !link.hash && (pathname === link.to || pathname.startsWith(`${link.to}/`)),
  )?.key;
};

// Clicking a section link whose hash is already in the URL doesn't change the
// route, so nothing would scroll; scroll to the heading by hand instead.
const scrollToCurrentSection = (
  link: NavLinkItem,
  pathname: string,
  hash: string,
) => {
  if (!link.hash || pathname !== link.to || hash !== link.hash) return;
  document.getElementById(link.hash)?.scrollIntoView(sectionScrollOptions);
};

function HamburgerIcon({ isOpen }: { isOpen: boolean }) {
  const lineClass =
    "absolute left-0 h-0.5 w-3.5 rounded-full bg-current transition-all duration-300 ease-out";

  return (
    <span className="relative block h-3 w-3.5 shrink-0" aria-hidden>
      <span
        className={`${lineClass} ${
          isOpen
            ? "top-1/2 -translate-y-1/2 rotate-45"
            : "top-0"
        }`}
      />
      <span
        className={`${lineClass} top-1/2 -translate-y-1/2 ${
          isOpen ? "scale-x-0 opacity-0" : ""
        }`}
      />
      <span
        className={`${lineClass} ${
          isOpen
            ? "top-1/2 -translate-y-1/2 -rotate-45"
            : "bottom-0"
        }`}
      />
    </span>
  );
}

function Navigation({ pathname, hash }: { pathname: string; hash: string }) {
  const activePath = getActiveNavPath(pathname, hash);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [selectedPath, setSelectedPath] = useState(activePath);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [pill, setPill] = useState({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    opacity: 0,
  });

  const movePillTo = (path?: string) => {
    const container = containerRef.current;
    const link = path ? linkRefs.current[path] : null;

    if (!container || !link) {
      setPill((current) => ({ ...current, opacity: 0 }));
      return;
    }

    const containerRect = container.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();

    setPill({
      left: linkRect.left - containerRect.left,
      top: linkRect.top - containerRect.top,
      width: linkRect.width,
      height: linkRect.height,
      opacity: 1,
    });
  };

  useEffect(() => {
    setSelectedPath(activePath);
    setIsMobileMenuOpen(false);
    movePillTo(activePath);
  }, [activePath]);

  useEffect(() => {
    const handleResize = () => movePillTo(selectedPath);

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [selectedPath]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        mobileMenuRef.current?.contains(event.target)
      ) {
        return;
      }

      setIsMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isMobileMenuOpen]);

  return (
    <div ref={mobileMenuRef} className="relative">
      <button
        type="button"
        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full transition duration-300 focus:outline-none focus:ring-2 focus:ring-slate-950/20 md:hidden ${
          isMobileMenuOpen
            ? "bg-slate-950 text-white"
            : "bg-slate-950/5 text-slate-700 hover:bg-slate-950 hover:text-white"
        }`}
        aria-controls="mobile-navigation"
        aria-expanded={isMobileMenuOpen}
        aria-label={
          isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
      >
        <HamburgerIcon isOpen={isMobileMenuOpen} />
      </button>

        {isMobileMenuOpen ? (
          <nav
            id="mobile-navigation"
            className="absolute right-0 top-full z-40 mt-3 w-52 origin-top-right animate-mobile-menu-in rounded-2xl border border-white/80 bg-white/95 p-2 text-sm font-semibold shadow-xl shadow-slate-300/40 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.key}
                to={link.to}
                hash={link.hash}
                hashScrollIntoView={
                  link.hash ? sectionScrollOptions : undefined
                }
                activeOptions={{ exact: true, includeHash: true }}
                aria-current={activePath === link.key ? "page" : undefined}
                className={`block rounded-xl px-4 py-3 transition duration-200 ${
                  activePath === link.key
                    ? "bg-slate-950 text-white"
                    : "text-slate-700 hover:bg-slate-950/5 hover:text-slate-950"
                }`}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollToCurrentSection(link, pathname, hash);
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}

        <nav
          ref={containerRef}
          className="relative hidden items-center justify-center gap-1 rounded-full bg-slate-950/5 p-1 text-sm md:flex"
          onPointerLeave={(e) => {
            // On real devices, touch often ends with a container pointerleave while
            // the route has not updated yet, which snapped the pill back to the old
            // tab and caused a visible wiggle. Mouse hover still resets when leaving.
            if (e.pointerType === "touch") return;
            setSelectedPath(activePath);
            movePillTo(activePath);
          }}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-slate-950 shadow-sm transition-[height,opacity,transform,width] duration-300 ease-out"
            style={{
              height: pill.height,
              opacity: pill.opacity,
              transform: `translate(${pill.left}px, ${pill.top}px)`,
              width: pill.width,
            }}
          />
          {navLinks.map((link) => (
            <AnimatedNavLink
              key={link.key}
              to={link.to}
              hash={link.hash}
              isSelected={selectedPath === link.key}
              onPointerEnter={() => {
                setSelectedPath(link.key);
                movePillTo(link.key);
              }}
              onClick={() => scrollToCurrentSection(link, pathname, hash)}
              setLinkRef={(node) => {
                linkRefs.current[link.key] = node;
              }}
            >
              {link.label}
            </AnimatedNavLink>
          ))}
        </nav>
    </div>
  );
}

export const Route = createRootRoute({
  notFoundComponent: NotFound,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: nProgressStyles },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "/favicon.svg",
      },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Ilham Wahabi RSS Feed",
        href: "/feed",
      },
    ],
  }),
  shellComponent: RootDocument,
});

function RootDocument({ children }: { children: ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const status = useRouterState({ select: (s) => s.status });
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const language = useRouterState({
    select: (s) => {
      const post = s.matches.find((match) => match.routeId === "/blog/$slug");
      return post?.loaderData ? blogLanguage(post.loaderData.blog) : "en";
    },
  });
  const hash = useRouterState({ select: (s) => s.location.hash });
  const hashScrollIntoView = useRouterState({
    select: (s) => s.location.state.__hashScrollIntoViewOptions,
  });

  useEffect(() => {
    if (status === "pending") NProgress.start();
    if (status === "idle") {
      NProgress.done();
      const target = hash ? document.getElementById(hash) : null;
      if (target) {
        target.scrollIntoView(
          hashScrollIntoView && typeof hashScrollIntoView === "object"
            ? hashScrollIntoView
            : { behavior: "instant", block: "start" },
        );
      } else {
        scrollRef.current?.scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }, [status, hash, hashScrollIntoView]);

  return (
    <html lang={language}>
      <head>
        <HeadContent />
      </head>
      <body className="bg-[#f7f4ef] font-roboto text-slate-800 antialiased">
        <PostHogProvider
          apiKey={import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN!}
          options={{
            api_host: "/ingest",
            ui_host: "https://us.posthog.com",
            defaults: "2025-05-24",
            capture_exceptions: true,
            opt_out_capturing_by_default: import.meta.env.DEV,
            debug: import.meta.env.DEV,
          }}
        >
          <div
            ref={scrollRef}
            className="relative flex min-h-svh w-full flex-col overflow-y-auto"
          >
            <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_18%_12%,rgba(14,165,233,0.18),transparent_28%),radial-gradient(circle_at_88%_18%,rgba(251,191,36,0.18),transparent_24%),linear-gradient(180deg,#fffaf3_0%,#f7f4ef_46%,#eef5f9_100%)]" />
            <header className="relative z-30 flex justify-center px-5 py-5 lg:py-8">
              <div className="flex w-full max-w-[60rem] items-center justify-between gap-3 rounded-full border border-white/80 bg-white/75 px-4 py-3 shadow-lg shadow-slate-200/50 backdrop-blur-xl md:px-5">
                <div className="text-center text-base font-semibold tracking-tight text-slate-950 lg:text-lg">
                  <Link
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-full px-2 py-1 transition hover:text-sky-700"
                    to="/"
                    activeOptions={{ exact: true, includeHash: true }}
                  >
                    <img
                      src="/favicon.svg"
                      alt=""
                      className="size-7 rounded-md"
                    />
                    Ilham Wahabi
                  </Link>
                </div>
                <Navigation pathname={pathname} hash={hash} />
              </div>
            </header>
            <main className="relative z-10 flex-1">
              <div className="mx-auto w-full max-w-5xl px-5">{children}</div>
            </main>
            <div className="relative z-10 px-5">
              <footer className="mx-auto mt-10 flex w-full max-w-3xl flex-col items-center gap-8 border-t border-slate-200/80 py-10 lg:mt-16">
                <nav
                  aria-label="Footer"
                  className="grid grid-cols-3 items-center gap-x-5 gap-y-3 text-center text-sm font-semibold text-slate-600 sm:flex sm:gap-x-6"
                >
                  {navLinks.map((link) => (
                    <Link
                      key={link.key}
                      className="transition hover:text-slate-950"
                      to={link.to}
                      hash={link.hash}
                      hashScrollIntoView={
                        link.hash ? sectionScrollOptions : undefined
                      }
                      activeOptions={{ exact: true, includeHash: true }}
                      onClick={() => scrollToCurrentSection(link, pathname, hash)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-wrap items-center justify-center gap-3 text-lg text-slate-600 md:text-xl">
                  <FooterSocialLinks />
                </div>
              </footer>
            </div>
          </div>
        </PostHogProvider>
        <Scripts />
      </body>
    </html>
  );
}

function FooterSocialLinks() {
  const posthog = usePostHog();

  const handleSocialClick = (platform: string) => {
    posthog.capture("social_link_clicked", { platform });
  };

  return (
    <>
      <a
        target="_blank"
        aria-label="GitHub"
        href="https://github.com/ilhamwahabi"
        rel="noreferrer"
        className="rounded-full bg-white/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950 hover:shadow-sm"
        onClick={() => handleSocialClick("github")}
      >
        <FaGithub />
      </a>
      <a
        target="_blank"
        aria-label="X"
        href="https://x.com/ilhamwgx"
        rel="noreferrer"
        className="rounded-full bg-white/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950 hover:shadow-sm"
        onClick={() => handleSocialClick("x")}
      >
        <FaXTwitter />
      </a>
      <a
        target="_blank"
        aria-label="TikTok"
        href="https://www.tiktok.com/@ilhamwgx"
        rel="noreferrer"
        className="rounded-full bg-white/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950 hover:shadow-sm"
        onClick={() => handleSocialClick("tiktok")}
      >
        <FaTiktok />
      </a>
      <a
        target="_blank"
        aria-label="LinkedIn"
        href="https://www.linkedin.com/in/ilhamwahabi"
        rel="noreferrer"
        className="rounded-full bg-white/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950 hover:shadow-sm"
        onClick={() => handleSocialClick("linkedin")}
      >
        <FaLinkedin />
      </a>
      <a
        target="_blank"
        aria-label="Goodreads"
        href="https://www.goodreads.com/ilhamwahabi"
        rel="noreferrer"
        className="rounded-full bg-white/70 p-3 transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-slate-950 hover:shadow-sm"
        onClick={() => handleSocialClick("goodreads")}
      >
        <FaGoodreads />
      </a>
    </>
  );
}
