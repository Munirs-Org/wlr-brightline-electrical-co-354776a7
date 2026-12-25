"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { submitLeadForm } from "../lib/analytics/lead-form";
import { trackEcommerce } from "../lib/analytics/track-extended";

export const QUOTE_MODAL_EVENT = "wlr:open-quote";

interface QuoteFieldSpec {
  name: string;
  label: string;
  type: string;
  required?: boolean;
}

interface ModalLineItem {
  title: string;
  variant?: string;
  price?: number;
  currency?: string;
  quantity?: number;
}

type QuoteModalMode = "book" | "quote" | "demo" | "reserve" | "checkout" | "inquiry";

interface QuoteModalDetail {
  service?: string;
  package?: string;
  plan?: string;
  topic?: string;
  model?: string;
  item?: string;
  name?: string;
  title?: string;
  heading?: string;
  subtitle?: string;
  ctaLabel?: string;
  price?: number | string;
  currency?: string;
  mode?: QuoteModalMode;
  items?: ModalLineItem[];
  subtotal?: number;
}

const FIELDS: QuoteFieldSpec[] = [
  {
    "name": "name",
    "label": "Full Name",
    "type": "text",
    "required": true
  },
  {
    "name": "email",
    "label": "Email Address",
    "type": "email",
    "required": true
  },
  {
    "name": "phone",
    "label": "Phone (optional)",
    "type": "tel",
    "required": false
  },
  {
    "name": "message",
    "label": "Project or Service Details",
    "type": "textarea",
    "required": false
  }
];
const ACCENT_PHOTO = false;
const CONTACT_PAGE_HREF: string | null = "/contact";

export function GlobalQuoteModal() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [mode, setMode] = useState<QuoteModalMode>("quote");
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [customHeading, setCustomHeading] = useState<string | null>(null);
  const [customSubtitle, setCustomSubtitle] = useState<string | null>(null);
  const [selectedPrice, setSelectedPrice] = useState<{ price: number; currency: string } | null>(null);
  const [lineItems, setLineItems] = useState<ModalLineItem[]>([]);
  const [photo, setPhoto] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lastEventOpenAtRef = useRef<number>(0);

  const openModal = useCallback((detail?: string | QuoteModalDetail) => {
    setSubmitted(false);
    const d: QuoteModalDetail =
      typeof detail === "string" ? { service: detail } : detail ?? {};
    const itemName = (d.service || d.package || d.plan || d.item || d.model || d.topic || d.name || d.title || "").trim() || null;
    const labelHint = (d.ctaLabel || "").trim();
    const modeFromLabel: QuoteModalMode | null = !labelHint
      ? null
      : /\b(demo|walkthrough|trial)\b/i.test(labelHint)
        ? "demo"
        : /\b(book|schedule|appointment)\b/i.test(labelHint)
          ? "book"
          : /\breserve\b/i.test(labelHint)
            ? "reserve"
            : null;
    const nextMode: QuoteModalMode =
      d.mode ||
      modeFromLabel ||
      (Array.isArray(d.items) && d.items.length > 0 ? "checkout" : "quote");
    setMode(nextMode);
    setSelectedItem(itemName);
    setCustomHeading(typeof d.heading === "string" && d.heading.trim() ? d.heading.trim() : null);
    setCustomSubtitle(typeof d.subtitle === "string" && d.subtitle.trim() ? d.subtitle.trim() : null);
    const rawPriceVal: unknown = d.price;
    const rawPrice =
      typeof rawPriceVal === "string"
        ? Number(rawPriceVal.replace(/[^0-9.]/g, ""))
        : Number(rawPriceVal);
    setSelectedPrice(
      Number.isFinite(rawPrice) && rawPrice > 0
        ? { price: rawPrice, currency: d.currency || "USD" }
        : null,
    );
    setLineItems(Array.isArray(d.items) ? d.items : []);
    setSendError(false);
    // ANALYTICS-FW-1 (owner decision D1): quote-style checkout opening = begin_checkout; the confirmed
    // submit is a lead (lead_type "order_request"). purchase is reserved for real paid orders.
    if (nextMode === "checkout" && Array.isArray(d.items) && d.items.length > 0) {
      trackEcommerce("begin_checkout", {
        currency: d.currency || d.items[0]?.currency || "USD",
        ...(typeof d.subtotal === "number" ? { value: d.subtotal } : {}),
        items: d.items.map((it) => ({
          item_id: it.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item",
          item_name: it.title,
          ...(typeof it.price === "number" ? { price: it.price } : {}),
          quantity: it.quantity && it.quantity > 0 ? it.quantity : 1,
        })),
      });
    }

    if (itemName) {
      setValues((prev) => ({
        ...prev,
        ...(FIELDS.some((f) => f.name === "golf_cart_of_interest") ? { golf_cart_of_interest: itemName } : {}),
        service: itemName,
        model: itemName,
        item: itemName,
      }));
    } else {
      setValues((prev) => {
        if (!prev.golf_cart_of_interest && !prev.service && !prev.model && !prev.item) return prev;
        const next = { ...prev };
        delete next.golf_cart_of_interest;
        delete next.service;
        delete next.model;
        delete next.item;
        return next;
      });
    }
    // The page's own photo: always real, already loaded, and about what the visitor is looking at.
    if (ACCENT_PHOTO) {
      const pageImage = Array.from(document.querySelectorAll<HTMLImageElement>("main img")).find((img) => img.naturalWidth >= 700);
      setPhoto(pageImage ? pageImage.currentSrc || pageImage.src : null);
    }
    setOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      lastEventOpenAtRef.current = Date.now();
      openModal((e as CustomEvent<QuoteModalDetail>).detail);
    };
    window.addEventListener("wlr:open-quote", onOpen);
    window.addEventListener("open-quote-modal", onOpen);
    const onDocClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (Date.now() - lastEventOpenAtRef.current < 50) return;
      const target = e.target instanceof Element ? e.target : null;
      const trigger = target?.closest<HTMLElement>(
        '[data-open-quote]:not([data-open-quote="false"]):not([data-open-quote="0"]), [data-quote-service], [data-book-service], [data-reserve-item], a[href="#popup-get-a-quote"], a[href$="#popup-get-a-quote"], a[href="#quote"], a[href="#book"], a[href="#estimate"], a[href="#demo"], a[href="#reserve"]',
      );
      if (!trigger) return;
      const enclosingForm = trigger.closest("form");
      if (
        enclosingForm &&
        (trigger.tagName === "FORM" ||
          (trigger.tagName === "BUTTON" && ((trigger.getAttribute("type") || "submit").toLowerCase() === "submit")) ||
          trigger.tagName === "INPUT")
      ) {
        return;
      }
      e.preventDefault();
      const rawAttr = trigger.getAttribute("data-open-quote");
      const cleanRawAttr = rawAttr && !/^(true|1|false|0)$/i.test(rawAttr.trim()) ? rawAttr.trim() : undefined;
      const itemAttr =
        trigger.getAttribute("data-quote-service") ||
        trigger.getAttribute("data-book-service") ||
        trigger.getAttribute("data-reserve-item") ||
        trigger.getAttribute("data-quote-model") ||
        trigger.getAttribute("data-open-quote-model") ||
        trigger.getAttribute("data-model") ||
        cleanRawAttr ||
        undefined;
      const priceAttr = Number(trigger.getAttribute("data-reserve-price") || trigger.getAttribute("data-quote-price") || "");
      const rawModeAttr = (trigger.getAttribute("data-quote-mode") || "").trim().toLowerCase();
      const hrefAttr = (trigger.getAttribute("href") || "").trim().toLowerCase();
      const explicitMode: QuoteModalMode | undefined =
        rawModeAttr === "book" || rawModeAttr === "quote" || rawModeAttr === "demo" || rawModeAttr === "reserve" || rawModeAttr === "inquiry"
          ? rawModeAttr
          : trigger.hasAttribute("data-book-service") || hrefAttr === "#book"
            ? "book"
            : hrefAttr === "#demo"
              ? "demo"
              : trigger.hasAttribute("data-reserve-item") || hrefAttr === "#reserve"
                ? "reserve"
                : undefined;
      openModal({
        service: itemAttr,
        price: Number.isFinite(priceAttr) && priceAttr > 0 ? priceAttr : undefined,
        currency: trigger.getAttribute("data-reserve-currency") || "USD",
        mode: explicitMode,
        ctaLabel: (trigger.textContent || "").trim() || undefined,
      });
    };
    document.addEventListener("click", onDocClick);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wlr:open-quote", onOpen);
      window.removeEventListener("open-quote-modal", onOpen);
      document.removeEventListener("click", onDocClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [openModal, closeModal]);

  // While open: focus moves in and stays in, the page behind does not scroll, and focus returns on close.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const root = document.documentElement;
    const previous = { overflow: root.style.overflow, paddingRight: root.style.paddingRight };
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = "hidden";
    if (scrollbar > 0) root.style.paddingRight = scrollbar + "px";
    panelRef.current?.focus();
    const onTab = (e: KeyboardEvent) => {
      const panel = panelRef.current;
      if (e.key !== "Tab" || !panel) return;
      const stops = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([tabindex="-1"]), select, textarea'));
      const first = stops[0];
      const last = stops[stops.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !panel.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onTab);
    return () => {
      document.removeEventListener("keydown", onTab);
      root.style.overflow = previous.overflow;
      root.style.paddingRight = previous.paddingRight;
      opener?.focus();
    };
  }, [open]);

  if (!open) return null;

  const fmt = (amt: number, cur = "USD") =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: cur }).format(amt);

  const headingText =
    customHeading ||
    (mode === "checkout"
      ? "Complete Reservation Checkout"
      : mode === "reserve" && selectedItem
        ? `Reserve ${selectedItem}`
        : mode === "book" && selectedItem
          ? `Book ${selectedItem}`
          : mode === "book"
            ? "Book an Appointment"
            : mode === "demo"
              ? "Book a Guided Walkthrough"
              : mode === "quote" && selectedItem
                ? `Request Estimate: ${selectedItem}`
                : "Schedule a Free Electrical Estimate");

  const subtitleText =
    customSubtitle ||
    (mode === "checkout"
      ? "Your cart items are pre-filled below. Enter your details to lock in your reservation."
      : mode === "reserve" && selectedItem
        ? "Your selection is pre-filled below. Complete your details to finish reserving."
        : mode === "book"
          ? "Pick your preferred details below and we will confirm availability quickly."
          : mode === "demo"
            ? "Tell us about your team and we will schedule a tailored walkthrough."
            : "Share your details below and Brightline Electrical Co. will follow up promptly.");

  const submitLabel =
    mode === "checkout" || mode === "reserve"
      ? "Confirm Reservation"
      : mode === "book"
        ? "Request Booking"
        : mode === "demo"
          ? "Request Walkthrough"
          : "Submit Request";

  const accent =
    ACCENT_PHOTO && photo ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={photo} alt="" className="absolute inset-0 h-full w-full object-cover" />
    ) : null;
  const intro = (
    <>
      <h2 id="wlr-popup-title" className="text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{headingText}</h2>
      <p className="mt-2 text-base opacity-80">{subtitleText}</p>
    </>
  );

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wlr-popup-title"
      data-popup-layout="panel"
      className="fixed inset-0 z-[60] flex bg-black/60 backdrop-blur-sm items-stretch justify-end"
      onClick={(e) => {
        if (e.target === dialogRef.current) closeModal();
      }}
    >
      <style>{"@keyframes wlr-popup-in{from{opacity:0;transform:translateX(48px)}to{opacity:1;transform:none}}"}</style>
      <div ref={panelRef} tabIndex={-1} style={{ outline: "none" }} className="relative bg-[var(--card)] text-[var(--card-foreground)] shadow-2xl motion-safe:animate-[wlr-popup-in_320ms_cubic-bezier(0.22,1,0.36,1)] flex h-full w-full max-w-[34rem] flex-col overflow-y-auto rounded-l-[1rem]">
        <button
          type="button"
          aria-label="Close modal"
          data-track-label="quote_modal_close"
          onClick={closeModal}
          className="absolute right-4 top-4 z-20 grid size-10 place-items-center bg-[var(--card)] text-[var(--card-foreground)] hover:bg-[var(--surface-alt)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)] rounded-lg"
        >
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
        </button>
        <div className="relative overflow-hidden bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0">{accent ? <div className="h-32 sm:h-44">{accent}</div> : <div className="flex h-full flex-col justify-end px-6 py-8 pr-16 sm:px-10 sm:py-10">{intro}</div>}</div>
        <div className="flex-1 px-6 py-8 sm:px-10">
          {accent ? <div className="mb-7 pr-12">{intro}</div> : null}
        {(selectedItem || lineItems.length > 0) && !submitted ? (
          <div className="mb-6 border-y border-[var(--border)] py-4 text-sm">
            <p className="mb-2 text-sm text-[var(--muted-foreground)]">
              {lineItems.length > 0 ? "Order Summary" : "Selected Offering"}
            </p>
            {lineItems.length > 0 ? (
              <div className="space-y-1.5">
                {lineItems.map((it, idx) => (
                  <div key={idx} className="flex items-center justify-between gap-2">
                    <span className="font-medium">
                      {it.title}{it.variant ? ` (${it.variant})` : ""} × {it.quantity || 1}
                    </span>
                    <span className="font-semibold tabular-nums">
                      {typeof it.price === "number" && it.price > 0
                        ? fmt(it.price * (it.quantity || 1), it.currency || "USD")
                        : "On request"}
                    </span>
                  </div>
                ))}
                <div className="mt-2 flex items-center justify-between border-t border-[var(--border)] pt-2 font-bold">
                  <span>Total</span>
                  <span className="tabular-nums">
                    {fmt(
                      lineItems.reduce((s, it) => s + (Number(it.price) || 0) * (it.quantity || 1), 0),
                      lineItems[0]?.currency || "USD",
                    )}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 font-medium">
                <span>{selectedItem}</span>
                {selectedPrice ? (
                  <span className="font-bold tabular-nums">{fmt(selectedPrice.price, selectedPrice.currency)}</span>
                ) : null}
              </div>
            )}
          </div>
        ) : null}

        {submitted ? (
          <div role="status" className="space-y-4 border-t border-[var(--border)] pt-6 text-base">
            <p className="font-semibold">
              {mode === "checkout" || mode === "reserve"
                ? "Reservation request received."
                : mode === "book"
                  ? "Booking request received."
                  : "Request received."}
            </p>
            <p className="opacity-80">
              We have your request{selectedItem ? ` for ${selectedItem}` : ""} and will follow up shortly with confirmation details.
            </p>
            <button
              type="button"
              onClick={closeModal}
              className="min-h-11 bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90 rounded-lg"
            >
              Done
            </button>
          </div>
        ) : (
          <form
            id="quote-modal-request-form"
            aria-label={mode === "checkout" ? "order request" : mode === "book" ? "booking request" : "quote request"}
            data-attribute={mode === "checkout" ? "order_request" : "quote"}
            data-wlr-form="quote"
            data-wlr-lead-handled=""
            noValidate
            className="grid gap-5"
            onSubmit={async (e) => {
              e.preventDefault();
              if (sending) return;
              setSending(true);
              setSendError(false);
              const orderSummary = lineItems.map((it) => `${it.title}${it.variant ? ` (${it.variant})` : ""} x${it.quantity ?? 1}`).join("; ");
              const outcome = await submitLeadForm(e.currentTarget, mode === "checkout" && orderSummary ? { extraFields: { order_items: orderSummary } } : {});
              setSending(false);
              if (outcome === "success" || outcome === "spam") {
                setSubmitted(true);
                if (mode === "checkout") {
                  window.dispatchEvent(new CustomEvent("wlr:cart-clear"));
                }
              } else if (outcome === "error") {
                setSendError(true);
              }
            }}
          >
            <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="pointer-events-none absolute h-0 w-0 opacity-0" />
            {FIELDS.map((field, idx) => (
              <div key={field.name} className={field.type === "textarea" || idx === 0 ? "sm:col-span-full" : ""}>
                <label htmlFor={`quote-${field.name}`} className="mb-1.5 block text-sm font-medium">
                  {field.label}{field.required ? " *" : ""}
                </label>
                {field.type === "textarea" ? (
                  <textarea
                    id={`quote-${field.name}`}
                    name={field.name}
                    required={field.required}
                    rows={3}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-base text-[var(--foreground)] rounded-lg focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                ) : (
                  <input
                    id={`quote-${field.name}`}
                    name={field.name}
                    type={field.type || "text"}
                    autoComplete={field.name === "name" || field.name === "email" ? field.name : field.type === "tel" ? "tel" : undefined}
                    required={field.required}
                    value={values[field.name] ?? ""}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full border border-[var(--border)] bg-[var(--background)] px-4 py-3 text-base text-[var(--foreground)] rounded-lg focus:border-[var(--primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]"
                  />
                )}
              </div>
            ))}
            <div className="pt-2 sm:col-span-full">
              {sendError ? (
                <p role="alert" className="mb-3 text-sm font-medium text-[var(--foreground)]">
                  We couldn't send your request. Please check your connection and try again.
                </p>
              ) : null}
              <button
                type="submit"
                disabled={sending}
                aria-busy={sending}
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[var(--primary)] px-8 py-3 text-sm font-semibold text-[var(--primary-foreground)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--primary)] disabled:opacity-70 rounded-lg"
              >
                <span>{sending ? "Sending…" : submitLabel}</span>
              </button>
            </div>
            {CONTACT_PAGE_HREF ? (
              <p className="pt-1 text-sm text-[var(--muted-foreground)] sm:col-span-full">
                Prefer directions, hours, or a full inquiry form?{" "}
                <a
                  href={CONTACT_PAGE_HREF}
                  onClick={closeModal}
                  className="font-medium underline underline-offset-4 hover:opacity-100"
                >
                  Visit our Contact page
                </a>
              </p>
            ) : null}
          </form>
        )}
        </div>
      </div>
    </div>
  );
}
