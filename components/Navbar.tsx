"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogoMark } from "./ui/Logo";
import { ArrowRight } from "./ui/Icons";
import { navItems, site } from "@/lib/site";

type Section = "home" | "work" | "services";
const sectionIds = ["home", "work", "services", "team"] as const;

/** Which nav item is active: route-based, plus scroll-spy on the home page. */
function useActiveKey(pathname: string): string {
  const [section, setSection] = useState<Section>("home");

  useEffect(() => {
    if (pathname !== "/") return;
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const id = e.target.id;
            setSection(id === "team" ? "home" : (id as Section));
          }
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  if (pathname === "/") return section;
  if (pathname.startsWith("/about") || pathname.startsWith("/members")) return "about";
  if (pathname.startsWith("/contact")) return "contact";
  return "";
}

export default function Navbar() {
  const pathname = usePathname();
  const active = useActiveKey(pathname);
  const [open, setOpen] = useState(false);

  // Close the mobile menu on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // Lock scroll + Escape to close while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const keyOf = (item: (typeof navItems)[number]) => item.section ?? item.label.toLowerCase();

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-50 flex justify-center px-3 sm:top-4">
        <nav aria-label="Primary" className="pointer-events-auto flex w-full max-w-fit items-center gap-2">
          <Link
            href="/"
            aria-label={`${site.name} — home`}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/10 bg-panel/95 text-white transition-colors hover:border-violet"
          >
            <LogoMark size={24} />
          </Link>

          {/* Desktop pill */}
          <ul className="hidden items-center gap-0.5 rounded-full border border-white/10 bg-panel/95 p-1.5 md:flex">
            {navItems.map((item) => {
              const isActive = active === keyOf(item);
              return (
                <li key={item.label} className="relative">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive ? "text-black" : "text-white/70 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-full bg-white"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="relative">{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* CTA */}
          <Link
            href="/contact"
            className="group hidden h-12 items-center gap-1 rounded-full border border-white/10 bg-panel/95 pl-1.5 pr-1.5 md:flex"
          >
            <span className="rounded-full bg-violet px-5 py-2.5 text-sm font-semibold text-white transition-colors group-hover:bg-white group-hover:text-black">
              Let&apos;s talk
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet text-white transition-colors group-hover:bg-white group-hover:text-black">
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>

          {/* Mobile bar */}
          <div className="ml-auto flex h-12 flex-1 items-center justify-between gap-3 rounded-full border border-white/10 bg-panel/95 pl-5 pr-1.5 md:hidden">
            <span className="text-[15px] font-extrabold tracking-[-0.03em]">{site.name}</span>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black"
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-0.5 w-4 bg-black transition-all duration-300 ${open ? "top-1/2 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-4 bg-black transition-all duration-300 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-40 flex flex-col bg-black px-6 pb-10 pt-28 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <ul className="flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => {
                const isActive = active === keyOf(item);
                return (
                  <motion.li
                    key={item.label}
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-baseline justify-between border-b border-white/10 py-4 text-5xl font-black tracking-[-0.04em] ${
                        isActive ? "text-violet" : "text-white"
                      }`}
                    >
                      {item.label}
                      <span className="font-mono text-xs font-medium tracking-widest text-white/40">0{i + 1}</span>
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="flex h-14 items-center justify-center gap-2 rounded-full bg-violet text-base font-semibold"
            >
              Let&apos;s talk <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
