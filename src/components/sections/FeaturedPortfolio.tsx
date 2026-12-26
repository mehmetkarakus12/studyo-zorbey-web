import { PhotoGrid } from "./PhotoGrid";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { getFeaturedPortfolioProjects } from "@/lib/data/portfolio";
import { ctaLabels } from "@/config/site";

export async function FeaturedPortfolio() {
  const projects = await getFeaturedPortfolioProjects();

  if (projects.length === 0) return null;

  return (
    <Section tone="sunken">
      <Container>
        <SectionHeading
          eyebrow="Portfolyo"
          title="Öne Çıkan Düğün Hikâyeleri"
          description="Manisa'da çektiğimiz düğün hikâyelerinden seçkiler."
          action={
            <Button href="/portfolyo" variant="ghost" size="sm">
              {ctaLabels.viewAllPortfolio}
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
                aria-hidden
              />
            </Button>
          }
        />

        <PhotoGrid projects={projects} featured />
      </Container>
    </Section>
  );
}
