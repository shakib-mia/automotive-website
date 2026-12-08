"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, type KeyboardEvent } from "react";
import { SafeImage } from "@/components/shared/SafeImage";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import { formatNumber } from "@/lib/format";
import { template } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { ImageAsset } from "@/types";

interface VehicleGalleryProps {
  images: ImageAsset[];
  copy: { gallery: string; prev: string; next: string; thumb: string };
}

export function VehicleGallery({ images, copy }: VehicleGalleryProps) {
  const { locale } = useLocaleContext();
  const [index, setIndex] = useState(0);
  const count = Math.max(images.length, 1);
  const current = images[index] ?? { src: "", alt: "" };

  const go = (next: number) => setIndex((next + count) % count);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") go(index + 1);
    if (event.key === "ArrowLeft") go(index - 1);
  };

  return (
    <section aria-label={copy.gallery} onKeyDown={onKeyDown}>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-steel">
        <SafeImage src={current.src} alt={current.alt} sizes="(min-width: 1024px) 60vw, 100vw" priority />
        {images.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label={copy.prev}
              className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md bg-white/90 text-navy shadow-soft hover:bg-white"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label={copy.next}
              className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-md bg-white/90 text-navy shadow-soft hover:bg-white"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
            <p
              aria-live="polite"
              className="absolute bottom-3 right-3 rounded-[4px] bg-navy/80 px-2.5 py-1 text-xs font-semibold text-white"
            >
              {formatNumber(index + 1, locale)} / {formatNumber(count, locale)}
            </p>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {images.map((image, position) => (
            <li key={image.src}>
              <button
                type="button"
                onClick={() => setIndex(position)}
                aria-label={template(copy.thumb, { number: formatNumber(position + 1, locale) })}
                aria-current={position === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-md border-2 bg-steel transition-opacity",
                  position === index ? "border-racing" : "border-transparent opacity-70 hover:opacity-100",
                )}
              >
                <SafeImage src={image.src} alt="" sizes="160px" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
