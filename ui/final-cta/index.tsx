import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";

// Components
import { Container, Heading, OverlayButton, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IFinalCtaProps {
  content: LandingContent["finalCta"];
}

const FinalCta = ({ content }: IFinalCtaProps) => {
  return (
    <section className="border-t border-divider py-16 xl:py-24">
      <Container>
        <div className="flex flex-col gap-6 rounded-24 border border-divider bg-surface-elevated p-8 md:p-12 xl:p-16">
          <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
            {content.eyebrow}
          </Text>

          <Heading
            as={HeadingElement.Heading2}
            size={HeadingSizes.DisplayMedium}
            className="max-w-3xl text-heading-2 md:text-heading-1 xl:text-display-md"
          >
            {content.title}
          </Heading>

          <Text variant={TextVariants.BodyLarge} className="max-w-2xl text-text-secondary">
            {content.description}
          </Text>

          <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
            <OverlayButton
              overlay={{ type: "booking" }}
              label={content.primaryCta}
              variants={Variants.Primary}
              customClassName="w-full sm:w-auto"
            />
            <OverlayButton
              overlay={{ type: "contact" }}
              label={content.secondaryCta}
              variants={Variants.Secondary}
              customClassName="w-full sm:w-auto"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(FinalCta);
