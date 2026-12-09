import { memo } from "react";

// Constants
// Components
import { FeatureCard } from "@/components";
import { Container, SectionHeader } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IFeaturesProps {
  content: LandingContent["features"];
}

const Features = ({ content }: IFeaturesProps) => {
  return (
    <section id="features" className="scroll-mt-20 border-t border-divider py-16 xl:py-24">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.items.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default memo(Features);
