"use client";

import Image from "next/image";
import { Car } from "lucide-react";
import { useState } from "react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";

interface SafeImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
}

/** Fills its (relatively positioned) parent. Shows a placeholder when no image is configured or loading fails. */
export function SafeImage({ src, alt, sizes, className, priority }: SafeImageProps) {
  const { ui } = useLocaleContext();
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt || ui.imageFallback}
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-steel text-white/60"
      >
        <Car aria-hidden="true" className="size-10" strokeWidth={1.25} />
        <span className="text-xs font-medium">{ui.imageFallback}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={className ?? "object-cover"}
      onError={() => setFailedSrc(src)}
    />
  );
}
