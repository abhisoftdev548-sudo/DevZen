"use client";

import { getLenis } from "@/lib/lenis";
import { ArrowUp } from "./ui/Icons";

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => {
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: "smooth" });
      }}
      className="group flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-black transition-colors hover:bg-violet hover:text-white"
    >
      Back to top
      <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
    </button>
  );
}
