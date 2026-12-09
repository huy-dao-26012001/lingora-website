import { memo } from "react";

// Constants
import { TextVariants } from "@/constants";

// Components
import { PricingCard } from "@/components";
import { Container, SectionHeader, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IPricingProps {
  content: LandingContent["pricing"];
}

const Pricing = ({ content }: IPricingProps) => {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-divider py-16 xl:py-24">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <Text variant={TextVariants.Caption} className="mt-8 text-text-muted">
          {content.footnote}
        </Text>
      </Container>
    </section>
  );
};

export default memo(Pricing);
