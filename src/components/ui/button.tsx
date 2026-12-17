import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "glass";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium tracking-tight whitespace-nowrap transition-[transform,background-color,box-shadow,color] duration-300 ease-[var(--ease-out-expo)] active:scale-[0.98] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "h-12 px-6 bg-ink text-canvas shadow-[0_0_0_1px_rgb(255_255_255/0.2),0_10px_40px_-10px_rgb(165_180_252/0.55)] hover:bg-white hover:shadow-[0_0_0_1px_rgb(255_255_255/0.35),0_14px_50px_-10px_rgb(165_180_252/0.75)]",
  glass:
    "h-12 px-6 glass text-ink hover:bg-white/[0.07]",
};

type Common = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** "external" shows ↗ and opens in a new tab; "next" shows → ; "none" shows nothing. */
  icon?: "external" | "next" | "down" | "none";
};

function Icon({ icon }: { icon: Common["icon"] }) {
  if (icon === "external")
    return (
      <ArrowUpRight
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
      />
    );
  if (icon === "next")
    return (
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5"
      />
    );
  if (icon === "down")
    return (
      <ArrowRight
        aria-hidden
        className="size-4 rotate-90 transition-transform duration-300 group-hover/btn:translate-y-0.5"
      />
    );
  return null;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon = "next",
  ...rest
}: Common & Omit<ComponentProps<typeof Link>, "className" | "children">) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
      <Icon icon={icon} />
    </Link>
  );
}

/**
 * A same-page jump (href="#section"). A plain anchor, so the browser moves the
 * keyboard starting point to the target section along with the scroll.
 */
export function AnchorButton({
  href,
  children,
  variant = "primary",
  className,
  icon = "down",
  ...rest
}: Common & { href: `#${string}` } & Omit<ComponentProps<"a">, "className" | "children" | "href">) {
  return (
    <a href={href} className={cn(base, variants[variant], className)} {...rest}>
      {children}
      <Icon icon={icon} />
    </a>
  );
}

export function ExternalButton({
  href,
  children,
  variant = "primary",
  className,
  icon = "external",
  ...rest
}: Common & Omit<ComponentProps<"a">, "className" | "children">) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(base, variants[variant], className)}
      {...rest}
    >
      {children}
      <Icon icon={icon} />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
