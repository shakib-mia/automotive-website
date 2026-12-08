import { Search } from "lucide-react";

interface VehicleSearchProps {
  value: string;
  onChange: (value: string) => void;
  label: string;
  placeholder: string;
}

export function VehicleSearch({ value, onChange, label, placeholder }: VehicleSearchProps) {
  return (
    <div>
      <label htmlFor="vehicle-search" className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Search aria-hidden="true" className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input
          id="vehicle-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete="off"
          className="h-14 w-full rounded-md border border-line bg-white pl-12 pr-4 text-base text-navy placeholder:text-muted/80 focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
        />
      </div>
    </div>
  );
}
