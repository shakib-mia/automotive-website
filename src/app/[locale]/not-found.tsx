"use client";

import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { buttonStyles } from "@/components/shared/Buttons";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { localePath } from "@/lib/locale";

export default function NotFound() {
  const { locale, ui } = useLocaleContext();
  return (
    <section className="on-dark bg-navy text-white">
      <Container className="flex min-h-[70vh] flex-col justify-center py-20">
        <p aria-hidden="true" className="text-[7rem] font-extrabold leading-none tracking-tighter text-racing sm:text-[10rem]">
          {ui.notFound.code}
        </p>
        <h1 className="mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">{ui.notFound.title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">{ui.notFound.description}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link href={localePath(locale, "/")} className={buttonStyles("primary")}>
            {ui.cta.returnHome}
          </Link>
          <Link href={localePath(locale, "/vehicles")} className={buttonStyles("secondary-dark")}>
            {ui.cta.browseVehicles}
          </Link>
        </div>
      </Container>
    </section>
  );
}
