import { Info, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NoticeProps {
  children: ReactNode;
  tone?: "info" | "warning";
  className?: string;
}

/** Small inline notice used to flag sample / placeholder / draft content. */
export function Notice({ children, tone = "info", className }: NoticeProps) {
  const Icon = tone === "warning" ? TriangleAlert : Info;
  return (
    <p
      className={cn(
        "flex items-start gap-3 rounded-md border px-4 py-3 text-sm leading-relaxed",
        tone === "warning"
          ? "border-amber-300 bg-amber-50 text-amber-950"
          : "border-line bg-paper text-charcoal",
        className,
      )}
    >
      <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}
