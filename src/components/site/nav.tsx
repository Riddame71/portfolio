"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type ComponentProps,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { caseStudySlugs } from "@/content/slugs";
import { cn } from "@/lib/utils";
import { Monogram } from "./monogram";

type SectionId = (typeof nav)[number]["id"];

const caseStudyPaths = new Set<string>(caseStudySlugs.map((slug) => `/work/${slug}`));

// Read the scroll position from the window rather than waiting for a scroll
// event, so a reload or a restored scroll mid-page still shows the glass nav.
function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}
const getScrolled = () => window.scrollY > 16;
const getServerScrolled = () => false;

/**
 * On the home page, section links are plain anchors so the browser moves the
 * keyboard starting point to the section. Elsewhere they navigate home.
 */
function SectionLink({
  isHome,
  id,
  href,
  ...rest
}: { isHome: boolean; id: SectionId; href: string } & Omit<ComponentProps<"a">, "href">) {
  return isHome ? <a href={`#${id}`} {...rest} /> : <Link href={href} {...rest} />;
}

export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [spy, setSpy] = useState<SectionId | null>(null);
  const [open, setOpen] = useState(false);
  const scrolled = useSyncExternalStore(subscribeScroll, getScrolled, getServerScrolled);
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const active: SectionId | null = isHome
    ? spy
    : caseStudyPaths.has(pathname)
      ? "work"
      : null;

  // Scroll-spy: highlight the section crossing the upper-middle of the viewport.
  useEffect(() => {
    if (!isHome) return;
    const ids = nav.map((n) => n.id);
    const intersecting = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) intersecting.add(e.target.id);
          else intersecting.delete(e.target.id);
        }
        const current = [...ids].reverse().find((id) => intersecting.has(id));
        setSpy((current as SectionId | undefined) ?? null);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [isHome]);

  // While the mobile menu is open: Escape closes it and returns focus to the
  // toggle; a press anywhere outside the header closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapperRef.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header
      data-site-header=""
      className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-3 sm:px-4 sm:pt-4"
    >
      <div
        ref={wrapperRef}
        className="relative w-full max-w-5xl"
        onBlur={(e) => {
          // Tabbing out of the open menu closes it.
          const next = e.relatedTarget as Node | null;
          if (open && next && !e.currentTarget.contains(next)) setOpen(false);
        }}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex items-center justify-between rounded-full py-1.5 pl-1.5 pr-1.5 transition-[background-color,box-shadow,border-color] duration-500",
            scrolled || open
              ? "glass-strong"
              : "border border-transparent bg-transparent",
          )}
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-3"
            onClick={() => setOpen(false)}
            aria-label={`${site.name} — home`}
          >
            <Monogram className="transition-transform duration-500 group-hover:rotate-[20deg]" />
            <span className="text-sm font-medium tracking-tight text-ink">
              {site.name}
            </span>
          </Link>

          <ul className="hidden items-center gap-0.5 md:flex">
            {nav.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <SectionLink
                    isHome={isHome}
                    id={item.id}
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative isolate block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                      isActive ? "text-ink" : "text-muted hover:text-ink",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-white/[0.08] shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    ) : null}
                    {item.label}
                  </SectionLink>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-1.5">
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-canvas transition-colors hover:bg-white sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
            <button
              ref={buttonRef}
              type="button"
              className="grid size-9 place-items-center rounded-full text-ink transition-colors hover:bg-white/[0.08] md:hidden"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls={open ? menuId : undefined}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open ? (
            <motion.div
              id={menuId}
              key="menu"
              initial={{ opacity: 0, y: -8, scale: 0.98, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6, scale: 0.98, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="glass-strong absolute inset-x-0 top-[calc(100%+0.5rem)] max-h-[calc(100dvh-5rem)] origin-top overflow-y-auto overscroll-contain rounded-3xl p-2 md:hidden"
            >
              <ul className="flex flex-col">
                {nav.map((item) => (
                  <li key={item.id}>
                    <SectionLink
                      isHome={isHome}
                      id={item.id}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "true" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-base transition-colors hover:bg-white/[0.06]",
                        active === item.id ? "text-ink" : "text-muted",
                      )}
                    >
                      {item.label}
                      <span aria-hidden className="font-mono text-xs text-subtle">
                        /{item.id}
                      </span>
                    </SectionLink>
                  </li>
                ))}
                <li className="p-1 pt-2">
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-ink text-sm font-medium text-canvas"
                  >
                    Connect on LinkedIn <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              </ul>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
