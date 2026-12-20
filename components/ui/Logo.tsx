import { site } from "@/lib/site";

/** Building blocks: three placed, one outlined — the next thing we're about to build. */
export function LogoMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <rect x="2" y="13" width="9" height="9" rx="2.5" fill="currentColor" />
      <rect x="13" y="13" width="9" height="9" rx="2.5" fill="currentColor" />
      <rect x="13" y="2" width="9" height="9" rx="2.5" fill="#7c5cff" />
      <rect x="3" y="3" width="7" height="7" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.4 2" />
    </svg>
  );
}

export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={26} className="text-white" />
      <span className="text-[17px] font-extrabold tracking-[-0.03em]">{site.name}</span>
    </span>
  );
}
