import { type SVGProps } from "react";

/**
 * DOT brand mark — matches the uploaded logo:
 * a rectangular vertical slab, a right-side half-arc forming the "D",
 * and a signature dot at the lower-left.
 */
export default function BrandMark({
  className,
  size = 26,
  ...props
}: SVGProps<SVGSVGElement> & { size?: number }) {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 62 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect
        x="17"
        y="8"
        width="12"
        height="52"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
      <path
        d="M29 8 A26 26 0 0 1 29 60"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="none"
      />
      <circle cx="10" cy="58" r="3.2" fill="currentColor" />
    </svg>
  );
}
