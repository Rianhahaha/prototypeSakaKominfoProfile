"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import SmoothScrollLink from "./smooth-scroll-link";

const SECTION_IDS = ["home", "tentang", "krida", "berita"] as const;

type SectionId = (typeof SECTION_IDS)[number];

const NAV_ITEMS: ReadonlyArray<{ id: SectionId; label: string }> = [
  { id: "home", label: "Home" },
  { id: "tentang", label: "Tentang" },
  { id: "krida", label: "Krida" },
  { id: "berita", label: "Berita" },
];

const linkResetClass =
  "rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-4 focus-visible:ring-offset-background";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeSection, setActiveSection] = useState<SectionId | null>(
    isHome ? "home" : null,
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveSection(null);
      return;
    }

    let frameId = 0;

    const updateActiveSection = () => {
      frameId = 0;
      const probe = window.scrollY + window.innerHeight * 0.35;
      let current: SectionId = "home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (!element) continue;

        const top = element.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = id;
      }

      setActiveSection(current);
    };

    const handleScroll = () => {
      if (!frameId) frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    desktopQuery.addEventListener("change", handleBreakpointChange);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      desktopQuery.removeEventListener("change", handleBreakpointChange);
    };
  }, [menuOpen]);

  const homeHref = isHome ? "#home" : "/";
  const getSectionHref = (id: SectionId) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header className="fixed inset-x-0 top-0 z-50 text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-gradient-to-b from-black/65 via-black/20 to-transparent"
      />
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <SmoothScrollLink
          href={homeHref}
          onClick={() => setMenuOpen(false)}
          aria-label="Saka Kominfo Sleman - Beranda"
          className={`hover-transition flex shrink-0 items-center gap-3 opacity-80 drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] hover:opacity-100 ${linkResetClass}`}
        >
          <Image
            src="/logo.png"
            alt=""
            width={346}
            height={329}
            priority
            className="h-11 w-auto"
          />
          <span className="hidden font-Warp text-sm uppercase tracking-[0.12em] text-white sm:inline xl:text-base">
            Saka Kominfo Sleman
          </span>
        </SmoothScrollLink>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <SmoothScrollLink
                key={item.id}
                href={getSectionHref(item.id)}
                aria-current={isActive ? "location" : undefined}
                className={`hover-transition relative py-2 font-Warp text-sm uppercase tracking-[0.08em] drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] ${
                  isActive
                    ? "opacity-100"
                    : "opacity-50 hover:opacity-100 focus-visible:opacity-100"
                } ${linkResetClass}`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-main transition-transform duration-200 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </SmoothScrollLink>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((previous) => !previous)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="hover-transition inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/15 text-white opacity-80 backdrop-blur-sm hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background lg:hidden"
        >
          {menuOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${
          menuOpen ? "block" : "hidden"
        } border-y border-white/10 bg-[#01050b]/95 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md lg:hidden`}
      >
        <nav
          aria-label="Navigasi mobile"
          className="mx-auto flex w-full max-w-7xl flex-col gap-1 px-5 py-3 sm:px-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <SmoothScrollLink
                key={item.id}
                href={getSectionHref(item.id)}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive ? "location" : undefined}
                className={`hover-transition flex min-h-12 items-center justify-between rounded-xl px-3 font-Warp text-base uppercase tracking-[0.08em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main ${
                  isActive
                    ? "bg-white/[0.06] text-white"
                    : "text-white/50 hover:bg-white/[0.04] hover:text-white focus-visible:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-main shadow-[0_0_10px_rgba(20,196,255,0.8)]"
                  />
                )}
              </SmoothScrollLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
