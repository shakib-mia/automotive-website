import { MessageCircle } from "lucide-react";
import { buildWhatsappUrl, cn, isConfigured } from "@/lib/utils";

interface WhatsAppButtonProps {
  number: string;
  message: string;
  label: string;
  /** Shown when no WhatsApp number is configured. */
  notConfiguredLabel: string;
  className?: string;
}

const STYLES =
  "inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-sm font-semibold transition-colors duration-200";

export function WhatsAppButton({ number, message, label, notConfiguredLabel, className }: WhatsAppButtonProps) {
  const url = isConfigured(number) ? buildWhatsappUrl(number, message) : null;

  if (!url) {
    return (
      <div className={className}>
        <span
          aria-disabled="true"
          className={cn(STYLES, "w-full cursor-not-allowed border border-dashed border-line bg-paper text-muted")}
        >
          <MessageCircle aria-hidden="true" className="size-4" />
          {label}
        </span>
        <p className="mt-2 text-xs leading-relaxed text-muted">{notConfiguredLabel}</p>
      </div>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(STYLES, "bg-[#128c4a] text-white hover:bg-[#0e7039]", className)}
    >
      <MessageCircle aria-hidden="true" className="size-4" />
      {label}
    </a>
  );
}
