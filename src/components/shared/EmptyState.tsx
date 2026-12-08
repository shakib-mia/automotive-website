import { SearchX } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center rounded-lg border border-dashed border-line bg-paper px-6 py-16 text-center">
      <SearchX aria-hidden="true" className="size-10 text-muted" strokeWidth={1.5} />
      <h2 className="mt-5 text-xl font-bold text-navy">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{description}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </div>
  );
}
