import { memo } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";

// Components
import { Container, Heading, OverlayButton, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface ICommunityProps {
  content: LandingContent["community"];
}

const Community = ({ content }: ICommunityProps) => {
  return (
    <section
      id="community"
      className="scroll-mt-20 border-t border-divider bg-surface-elevated/40 py-16 xl:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
          {/* Invitation */}
          <div className="flex flex-col gap-6">
            <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
              {content.eyebrow}
            </Text>

            <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading1}>
              {content.title}
            </Heading>

            <Text variant={TextVariants.BodyLarge} className="text-text-secondary">
              {content.description}
            </Text>

            <Text
              variant={TextVariants.BodyMedium}
              className="font-medium whitespace-pre-line text-foreground"
            >
              {content.highlights}
            </Text>

            <div className="pt-2">
              <OverlayButton
                overlay={{ type: "community" }}
                label={content.ctaLabel}
                variants={Variants.Primary}
              />
            </div>
          </div>

          {/* Community imagery */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-24 border border-divider bg-surface-elevated xl:aspect-6/5">
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 608px"
                className="object-cover"
              />
            </div>
            <Text variant={TextVariants.BodySmall} className="text-text-secondary">
              {content.imageCaption}
            </Text>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(Community);
