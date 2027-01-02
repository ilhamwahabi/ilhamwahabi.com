import { usePostHog } from "@posthog/react";
import { useEffect, useRef } from "react";

export function useSectionView<T extends HTMLElement>(
  event: "contact_section_viewed" | "blog_end_reached",
  slug?: string,
) {
  const ref = useRef<T>(null);
  const posthog = usePostHog();

  useEffect(() => {
    const target = ref.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < 0.5) return;
        observer.disconnect();
        posthog.capture(event, slug ? { slug } : undefined);
      },
      { threshold: 0.5, rootMargin: "-64px 0px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [event, posthog, slug]);

  return ref;
}
