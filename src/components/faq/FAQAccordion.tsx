"use client";

import { ChevronDown } from "lucide-react";
import { useRef, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/types";

interface FAQAccordionProps {
  items: FaqItem[];
  idPrefix: string;
  /** Indexes open on first render. */
  defaultOpen?: number[];
}

export function FAQAccordion({ items, idPrefix, defaultOpen = [] }: FAQAccordionProps) {
  const [open, setOpen] = useState<Set<number>>(() => new Set(defaultOpen));
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = (index: number) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  /** Arrow keys / Home / End move focus between question buttons (WAI-ARIA accordion pattern). */
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const triggers = Array.from(rootRef.current?.querySelectorAll<HTMLButtonElement>("button[data-trigger]") ?? []);
    const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
    if (current === -1) return;
    let target = -1;
    if (event.key === "ArrowDown") target = (current + 1) % triggers.length;
    if (event.key === "ArrowUp") target = (current - 1 + triggers.length) % triggers.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = triggers.length - 1;
    if (target >= 0) {
      event.preventDefault();
      triggers[target].focus();
    }
  };

  return (
    <div ref={rootRef} onKeyDown={onKeyDown} className="divide-y divide-line border-y border-line">
      {items.map((item, index) => {
        const isOpen = open.has(index);
        const buttonId = `${idPrefix}-trigger-${index}`;
        const panelId = `${idPrefix}-panel-${index}`;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                id={buttonId}
                data-trigger
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-bold text-navy transition-colors hover:text-racing-dark sm:text-lg"
              >
                <span>{item.question}</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn("size-5 shrink-0 transition-transform duration-200", isOpen && "rotate-180 text-racing-dark")}
                />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className="max-w-3xl pb-6 text-base leading-relaxed text-charcoal/85">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
