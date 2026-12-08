import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { localePath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";

export type ButtonVariant = "primary" | "secondary" | "secondary-dark" | "ghost";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-racing-dark text-white hover:bg-[#a82430]",
  secondary: "border border-navy text-navy hover:bg-navy hover:text-white",
  "secondary-dark": "border border-white/40 text-white hover:border-white hover:bg-white hover:text-navy",
  ghost: "text-navy underline-offset-4 hover:text-racing-dark hover:underline px-0",
};

export function buttonStyles(variant: ButtonVariant, className?: string): string {
  return cn(BASE, VARIANTS[variant], className);
}

interface ButtonLinkProps {
  locale: Locale;
  /** Internal path without locale prefix (e.g. "/vehicles"). */
  href: string;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
}

function ButtonLink({ variant, locale, href, children, className, arrow }: ButtonLinkProps & { variant: ButtonVariant }) {
  return (
    <Link href={localePath(locale, href)} className={buttonStyles(variant, className)}>
      {children}
      {arrow ? <ArrowRight aria-hidden="true" className="size-4" /> : null}
    </Link>
  );
}

export function PrimaryButton(props: ButtonLinkProps) {
  return <ButtonLink variant="primary" {...props} />;
}

export function SecondaryButton(props: ButtonLinkProps & { onDark?: boolean }) {
  const { onDark, ...rest } = props;
  return <ButtonLink variant={onDark ? "secondary-dark" : "secondary"} {...rest} />;
}
