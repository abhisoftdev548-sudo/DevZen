/**
 * Inverse-radius corner piece used to build "notched" containers without
 * clip-paths or gradients. The filled area is the corner outside a quarter
 * circle, so a notch block flows smoothly into the container edge.
 *
 * Base orientation: the container's rounded corner sits at the TOP-RIGHT of the
 * box. Flip with the `flip` prop for the other corners.
 */
type Props = {
  size?: number;
  className?: string;
  /** "x" mirrors horizontally, "y" vertically, "xy" rotates 180°. */
  flip?: "x" | "y" | "xy";
  style?: React.CSSProperties;
};

const transforms = {
  x: "scaleX(-1)",
  y: "scaleY(-1)",
  xy: "scale(-1,-1)",
} as const;

export default function Fillet({ size = 24, className = "", flip, style }: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={`pointer-events-none absolute overflow-visible ${className}`}
      style={{ transform: flip ? transforms[flip] : undefined, ...style }}
    >
      {/* The thin stroke bleeds ~0.5px so no hairline seam shows against the notch block */}
      <path d="M0 0H100V100A100 100 0 0 0 0 0Z" fill="currentColor" stroke="currentColor" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  );
}
