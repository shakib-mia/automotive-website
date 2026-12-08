import type { SortKey } from "@/types";

interface VehicleSortProps {
  value: SortKey;
  onChange: (value: SortKey) => void;
  label: string;
  options: Record<SortKey, string>;
}

export function VehicleSort({ value, onChange, label, options }: VehicleSortProps) {
  const keys: SortKey[] = ["newest", "price-asc", "price-desc"];
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="vehicle-sort" className="whitespace-nowrap text-sm font-medium text-muted">
        {label}
      </label>
      <select
        id="vehicle-sort"
        value={value}
        onChange={(event) => onChange(event.target.value as SortKey)}
        className="h-11 rounded-md border border-line bg-white px-3 text-sm font-semibold text-navy focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/15"
      >
        {keys.map((key) => (
          <option key={key} value={key}>
            {options[key]}
          </option>
        ))}
      </select>
    </div>
  );
}
