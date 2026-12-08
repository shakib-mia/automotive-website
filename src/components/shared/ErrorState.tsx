"use client";

import Link from "next/link";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { Container } from "@/components/shared/Container";
import { buttonStyles } from "@/components/shared/Buttons";
import { localePath } from "@/lib/locale";

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  const { locale, ui } = useLocaleContext();
  return (
    <Container className="flex min-h-[55vh] flex-col items-start justify-center py-20">
      <p className="text-sm font-bold uppercase tracking-[0.18em] text-racing-dark">{ui.error.title}</p>
      <h1 className="mt-4 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">{ui.error.title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{ui.error.description}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={onRetry} className={buttonStyles("primary")}>
          {ui.error.retry}
        </button>
        <Link href={localePath(locale, "/")} className={buttonStyles("secondary")}>
          {ui.cta.returnHome}
        </Link>
      </div>
    </Container>
  );
}
