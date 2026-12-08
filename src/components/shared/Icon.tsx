import {
  BadgeCheck,
  ClipboardCheck,
  Car,
  Eye,
  FileText,
  Handshake,
  Headset,
  HeartHandshake,
  KeyRound,
  MessageCircle,
  Scale,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";

const ICONS: Record<IconName, LucideIcon> = {
  "shield-check": ShieldCheck,
  search: Search,
  "file-text": FileText,
  handshake: Handshake,
  wrench: Wrench,
  "message-circle": MessageCircle,
  car: Car,
  "key-round": KeyRound,
  "clipboard-check": ClipboardCheck,
  headset: Headset,
  scale: Scale,
  eye: Eye,
  target: Target,
  "heart-handshake": HeartHandshake,
  sparkles: Sparkles,
  "badge-check": BadgeCheck,
};

export function Icon({ name, className }: { name: IconName; className?: string }) {
  const Component = ICONS[name];
  return <Component aria-hidden="true" className={className ?? "size-5"} strokeWidth={1.75} />;
}
