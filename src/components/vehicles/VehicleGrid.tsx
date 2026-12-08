import { VehicleCard } from "@/components/vehicles/VehicleCard";
import { cn } from "@/lib/utils";
import type { VehicleSummary } from "@/types";

interface VehicleGridProps {
  vehicles: VehicleSummary[];
  className?: string;
  priorityCount?: number;
}

export function VehicleGrid({ vehicles, className, priorityCount = 0 }: VehicleGridProps) {
  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2", className ?? "lg:grid-cols-3")}>
      {vehicles.map((vehicle, index) => (
        <li key={vehicle.id}>
          <VehicleCard vehicle={vehicle} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}
