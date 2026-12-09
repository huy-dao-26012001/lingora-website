import { memo } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";

// Components
import { Container, Heading, OverlayButton, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IAboutUsProps {
  content: LandingContent["aboutUs"];
}

const AboutUs = ({ content }: IAboutUsProps) => {
  return (
    <section id="about-us" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
          {/* Studio image */}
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
            <Text variant={TextVariants.Caption} className="text-text-muted">
              {content.imageCaption}
            </Text>
          </div>

          {/* Philosophy copy */}
          <div className="flex flex-col gap-6">
            <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
              {content.eyebrow}
            </Text>

            <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading1}>
              {content.title}
            </Heading>

            <Text variant={TextVariants.BodyLarge} className="font-medium text-foreground">
              {content.lead}
            </Text>

            <div className="flex flex-col gap-4">
              {content.paragraphs.map((paragraph) => (
                <Text
                  key={paragraph}
                  variant={TextVariants.BodyMedium}
                  className="text-text-secondary"
                >
                  {paragraph}
                </Text>
              ))}
            </div>

            <div className="pt-2">
              <OverlayButton
                overlay={{ type: "teachers" }}
                label={content.ctaLabel}
                variants={Variants.Secondary}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(AboutUs);
