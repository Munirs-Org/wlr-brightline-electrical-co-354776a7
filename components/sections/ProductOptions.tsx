"use client";

import React from "react";

/** COMMERCE-CAT-1: owner-defined product options (size, colour, storage, RAM, range, trim…). Platform-owned. */
export interface ProductOptionValue {
  label: string;
  available?: boolean;
  priceDelta?: number;
}
export interface ProductOption {
  name: string;
  values: ProductOptionValue[];
}
export type OptionSelection = Record<string, string>;

export interface CartAddItem {
  slug: string;
  title: string;
  price: number;
  currency: string;
  image?: string | null;
  quantity: number;
  /** "Size: M · Colour: Black" — each product + option combination is its own cart line. */
  variant?: string;
}

const CART_STORAGE_KEY = "wlr_store_cart_v1";

export function readProductOptions(raw: unknown): ProductOption[] {
  if (!Array.isArray(raw)) return [];
  const out: ProductOption[] = [];
  for (const o of raw) {
    if (!o || typeof o !== "object") continue;
    const rec = o as { name?: unknown; values?: unknown };
    const name = typeof rec.name === "string" ? rec.name.trim() : "";
    const values: ProductOptionValue[] = [];
    for (const v of Array.isArray(rec.values) ? rec.values : []) {
      if (typeof v === "string" && v.trim()) {
        values.push({ label: v.trim() });
        continue;
      }
      if (!v || typeof v !== "object") continue;
      const vr = v as { label?: unknown; available?: unknown; priceDelta?: unknown };
      const label = typeof vr.label === "string" ? vr.label.trim() : "";
      if (!label) continue;
      values.push({
        label,
        available: vr.available !== false,
        priceDelta: typeof vr.priceDelta === "number" && Number.isFinite(vr.priceDelta) ? vr.priceDelta : 0,
      });
    }
    if (name && values.length > 0) out.push({ name, values });
  }
  return out;
}

/** Options with exactly one selectable value start selected. */
export function initialSelection(options: ProductOption[]): OptionSelection {
  const sel: OptionSelection = {};
  for (const o of options) {
    const open = o.values.filter((v) => v.available !== false);
    const only = open.length === 1 ? open[0] : undefined;
    if (only) sel[o.name] = only.label;
  }
  return sel;
}

export function missingOptions(options: ProductOption[], sel: OptionSelection): string[] {
  return options.filter((o) => !sel[o.name]).map((o) => o.name);
}

export function isSoldOut(options: ProductOption[]): boolean {
  return options.some((o) => o.values.every((v) => v.available === false));
}

export function hasPriceDeltas(options: ProductOption[]): boolean {
  return options.some((o) => o.values.some((v) => Boolean(v.priceDelta)));
}

export function selectedPrice(base: number, options: ProductOption[], sel: OptionSelection): number {
  let total = base;
  for (const o of options) {
    const v = o.values.find((x) => x.label === sel[o.name]);
    if (v && v.priceDelta) total += v.priceDelta;
  }
  return Math.round(total * 100) / 100;
}

export function variantLabel(options: ProductOption[], sel: OptionSelection): string {
  return options
    .filter((o) => sel[o.name])
    .map((o) => o.name + ": " + sel[o.name])
    .join(" · ");
}

export function formatMoney(amount: number, currency?: string): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "USD" }).format(amount);
}

/** ANALYTICS-FW-1 F6: GA4 e-commerce via the site's framework tracker (exposed by AnalyticsProvider). */
function trackCommerce(event: string, data: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  const lead = (window as unknown as { __wlrLead?: { ecommerce?: (e: string, d: Record<string, unknown>) => void } }).__wlrLead;
  if (lead && typeof lead.ecommerce === "function") lead.ecommerce(event, data);
}

/** Adds a cart line. The site cart drawer handles it when mounted; otherwise it is stored locally. */
export function addToCart(item: CartAddItem): void {
  if (typeof window === "undefined") return;
  const ev = new CustomEvent("wlr:cart-add", { cancelable: true, detail: item });
  window.dispatchEvent(ev);
  if (ev.defaultPrevented) return;
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    const current = Array.isArray(parsed) ? (parsed as Array<CartAddItem & { key?: string }>) : [];
    const key = item.variant ? item.slug + "::" + item.variant : item.slug;
    const existing = current.find((it) => (it.key || it.slug) === key);
    const next = existing
      ? current.map((it) => ((it.key || it.slug) === key ? { ...it, quantity: (it.quantity || 1) + item.quantity } : it))
      : [...current, { ...item, key }];
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(next));
    const totalCount = next.reduce((sum, it) => sum + (it.quantity || 1), 0);
    window.dispatchEvent(new CustomEvent("wlr:cart-updated", { detail: { items: next, totalCount } }));
    trackCommerce("add_to_cart", {
      currency: item.currency,
      items: [
        {
          item_id: item.slug,
          item_name: item.title,
          ...(item.variant ? { item_variant: item.variant } : {}),
          ...(item.price > 0 ? { price: item.price } : {}),
          quantity: item.quantity,
        },
      ],
    });
    window.dispatchEvent(new CustomEvent("wlr:cart-open"));
  } catch {
    // ignore storage errors
  }
}

export function ProductOptionPicker({
  options,
  selection,
  onChange,
  currency,
  idPrefix,
  compact = false,
}: {
  options: ProductOption[];
  selection: OptionSelection;
  onChange: (next: OptionSelection) => void;
  currency?: string;
  idPrefix: string;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "space-y-3" : "space-y-4"}>
      {options.map((option) => {
        const chosen = selection[option.name];
        return (
          <fieldset key={option.name} className="space-y-2">
            <legend className={(compact ? "text-xs" : "text-sm") + " font-semibold text-foreground"}>
              {option.name}
              {chosen ? <span className="ml-1.5 font-normal text-muted-foreground">{chosen}</span> : null}
            </legend>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => {
                const unavailable = value.available === false;
                const active = chosen === value.label;
                const tone = active
                  ? "border-primary bg-primary text-primary-foreground"
                  : unavailable
                    ? "cursor-not-allowed border-border text-muted-foreground line-through opacity-60"
                    : "cursor-pointer border-border bg-background text-foreground hover:border-primary";
                return (
                  <label
                    key={value.label}
                    className={
                      (compact ? "min-h-8 px-2.5 text-xs" : "min-h-10 px-3.5 text-sm") +
                      " inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary " +
                      tone
                    }
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name={idPrefix + "-" + option.name}
                      value={value.label}
                      checked={active}
                      disabled={unavailable}
                      onChange={() => onChange({ ...selection, [option.name]: value.label })}
                    />
                    <span>{value.label}</span>
                    {value.priceDelta ? (
                      <span className="opacity-75">
                        {(value.priceDelta > 0 ? "+" : "−") + formatMoney(Math.abs(value.priceDelta), currency)}
                      </span>
                    ) : null}
                    {unavailable ? <span className="sr-only">(sold out)</span> : null}
                  </label>
                );
              })}
            </div>
          </fieldset>
        );
      })}
    </div>
  );
}
