import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  dark?: boolean;
  className?: string;
  aos?: string;
  aosDelay?: number;
}

export function SectionHeading({ eyebrow, title, description, dark, className, aos = "fade-up", aosDelay = 0 }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)} data-aos={aos} data-aos-delay={aosDelay}>
      {eyebrow ? (
        <p className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-racing-dark">
          <span aria-hidden="true" className="h-px w-8 bg-racing" />
          <span className={dark ? "text-racing" : undefined}>{eyebrow}</span>
        </p>
      ) : null}
      <h2
        className={cn(
          "text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-4 text-base leading-relaxed sm:text-lg", dark ? "text-white/75" : "text-muted")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
