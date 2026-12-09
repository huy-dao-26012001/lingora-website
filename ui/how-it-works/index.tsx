import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import { Container, Heading, SectionHeader, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IHowItWorksProps {
  content: LandingContent["howItWorks"];
}

const HowItWorks = ({ content }: IHowItWorksProps) => {
  return (
    <section className="border-y border-divider bg-surface-elevated/60 py-16 xl:py-24">
      <Container>
        <SectionHeader eyebrow={content.eyebrow} title={content.title} />

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
          {content.steps.map((step) => (
            <div key={step.number} className="flex flex-col gap-3">
              <span className="font-heading text-heading-2 text-primary">{step.number}</span>
              <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading3}>
                {step.title}
              </Heading>
              <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
                {step.description}
              </Text>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default memo(HowItWorks);
