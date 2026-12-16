"use client";

import { useState } from "react";
import { MessageSquare, Phone, CheckCircle, AlertCircle, Loader2, X } from "lucide-react";
import { useLocaleContext } from "@/components/shared/LocaleProvider";
import type { ShopInfo } from "@/types";

interface PartInquiryProps {
  locale: string;
  slug: string;
  priceLabel: string;
  whatsappMessage: string;
  copy: {
    title: string;
    description: string;
    button: string;
    whatsapp: string;
    phone: string;
  };
  ui: {
    common: { configNotice: string };
    cta: { whatsapp: string; callUs: string };
  };
  shop: ShopInfo;
}

export function PartInquiry({
  locale,
  slug,
  priceLabel,
  whatsappMessage,
  copy,
  ui,
  shop,
}: PartInquiryProps) {
  const { locale: currentLocale } = useLocaleContext();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleWhatsApp = () => {
    const url = `https://wa.me/${shop.whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(url, "_blank");
  };

  const handlePhone = () => {
    window.location.href = `tel:${shop.phone}`;
  };

  const handleInquiry = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch(`/api/parts/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale: currentLocale, slug, price: priceLabel }),
      });

      if (!res.ok) throw new Error("Failed to send inquiry");
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } catch {
      setStatus("error");
      setErrorMessage(ui.common.configNotice);
    }
  };

  return (
    <div className="rounded-xl border border-line bg-white p-6 shadow-sm">
      <h3 className="text-lg font-bold text-navy">{copy.title}</h3>
      <p className="mt-2 text-sm text-charcoal/70">{copy.description}</p>

      {status === "success" && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald/10 p-3 text-emerald-700">
          <CheckCircle className="size-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">Inquiry sent! The shop will contact you soon.</p>
        </div>
      )}

      {status === "error" && (
        <div className="mt-4 flex items-center gap-2 rounded-lg bg-racing/10 p-3 text-racing">
          <AlertCircle className="size-5 shrink-0" aria-hidden="true" />
          <p className="text-sm font-medium">{errorMessage || "Failed to send inquiry. Please try again."}</p>
        </div>
      )}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handleWhatsApp}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-500 focus-visible:ring-offset-2 disabled:opacity-50"
          disabled={status === "loading"}
        >
          <MessageSquare className="size-5" aria-hidden="true" />
          {status === "loading" ? (
            <>
              <Loader2 className="size-5 animate-spin" aria-hidden="true" />
              Sending...
            </>
          ) : (
            ui.cta.whatsapp
          )}
        </button>

        <button
          type="button"
          onClick={handlePhone}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-semibold text-navy hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing focus-visible:ring-offset-2"
        >
          <Phone className="size-5" aria-hidden="true" />
          {ui.cta.callUs}
        </button>
      </div>

      <form onSubmit={handleInquiry} className="mt-5 space-y-4">
        <input type="hidden" name="slug" value={slug} />
        <input type="hidden" name="price" value={priceLabel} />
        <input type="hidden" name="shopName" value={shop.name} />

        <div>
          <label htmlFor="name" className="block text-sm font-medium text-charcoal">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
            placeholder="Your name"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-charcoal">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
            placeholder="Your phone number"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-charcoal">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            className="mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing"
            placeholder="your@email.com"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-charcoal">Message</label>
          <textarea
            id="message"
            name="message"
            rows={3}
            className="mt-1.5 w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-racing focus:outline-none focus:ring-1 focus:ring-racing resize-none"
            placeholder="Ask about fitment, availability, or request a quote..."
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full rounded-lg bg-racing-dark px-5 py-3 text-sm font-semibold text-white hover:bg-racing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-racing focus-visible:ring-offset-2 disabled:opacity-50"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="size-5 animate-spin mr-2" aria-hidden="true" />
              Sending...
            </>
          ) : (
            copy.button
          )}
        </button>
      </form>
    </div>
  );
}