"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "./Icons";

type Variant = "light" | "violet" | "outline";

type Props = {
  href?: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: "right" | "up-right" | false;
  className?: string;
  /** Rendered as a non-interactive "soon" pill when there's no href. */
  disabledLabel?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
};

const styles: Record<Variant, string> = {
  light: "bg-white text-black hover:bg-violet hover:text-white",
  violet: "bg-violet text-white hover:bg-white hover:text-black",
  outline: "border border-white/20 text-white hover:border-white hover:bg-white hover:text-black",
};

export default function Button({
  href,
  children,
  variant = "light",
  arrow = "up-right",
  className = "",
  disabledLabel,
  type = "button",
  onClick,
  disabled,
}: Props) {
  const Arrow = arrow === "right" ? ArrowRight : ArrowUpRight;
  const inner = (
    <>
      <span>{children}</span>
      {arrow ? (
        <span className="overflow-hidden">
          <Arrow className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </span>
      ) : null}
    </>
  );
  const cls = `group/btn inline-flex h-12 items-center gap-2.5 rounded-full px-6 text-[15px] font-semibold transition-colors duration-300 ${styles[variant]} ${className}`;

  let el: ReactNode;
  if (!href) {
    if (disabledLabel !== undefined) {
      el = (
        <span
          aria-disabled="true"
          className={`inline-flex h-12 cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-white/15 px-6 text-[15px] font-semibold text-white/40 ${className}`}
        >
          {children}
          <span className="font-mono text-[10px] uppercase tracking-widest">{disabledLabel}</span>
        </span>
      );
    } else {
      el = (
        <button type={type} onClick={onClick} disabled={disabled} className={`${cls} disabled:cursor-not-allowed disabled:opacity-60`}>
          {inner}
        </button>
      );
    }
  } else if (href.startsWith("/") || href.startsWith("#")) {
    el = (
      <Link href={href} className={cls} onClick={onClick}>
        {inner}
      </Link>
    );
  } else {
    el = (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <motion.span className="inline-flex" whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>
      {el}
    </motion.span>
  );
}
