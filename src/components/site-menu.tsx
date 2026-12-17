"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type CSSProperties, useEffect } from "react";
import { SOCIALS } from "@/lib/socials";

type SiteMenuProps = {
  id: string;
  open: boolean;
  links: { href: string; label: string }[];
  onClose: () => void;
};

const EASE = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

// Phone navigation, read as a broadcast rundown: the sheet unfolds from the
// top, a signal line runs across it, and each segment slides up into its slot
// while its type widens from folded to open.
export function SiteMenu({ id, open, links, onClose }: SiteMenuProps) {
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onClose);

    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onClose);
    };
  }, [open, onClose]);

  const all = [{ href: "/", label: "Home" }, ...links];
  const t = (duration: number, delay = 0) => ({
    duration: reduceMotion ? 0 : duration,
    delay: reduceMotion ? 0 : delay,
    ease: EASE,
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          id={id}
          aria-label="Menu"
          data-lenis-prevent
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)", transition: t(0.8) }}
          exit={{ clipPath: "inset(0 0 100% 0)", transition: t(0.6, 0.15) }}
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto overscroll-contain bg-ink text-paper lg:hidden"
        >
          {/* Signal line: the feed coming up. */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1, transition: t(1.1, 0.15) }}
            exit={{ scaleX: 0, transition: t(0.3) }}
            className="absolute inset-x-0 top-14 h-px origin-left bg-signal"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: t(0.6, 0.35) }}
            exit={{ opacity: 0, transition: t(0.2) }}
            className="mt-14 flex items-center justify-between px-4 pt-3 pb-5 font-mono text-[11px] tracking-wide text-paper/50 uppercase"
          >
            <span>Rundown</span>
            <span>{pad(all.length)} Segments</span>
          </motion.div>

          <motion.ol
            initial="closed"
            animate="open"
            exit="closed"
            variants={{
              open: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.06,
                  delayChildren: reduceMotion ? 0 : 0.2,
                },
              },
              closed: {
                transition: {
                  staggerChildren: reduceMotion ? 0 : 0.03,
                  staggerDirection: -1,
                },
              },
            }}
            className="flex flex-1 flex-col px-4"
          >
            {all.map(({ href, label }, i) => {
              const current = pathname === href;
              return (
                <li
                  key={href}
                  className="flex min-h-14 flex-1 border-t border-paper/15 last:border-b"
                >
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={current ? "page" : undefined}
                    className="group relative flex w-full items-center gap-4 overflow-hidden py-2"
                  >
                    {/* Touch/hover wash that sweeps in from the left. */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 origin-left scale-x-0 bg-paper/[0.06] transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 group-active:scale-x-100"
                    />
                    <motion.span
                      variants={{
                        open: { y: "0%", opacity: 1, transition: t(0.7) },
                        closed: { y: "100%", opacity: 0, transition: t(0.3) },
                      }}
                      className="w-6 shrink-0 font-mono text-[11px] text-paper/40 tabular-nums group-aria-[current=page]:text-signal"
                    >
                      {pad(i + 1)}
                    </motion.span>
                    <motion.span
                      variants={{
                        open: { y: "0%", transition: t(0.9) },
                        closed: { y: "110%", transition: t(0.35) },
                      }}
                      style={{ "--i": i } as CSSProperties}
                      className="menu-word stretch min-w-0 flex-1 text-[min(8.4vw,4rem)] leading-none font-extrabold tracking-tight whitespace-nowrap transition-[--wdth] duration-700 ease-out [--wdth:82] group-hover:[--wdth:100] group-focus-visible:[--wdth:100] group-aria-[current=page]:text-signal"
                    >
                      {label}
                    </motion.span>
                    <motion.span
                      variants={{
                        open: { opacity: 1, x: 0, transition: t(0.7, 0.1) },
                        closed: { opacity: 0, x: -8, transition: t(0.2) },
                      }}
                      className="relative shrink-0 font-mono text-[10px] uppercase"
                    >
                      {current ? (
                        <span className="flex items-center gap-1.5 rounded-full border border-signal/60 px-2 py-1 text-signal">
                          <span className="size-1.5 animate-pulse rounded-full bg-signal" />
                          On air
                        </span>
                      ) : (
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-4 text-paper/40 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-paper"
                        />
                      )}
                    </motion.span>
                  </Link>
                </li>
              );
            })}
          </motion.ol>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0, transition: t(0.7, 0.55) }}
            exit={{ opacity: 0, transition: t(0.2) }}
            className="flex items-end justify-between gap-4 px-4 pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] font-mono text-[11px] tracking-wide uppercase"
          >
            <span className="max-w-[16ch] leading-relaxed text-paper/50">
              Media. Technology. Culture. Experiences.
            </span>
            <span className="flex gap-3">
              {SOCIALS.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline"
                >
                  {label}
                </a>
              ))}
            </span>
          </motion.div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
