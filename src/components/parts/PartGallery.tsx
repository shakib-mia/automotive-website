"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";
import type { ImageAsset } from "@/types";

interface PartGalleryProps {
  images: ImageAsset[];
  copy: {
    gallery: string;
    prev: string;
    next: string;
    thumb: string;
  };
}

export function PartGallery({ images, copy }: PartGalleryProps) {
  const [current, setCurrent] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (images.length === 0) return null;

  const goPrev = () => setCurrent((c) => (c === 0 ? images.length - 1 : c - 1));
  const goNext = () => setCurrent((c) => (c === images.length - 1 ? 0 : c + 1));

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] rounded-lg overflow-hidden bg-steel">
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute inset-0 z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing focus-visible:ring-offset-2"
          aria-label={copy.gallery}
        />
        <SafeImage
          src={images[current].src}
          alt={images[current].alt}
          priority
          sizes="(min-width: 1024px) 50vw, 95vw"
          className="object-cover transition-opacity duration-300"
        />
        {images.length > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); goPrev(); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
              aria-label={copy.prev}
            >
              <ChevronLeft className="size-5 text-navy" aria-hidden="true" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); goNext(); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow-lg hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
              aria-label={copy.next}
            >
              <ChevronRight className="size-5 text-navy" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide" role="list" aria-label={copy.gallery}>
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`relative flex-shrink-0 w-20 h-15 rounded overflow-hidden border-2 transition-all ${
                idx === current ? "border-racing" : "border-transparent hover:border-navy/30"
              }`}
              aria-label={template(copy.thumb, { number: idx + 1 })}
              aria-current={idx === current ? "true" : "false"}
              role="listitem"
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95" onClick={() => setLightboxOpen(false)}>
          <button
            onClick={(e) => { e.stopPropagation(); setLightboxOpen(false); }}
            className="absolute top-4 right-4 rounded-full bg-white/10 p-2 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
            aria-label="Close gallery"
          >
            <X className="size-6 text-white" aria-hidden="true" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); goPrev(); }}
            className="absolute left-4 hidden md:block rounded-full bg-white/10 p-3 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
            aria-label={copy.prev}
          >
            <ChevronLeft className="size-7 text-white" aria-hidden="true" />
          </button>
          <div className="relative max-w-5xl max-h-[85vh]">
            <SafeImage
              src={images[current].src}
              alt={images[current].alt}
              sizes="100vw"
              className="max-w-full max-h-[85vh] object-contain"
              priority
            />
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); goNext(); }}
            className="absolute right-4 hidden md:block rounded-full bg-white/10 p-3 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing"
            aria-label={copy.next}
          >
            <ChevronRight className="size-7 text-white" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

function template(str: string, params: Record<string, string | number>): string {
  return str.replace(/\{(\w+)\}/g, (_, key) => String(params[key] ?? ""));
}