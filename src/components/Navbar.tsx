"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export function BrandLogo() {
  return (
    <Link
      href="#home"
      className="group inline-flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
      aria-label={`${siteConfig.brand.name} — Home`}
    >
      <span className="relative flex h-9 w-9 items-center justify-center border border-[#FF6B24]/60 bg-[#151515] transition-colors group-hover:border-[#FF6B24] group-hover:bg-[#FF6B24]/10">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-[#FF6B24]"
        >
          <path
            d="M4 6H20V9.5H8.5V11.5H16.5V15H8.5V19H4V6Z"
            fill="currentColor"
          />
          <rect x="16" y="15" width="4" height="4" fill="#FFFFFF" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-xl sm:text-2xl font-extrabold uppercase tracking-[0.06em] text-white">
          {siteConfig.brand.name}
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#A1A1AA]">
          {siteConfig.brand.tagline}
        </span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#090909]/92 backdrop-blur-md border-b border-white/10"
          : "bg-gradient-to-b from-[#090909]/85 to-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20">
        <BrandLogo />

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-9"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#A1A1AA] transition-colors hover:text-white focus:outline-none focus-visible:text-white"
            >
              {item.label}
              <span
                className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-[#FF6B24] transition-transform duration-200 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          {siteConfig.demo.isDemo ? (
            <span className="hidden xl:inline-flex items-center border border-white/15 bg-[#151515]/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#A1A1AA]">
              {siteConfig.demo.studioBrand} · Demo 01
            </span>
          ) : null}
          <a
            href="#membership"
            className="inline-flex items-center gap-1.5 bg-[#FF6B24] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#090909] transition-colors hover:bg-[#ff7e42] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Join Now
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex md:hidden items-center justify-center h-10 w-10 border border-white/15 bg-[#151515] text-white transition-colors hover:border-[#FF6B24] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6B24]"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-white/10 bg-[#090909]/98 px-4 pb-6 pt-4"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:text-[#FF6B24]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-3">
              <a
                href="#membership"
                onClick={handleNavClick}
                className="inline-flex w-full items-center justify-center gap-2 bg-[#FF6B24] px-5 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#090909] transition-colors hover:bg-[#ff7e42]"
              >
                Join Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className="inline-flex w-full items-center justify-center border border-white/20 bg-[#151515] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-[#FF6B24]"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
