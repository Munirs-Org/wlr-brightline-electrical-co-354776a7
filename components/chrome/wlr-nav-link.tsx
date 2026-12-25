"use client";

/**
 * WlrNavLink (A87-G4) — the client leaf of the site navigation: marks the ACTIVE route with aria-current and,
 * when the site-config link has `children` (HEADER-NAV-1), renders the dropdown. Labels and hrefs always come from
 * site-config. Custom headers pass `className` for the link's look; `stacked` is the mobile menu form (children
 * listed under the parent, no popup).
 */
import { useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { WlrNavLink as WlrNavLinkShape } from "./wlr-nav";

export interface WlrNavLinkProps {
  link: WlrNavLinkShape;
  className?: string;
  stacked?: boolean;
  onNavigate?: () => void;
}

const BASE = "transition-colors hover:text-[var(--foreground)] aria-[current=page]:text-[var(--foreground)] aria-[current=page]:underline decoration-1 underline-offset-4";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary)]";

export function WlrNavLink({ link, className = BASE, stacked = false, onNavigate }: WlrNavLinkProps) {
  const pathname = usePathname();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const children = link.children ?? [];
  const go = () => {
    setOpen(false);
    onNavigate?.();
  };
  const anchor = (item: { label: string; href: string }, cls: string) => (
    <Link
      key={item.href}
      href={item.href}
      data-wlr-id="wlr-nav"
      aria-current={isActive(item.href) ? "page" : undefined}
      data-active={isActive(item.href) ? "true" : undefined}
      onClick={go}
      className={`whitespace-nowrap ${FOCUS} ${cls}`}
    >
      {item.label}
    </Link>
  );

  if (children.length === 0) return anchor(link, className);
  if (stacked) {
    return (
      <div className="flex flex-col items-start">
        {anchor(link, className)}
        <div className="ml-1 flex flex-col items-start border-l border-[var(--border)] pl-4">
          {children.map((c) => anchor(c, `${className} opacity-80`))}
        </div>
      </div>
    );
  }
  return (
    <div
      className="relative inline-flex items-center gap-1.5"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      {anchor(link, children.some((c) => isActive(c.href)) ? `${className} underline` : className)}
      <button
        ref={toggleRef}
        type="button"
        aria-label={`${link.label} menu`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className={`grid size-5 place-items-center rounded-full ${FOCUS}`}
      >
        <svg aria-hidden="true" viewBox="0 0 12 12" className={`size-3 transition-transform ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      <div id={panelId} hidden={!open} className="absolute left-0 top-full z-50 pt-2">
        <div className="flex min-w-44 flex-col rounded-[var(--radius-md,0.5rem)] border border-[var(--border)] bg-[var(--card)] p-1.5 text-sm text-[var(--card-foreground)] shadow-lg">
          {children.map((c) =>
            anchor(c, "rounded-[calc(var(--radius-md,0.5rem)-2px)] px-3 py-2 hover:bg-[var(--surface-alt)] hover:text-[var(--foreground)] aria-[current=page]:font-semibold"),
          )}
        </div>
      </div>
    </div>
  );
}
