"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRef, useState } from "react";
import { WlrNavLink } from "@/components/chrome/wlr-nav-link";
import { siteConfig } from "../../site-config";

const estimateLabel = "Schedule a Free Electrical Estimate";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";
const navLink = `inline-flex min-h-11 items-center whitespace-nowrap rounded-sm hover:text-[var(--primary)] ${focus}`;

export default function SiteHeader({ className = "" }: { theme?: string; variant?: string; className?: string } = {}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const links = siteConfig.header.nav?.links ?? [];

  return (
    <header
      className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] ${className}`}
      onKeyDown={(event) => {
        if (event.key === "Escape" && menuOpen && !event.defaultPrevented) {
          setMenuOpen(false);
          menuToggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-20 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-8">
        <Link href="/" aria-label="Brightline Electrical Co." data-track-label="logo" onClick={() => setMenuOpen(false)} className={`shrink-0 rounded-sm ${focus}`}>
          <img src="/assets/brand/logo.png" alt="Brightline Electrical Co." loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
          <span className="sr-only">Brightline Electrical Co.</span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden min-w-0 flex-1 flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-sm font-semibold lg:flex xl:gap-x-8 xl:text-base">
          {links.map((link) => <WlrNavLink key={link.href} link={link} className={navLink} />)}
        </nav>
        <div className="flex shrink-0 items-center">
          <button
            type="button"
            data-track-label="header_schedule_estimate"
            onClick={() => window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "book", ctaLabel: estimateLabel } }))}
            className={`min-h-11 shrink-0 whitespace-nowrap rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:brightness-110 xl:px-6 ${focus} ${menuOpen ? "absolute inset-x-6 top-[calc(100%+0.75rem)] z-10 lg:static" : "hidden lg:inline-flex"}`}
          >
            {estimateLabel}
          </button>
          <button
            ref={menuToggle}
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="brightline-mobile-navigation"
            className={`grid size-11 place-items-center rounded-md lg:hidden ${focus}`}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
          </button>
        </div>
      </div>
      <div id="brightline-mobile-navigation" hidden={!menuOpen} className="absolute inset-x-0 top-full max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-[var(--border)] bg-[var(--background)] px-6 pb-5 pt-[4.25rem] lg:hidden">
        <nav aria-label="Mobile navigation" className="grid gap-1 text-base font-semibold">
          {links.map((link) => <WlrNavLink key={link.href} link={link} stacked onNavigate={() => setMenuOpen(false)} className={navLink} />)}
        </nav>
      </div>
    </header>
  );
}
