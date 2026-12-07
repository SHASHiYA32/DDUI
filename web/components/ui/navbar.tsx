"use client";
import * as React from "react";
import { useOutside } from "@/lib/dd-hooks";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href?: string;
  /** Items with children open a menu. */
  children?: { label: string; href: string; description?: string }[];
}

export interface NavbarProps {
  brand?: React.ReactNode;
  items: NavItem[];
  /** Buttons on the right, such as sign in. */
  actions?: React.ReactNode;
  /** The href of the current page. */
  activeHref?: string;
  /** A rounded bar that floats away from the edges. */
  floating?: boolean;
  sticky?: boolean;
  /** Slides away when scrolling down and returns when scrolling up. */
  hideOnScroll?: boolean;
  /** Names the navigation for screen readers. */
  label?: string;
  onNavigate?: (href: string) => void;
  className?: string;
}

const focus = "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-dd-accent-ink";
const chevron = "size-4 fill-none stroke-current stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]";

export function Navbar({ brand, items, actions, activeHref, floating, sticky = true, hideOnScroll, label = "Primary", onNavigate, className }: NavbarProps) {
  const id = React.useId();
  const root = React.useRef<HTMLElement>(null);
  const bar = React.useRef<HTMLElement>(null);
  const links = React.useRef<(HTMLElement | null)[]>([]);
  const burger = React.useRef<HTMLButtonElement>(null);
  const [menu, setMenu] = React.useState<number | null>(null);
  const [mobile, setMobile] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [pill, setPill] = React.useState<{ x: number; w: number } | null>(null);
  useOutside(root as React.RefObject<HTMLElement | null>, menu !== null, () => setMenu(null));

  const isActive = (it: NavItem) => !!activeHref && (it.href === activeHref || !!it.children?.some((c) => c.href === activeHref));
  const activeIndex = items.findIndex(isActive);

  const measure = React.useCallback((i: number) => {
    const el = links.current[i];
    const nav = bar.current;
    return el && nav ? { x: el.getBoundingClientRect().left - nav.getBoundingClientRect().left, w: el.offsetWidth } : null;
  }, []);
  const settle = React.useCallback(() => setPill(activeIndex >= 0 ? measure(activeIndex) : null), [activeIndex, measure]);

  React.useEffect(() => {
    settle();
    window.addEventListener("resize", settle);
    document.fonts?.ready.then(settle);
    return () => window.removeEventListener("resize", settle);
  }, [settle]);

  React.useEffect(() => {
    // The highlight follows an open menu, and returns to the current page when it closes.
    if (menu !== null) setPill(measure(menu));
    else settle();
  }, [menu, measure, settle]);

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (hideOnScroll) setHidden(y > last && y > 90 && menu === null && !mobile);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hideOnScroll, menu, mobile]);

  const go = (href?: string) => { if (href) onNavigate?.(href); setMenu(null); setMobile(false); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape") return;
    if (menu !== null) { links.current[menu]?.focus(); setMenu(null); }
    else if (mobile) { setMobile(false); burger.current?.focus(); }
  };

  return (
    <header
      ref={root}
      data-slot="dd-navbar"
      onKeyDown={onKey}
      className={cn("@container z-40 w-full transition-transform duration-500 ease-dd-out", sticky && "sticky top-0", floating && "px-3 pt-3", hidden && "-translate-y-[130%]", className)}
    >
      <div className={cn("relative mx-auto flex max-w-6xl items-center gap-3 bg-dd-bg px-4 py-2.5 transition-shadow duration-300", floating ? "rounded-[22px] shadow-dd-raised" : cn("border-b border-dd-line", scrolled && "shadow-dd-raised-sm"))}>
        {brand && <div className="shrink-0 font-extrabold">{brand}</div>}

        <nav ref={bar} aria-label={label} className="relative ml-4 hidden items-center @3xl:flex" onPointerLeave={settle}>
          <span aria-hidden="true" className={cn("pointer-events-none absolute left-0 top-0 h-full rounded-xl shadow-dd-inset transition-[transform,width,opacity] duration-400 ease-dd-spring", pill ? "opacity-100" : "opacity-0")} style={{ width: pill?.w ?? 0, transform: `translateX(${pill?.x ?? 0}px)` }} />
          {items.map((it, i) => {
            const active = isActive(it);
            const cls = cn("relative z-10 inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl px-4 text-sm font-semibold no-underline transition-colors duration-200", active ? "text-dd-accent-ink" : "text-dd-text hover:text-dd-accent-ink", focus);
            if (!it.children) {
              return <a key={it.label} ref={(el) => { links.current[i] = el; }} href={it.href} aria-current={active ? "page" : undefined} className={cls} onClick={() => go(it.href)} onPointerEnter={() => setPill(measure(i))} onFocus={() => setPill(measure(i))}>{it.label}</a>;
            }
            const open = menu === i;
            return (
              <div key={it.label} className="relative" onPointerEnter={(e) => { if (e.pointerType === "mouse") { setMenu(i); setPill(measure(i)); } }} onPointerLeave={(e) => { if (e.pointerType === "mouse") setMenu(null); }}>
                <button type="button" ref={(el) => { links.current[i] = el; }} aria-expanded={open} aria-controls={`${id}-m${i}`} className={cls} onFocus={() => setPill(measure(i))} onClick={() => setMenu(open ? null : i)}>
                  {it.label}
                  <svg aria-hidden="true" viewBox="0 0 24 24" className={cn(chevron, "transition-transform duration-300 ease-dd-spring", open && "rotate-180")}><path d="M6 9l6 6 6-6" /></svg>
                </button>
                <div id={`${id}-m${i}`} className={cn("absolute left-0 top-full z-50 w-72 origin-top pt-2 transition duration-250 ease-dd-spring", open ? "visible translate-y-0 scale-100 opacity-100" : "invisible -translate-y-2 scale-95 opacity-0")}>
                  <ul className="m-0 grid list-none gap-1 rounded-2xl border border-dd-line bg-dd-bg p-2 shadow-dd-float">
                    {it.children.map((c, k) => (
                      <li key={c.href} style={{ transitionDelay: open ? `${k * 40}ms` : "0ms" }} className={cn("transition duration-300 ease-dd-out", open ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0")}>
                        <a href={c.href} aria-current={c.href === activeHref ? "page" : undefined} onClick={() => go(c.href)} className={cn("grid gap-0.5 rounded-xl px-3 py-2.5 no-underline transition-shadow hover:shadow-dd-inset", focus)}>
                          <span className="text-sm font-bold text-dd-text">{c.label}</span>
                          {c.description && <span className="text-[13px] leading-snug text-dd-muted">{c.description}</span>}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </nav>

        {actions && <div className="ml-auto hidden items-center gap-3 @3xl:flex">{actions}</div>}

        <button ref={burger} type="button" aria-label={mobile ? "Close menu" : "Open menu"} aria-expanded={mobile} aria-controls={`${id}-mobile`} onClick={() => setMobile((v) => !v)}
          className={cn("relative ml-auto grid size-11 cursor-pointer place-items-center rounded-[14px] bg-dd-bg shadow-dd-raised-sm @3xl:hidden aria-expanded:shadow-dd-inset", focus)}>
          <span aria-hidden="true" className="relative block h-3.5 w-5">
            <span className={cn("absolute left-0 h-0.5 w-full rounded-full bg-current transition duration-300 ease-dd-spring", mobile ? "top-1.5 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 top-1.5 h-0.5 w-full rounded-full bg-current transition duration-200", mobile && "scale-x-0 opacity-0")} />
            <span className={cn("absolute left-0 h-0.5 w-full rounded-full bg-current transition duration-300 ease-dd-spring", mobile ? "top-1.5 -rotate-45" : "top-3")} />
          </span>
        </button>
      </div>

      <div id={`${id}-mobile`} className={cn("mx-auto grid max-w-6xl transition-[grid-template-rows,opacity,visibility] duration-400 ease-dd-out @3xl:hidden", mobile ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0")}>
        <div className="overflow-hidden">
          <nav aria-label={`${label} (mobile)`} className={cn("mt-2 grid gap-1 bg-dd-bg p-3", floating ? "rounded-[22px] shadow-dd-raised" : "rounded-b-2xl border-b border-dd-line shadow-dd-raised-sm")}>
            {items.map((it, i) => (
              <div key={it.label} style={{ transitionDelay: mobile ? `${80 + i * 55}ms` : "0ms" }} className={cn("grid gap-1 transition duration-400 ease-dd-out", mobile ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0")}>
                {it.children ? (
                  <>
                    <span className="px-3 pt-2 text-xs font-bold uppercase tracking-wide text-dd-muted">{it.label}</span>
                    {it.children.map((c) => <a key={c.href} href={c.href} aria-current={c.href === activeHref ? "page" : undefined} onClick={() => go(c.href)} className={cn("rounded-xl px-3 py-2.5 text-[15px] font-semibold no-underline", c.href === activeHref ? "text-dd-accent-ink shadow-dd-inset" : "text-dd-text", focus)}>{c.label}</a>)}
                  </>
                ) : (
                  <a href={it.href} aria-current={isActive(it) ? "page" : undefined} onClick={() => go(it.href)} className={cn("rounded-xl px-3 py-2.5 text-[15px] font-semibold no-underline", isActive(it) ? "text-dd-accent-ink shadow-dd-inset" : "text-dd-text", focus)}>{it.label}</a>
                )}
              </div>
            ))}
            {actions && <div style={{ transitionDelay: mobile ? `${80 + items.length * 55}ms` : "0ms" }} className={cn("flex flex-wrap items-center gap-3 px-1 pt-3 transition duration-400 ease-dd-out", mobile ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0")}>{actions}</div>}
          </nav>
        </div>
      </div>
    </header>
  );
}
