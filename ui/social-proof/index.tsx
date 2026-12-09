import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import { Container, Heading, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface ISocialProofProps {
  content: LandingContent["socialProof"];
  ariaLabel: string;
}

const SocialProof = ({ content, ariaLabel }: ISocialProofProps) => {
  return (
    <section
      aria-label={ariaLabel}
      className="border-y border-divider bg-surface-elevated/60 py-8 md:py-12"
    >
      <Container>
        <div className="grid grid-cols-2 gap-6 xl:grid-cols-4 xl:gap-8">
          {content.metrics.map((metric) => (
            <div key={metric.id} className="flex flex-col gap-1">
              <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading2}>
                {metric.value}
              </Heading>
              <Text variant={TextVariants.BodySmall} className="text-text-secondary">
                {metric.label}
              </Text>
            </div>
          ))}
        </div>
        <Text variant={TextVariants.Caption} className="mt-5 text-text-muted">
          {content.caption}
        </Text>
      </Container>
    </section>
  );
};

export default memo(SocialProof);
