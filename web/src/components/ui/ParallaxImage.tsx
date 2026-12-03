"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

export interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fill?: boolean;
  /** Maximum displacement fraction (recommended 0.018–0.035). Default: 0.026 */
  strength?: number;
  /** Motion trigger: "auto" | "hover" | "gyro" | "scroll" | combinations. Default: "auto" */
  trigger?: string;
  /** Motion when idle: "none" | "sway". Default: "none" */
  idle?: "none" | "sway";
  /** Depth-of-field blur amount (0–1). Default: undefined (off) */
  focusBlur?: number;
  /** When focusBlur shows: "always" | "hover". Default: "hover" when focusBlur is set */
  focusBlurOn?: "always" | "hover";
  /** Focal plane depth (0 = far, 1 = near). Default: 0.5 */
  focusDepth?: number;
  /** Smoothing time constant in ms. Default: 150 */
  smoothing?: number;
  /** Disable GPU parallax and fall back to standard <img>. */
  disabled?: boolean;
  loading?: "eager" | "lazy";
  "aria-hidden"?: boolean;
}

function isExternalUrl(src: string): boolean {
  return /^https?:\/\//i.test(src);
}

export function ParallaxImage({
  src,
  alt,
  className = "",
  style,
  fill = false,
  strength = 0.026,
  trigger = "auto",
  idle = "none",
  focusBlur,
  focusBlurOn,
  focusDepth,
  smoothing,
  disabled = false,
  loading = "lazy",
  "aria-hidden": ariaHidden,
}: ParallaxImageProps) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const isDisabled = disabled || reducedMotion;
  const external = isExternalUrl(src);
  const fillClasses = fill ? "absolute inset-0 w-full h-full" : "";
  const combinedClassName = `block ${fillClasses} ${className}`.trim();

  if (isDisabled) {
    return (
      <img
        src={src}
        alt={alt}
        className={combinedClassName}
        style={style}
        loading={loading}
        crossOrigin={external ? "anonymous" : undefined}
        aria-hidden={ariaHidden}
      />
    );
  }

  return (
    <img-auto-parallax
      src={src}
      alt={alt}
      className={combinedClassName}
      style={style}
      strength={strength}
      trigger={trigger}
      idle={idle}
      focus-blur={focusBlur}
      focus-blur-on={focusBlur !== undefined ? (focusBlurOn ?? "hover") : undefined}
      focus-depth={focusDepth}
      smoothing={smoothing}
      loading={loading}
      crossorigin={external ? "anonymous" : undefined}
      aria-hidden={ariaHidden}
    />
  );
}
