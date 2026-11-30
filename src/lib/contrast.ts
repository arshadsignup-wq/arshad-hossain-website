/**
 * WCAG 2.x relative luminance and contrast ratio.
 *
 * The styleguide computes its ratios with this at build time rather than
 * printing numbers someone typed in. If a token changes, the published figure
 * changes with it and a failure cannot hide behind a stale comment.
 */

function channelToLinear(value: number): number {
  const c = value / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
}

export function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return (
    0.2126 * channelToLinear(r) +
    0.7152 * channelToLinear(g) +
    0.0722 * channelToLinear(b)
  );
}

export function contrast(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  const hi = Math.max(la, lb);
  const lo = Math.min(la, lb);
  return (hi + 0.05) / (lo + 0.05);
}

export type ContrastUse = "text" | "large" | "ui" | "decorative";

/** Threshold per use. Large text and UI boundaries need 3:1; body text 4.5:1. */
export function threshold(use: ContrastUse): number {
  return use === "text" ? 4.5 : use === "decorative" ? 0 : 3;
}

export function verdict(ratio: number, use: ContrastUse = "text") {
  const need = threshold(use);
  return {
    ratio,
    need,
    pass: ratio >= need,
    display: `${ratio.toFixed(2)}:1`,
  };
}

/** The palette, mirrored from global.css @theme. Single place the styleguide reads. */
export const tokens = {
  paper: "#F6F1EA",
  peach: "#FFE6DA",
  white: "#FFFFFF",
  ink: "#262626",
  muted: "#6C6760",
  line: "#E2D9CC",
  orange: "#FF7F47",
  "orange-ink": "#BD3900",
  inverse: "#2A2724",
  "on-inverse": "#F6F1EA",
  "on-inverse-muted": "#C9C0B4",
} as const;

export type TokenName = keyof typeof tokens;
