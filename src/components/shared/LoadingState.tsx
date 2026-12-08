"use client";

import { LoaderCircle } from "lucide-react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";

export function LoadingState() {
  const { ui } = useLocaleContext();
  return (
    <div role="status" aria-live="polite" className="flex min-h-[50vh] items-center justify-center gap-3 text-muted">
      <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
      <span className="text-sm font-medium">{ui.loading.title}</span>
    </div>
  );
}
