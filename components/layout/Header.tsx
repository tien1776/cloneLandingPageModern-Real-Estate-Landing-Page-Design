"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { LogoLink } from "@/components/ui/Logo";
import { EASE } from "@/lib/motion";

const NAV_ITEMS = [
  { label: "Home", href: "/#home" },
  { label: "Properties", href: "/#properties" },
  { label: "Services", href: "/#services" },
  { label: "About", href: "/#about" },
  { label: "Insights", href: "/#insights" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      toggleRef.current?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-canvas/95 backdrop-blur-xl transition-[border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line shadow-[0_12px_36px_-26px_rgba(24,16,12,0.35)]"
            : "border-transparent"
        }`}
      >
        <div className="container-livly grid h-20 grid-cols-[1fr_auto] items-center gap-6 lg:h-[88px] lg:grid-cols-[1fr_auto_1fr]">
          <LogoLink
            className="justify-self-start"
            onClick={() => setMenuOpen(false)}
          />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative rounded-md py-1 text-sm font-medium text-copy transition-colors duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-brand after:transition-transform after:duration-300 hover:text-ink hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3 justify-self-end">
            <Link
              href="/#contact"
              className="group hidden h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand lg:inline-flex"
            >
              Get in Touch
              <ArrowUpRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>

            <button
              ref={toggleRef}
              type="button"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors duration-300 hover:border-brand-pale hover:text-brand lg:hidden"
            >
              {menuOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Rendered outside <header>: its backdrop-blur would otherwise become the
          containing block for this fixed-position overlay. */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0.2 : 0.4, ease: EASE }}
            className="fixed inset-x-0 bottom-0 top-20 z-40 flex flex-col overflow-y-auto overscroll-contain border-t border-line bg-canvas px-5 pb-8 pt-5 lg:hidden"
          >
            <nav aria-label="Mobile primary">
              <ul className="divide-y divide-line">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-baseline gap-4 py-4 font-display text-[1.75rem] font-bold tracking-[-0.03em] text-ink transition-colors duration-300 hover:text-brand"
                    >
                      <span className="w-6 font-sans text-[11px] font-semibold tracking-[0.16em] text-brand">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8">
              <Link
                href="/#contact"
                onClick={() => setMenuOpen(false)}
                className="group inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-brand px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-ink"
              >
                Get in Touch
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
              <p className="mt-5 text-center text-xs text-copy">
                Or email us at{" "}
                <a
                  href="mailto:hello@livly.homes"
                  className="font-semibold text-ink underline-offset-4 hover:underline"
                >
                  hello@livly.homes
                </a>
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
