import { memo } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";

// Components
import { Avatar, Container, Heading, LinkButton, OverlayButton, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IHeroProps {
  content: LandingContent["hero"];
  avatarLabel: string;
}

const Hero = ({ content, avatarLabel }: IHeroProps) => {
  return (
    <section id="home" className="py-12 md:py-16 xl:py-14">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
          {/* Hero story */}
          <div className="flex flex-col gap-6">
            <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
              {content.eyebrow}
            </Text>

            <Heading
              as={HeadingElement.Heading1}
              size={HeadingSizes.DisplayLarge}
              className="text-heading-1 md:text-display-md xl:text-display-lg"
            >
              {content.title}
            </Heading>

            <Text variant={TextVariants.BodyLarge} className="max-w-xl text-text-secondary">
              {content.description}
            </Text>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <OverlayButton
                overlay={{ type: "booking" }}
                label={content.primaryCta}
                variants={Variants.Primary}
                customClassName="w-full sm:w-auto"
              />
              <LinkButton href="#courses" className="w-full sm:w-auto">
                {content.secondaryCta}
              </LinkButton>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Avatar initials="LG" label={avatarLabel} />
              <Text variant={TextVariants.BodySmall} className="text-text-secondary">
                {content.welcomeText}
              </Text>
            </div>
          </div>

          {/* Hero photography */}
          <div className="flex flex-col gap-3">
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-24 border border-divider bg-surface-elevated xl:aspect-6/5">
              <Image
                src={content.image}
                alt={content.imageAlt}
                fill
                loading="eager"
                sizes="(max-width: 1279px) 100vw, 608px"
                className="object-cover"
              />
            </div>

            <div className="grid grid-cols-2 items-center divide-x divide-divider rounded-16 border border-divider bg-surface px-5 py-4">
              <Text variant={TextVariants.BodyLarge} className="pr-4 font-medium text-foreground">
                {content.exchangeLeft}
              </Text>
              <Text variant={TextVariants.BodyLarge} className="pl-4 font-medium text-primary">
                {content.exchangeRight}
              </Text>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(Hero);
