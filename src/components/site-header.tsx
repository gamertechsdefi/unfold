"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiteMenu } from "@/components/site-menu";

const LINKS = [
  { href: "/evolution", label: "The Evolution" },
  { href: "/what-we-do", label: "What We Do" },
  { href: "/work", label: "Our Work" },
  { href: "/plot-twist", label: "Plot Twist" },
  { href: "/what-we-believe", label: "What We Believe" },
  { href: "/whats-next", label: "What’s Next" },
  { href: "/be-part-of-it", label: "Be Part of It" },
];

const FPS = 25;
const PX_PER_FRAME = 4;

const pad = (n: number) => String(n).padStart(2, "0");

// Scroll position read out as broadcast timecode (HH:MM:SS:FF).
function toTimecode(scrollY: number) {
  const total = Math.floor(scrollY / PX_PER_FRAME);
  const seconds = Math.floor(total / FPS);
  return [
    pad(Math.floor(seconds / 3600)),
    pad(Math.floor(seconds / 60) % 60),
    pad(seconds % 60),
    pad(total % FPS),
  ].join(":");
}

export function SiteHeader() {
  const timecode = useRef<HTMLSpanElement>(null);
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const update = () => {
      if (timecode.current) {
        timecode.current.textContent = toTimecode(window.scrollY);
      }
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-4 py-4 font-mono text-xs tracking-wide text-white mix-blend-difference md:px-6">
        <div className="pointer-events-auto flex gap-5 uppercase">
          <Link href="/" className="font-medium" onClick={closeMenu}>
            Unfold
          </Link>
          <nav aria-label="Primary" className="hidden gap-5 lg:flex">
            {LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                aria-current={pathname === href ? "page" : undefined}
                className="underline-offset-4 hover:underline aria-[current=page]:underline"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex items-center gap-2 tabular-nums"
          >
            <span className="size-2 animate-pulse rounded-full bg-white" />
            <span ref={timecode}>00:00:00:00</span>
          </span>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((open) => !open)}
            className="group pointer-events-auto -my-1.5 flex cursor-pointer items-center gap-2.5 rounded-full border border-white/50 py-1.5 pr-3 pl-3.5 uppercase transition-colors active:bg-white/15 lg:hidden"
          >
            {/* Label rolls from Menu to Close like a split-flap. */}
            <span
              aria-hidden="true"
              className="relative h-[1lh] overflow-hidden"
            >
              <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-aria-expanded:-translate-y-1/2">
                <span>Menu</span>
                <span>Close</span>
              </span>
            </span>
            {/* Two bars that cross into an X. */}
            <span aria-hidden="true" className="relative block h-2 w-3.5">
              <span className="absolute inset-x-0 top-0 h-px bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-aria-expanded:translate-y-[3.5px] group-aria-expanded:rotate-45" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-white transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-aria-expanded:-translate-y-[3.5px] group-aria-expanded:-rotate-45" />
            </span>
          </button>
        </div>
      </header>
      <SiteMenu
        id="site-menu"
        open={menuOpen}
        links={LINKS}
        onClose={closeMenu}
      />
    </>
  );
}
