import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { VehicleGrid } from "@/components/vehicles/VehicleGrid";
import type { VehicleSummary } from "@/types";

interface RelatedVehiclesProps {
  vehicles: VehicleSummary[];
  title: string;
  description: string;
}

export function RelatedVehicles({ vehicles, title, description }: RelatedVehiclesProps) {
  if (vehicles.length === 0) return null;
  return (
    <section className="border-t border-line bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading title={title} description={description} />
        <VehicleGrid vehicles={vehicles} className="mt-10 lg:grid-cols-3" />
      </Container>
    </section>
  );
}
