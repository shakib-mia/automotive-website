import { Container } from "@/components/shared/Container";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { PartCard } from "./PartCard";
import type { PartSummary } from "@/types";

interface RelatedPartsProps {
  parts: PartSummary[];
  title: string;
  description: string;
}

export function RelatedParts({ parts, title, description }: RelatedPartsProps) {
  if (parts.length === 0) return null;
  return (
    <section className="border-t border-line bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading title={title} description={description} />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {parts.map((part, idx) => (
            <PartCard key={part.slug} part={part} priority={idx < 3} />
          ))}
        </div>
      </Container>
    </section>
  );
}