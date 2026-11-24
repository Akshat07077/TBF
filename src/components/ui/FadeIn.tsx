"use client";

import { useInView } from "@/hooks/useInView";
import { type CSSProperties, type ElementType, type ReactNode } from "react";

type AnimVariant = "fade-up" | "fade-in" | "scale-in" | "slide-left" | "slide-right" | "count-up";

interface FadeInProps {
  children: ReactNode;
  variant?: AnimVariant;
  delay?: number;       // ms
  duration?: number;    // ms
  className?: string;
  as?: ElementType;
}

export function FadeIn({
  children,
  variant = "fade-up",
  delay = 0,
  duration = 600,
  className = "",
  as: Tag = "div",
}: FadeInProps) {
  const [ref, entered] = useInView();

  const style: CSSProperties = entered
    ? { animationDelay: `${delay}ms`, animationDuration: `${duration}ms` }
    : { opacity: 0 };

  return (
    <Tag
      ref={ref}
      className={`${entered ? `anim-${variant}` : ""} ${className}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
