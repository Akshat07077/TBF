"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns [ref, hasEntered].
 * hasEntered flips to true once the element enters the viewport and stays true.
 */
export function useInView(options?: IntersectionObserverInit) {
  const ref = useRef<HTMLElement | null>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || entered) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, ...options },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [entered, options]);

  return [ref, entered] as const;
}
