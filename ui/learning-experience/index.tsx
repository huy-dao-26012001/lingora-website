import { memo } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import { Card, Container, Heading, LinkButton, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface ILearningExperienceProps {
  content: LandingContent["learningExperience"];
}

const LearningExperience = ({ content }: ILearningExperienceProps) => {
  const { preview } = content;

  return (
    <section id="experience" className="scroll-mt-20 border-t border-divider py-16 xl:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
          {/* Experience story */}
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

            <ul className="flex flex-col gap-4 py-2">
              {content.highlights.map((item) => (
                <li
                  key={item.text}
                  className="flex items-center gap-3 text-body-md text-foreground"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-8 bg-accent text-sm font-semibold text-foreground"
                  >
                    {item.icon}
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2">
              <LinkButton href="#courses">{content.ctaLabel}</LinkButton>
            </div>
          </div>

          {/* Lesson preview card */}
          <Card className="flex flex-col gap-5 p-6">
            <div className="relative aspect-3/2 w-full overflow-hidden rounded-16 bg-surface-elevated">
              <Image
                src={preview.image}
                alt={preview.imageAlt}
                fill
                sizes="(max-width: 1279px) 100vw, 584px"
                className="object-cover"
              />
            </div>

            <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
              {preview.eyebrow}
            </Text>

            <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading3}>
              {preview.title}
            </Heading>

            <Text variant={TextVariants.BodyLarge} className="font-semibold text-primary">
              {preview.phrase}
            </Text>

            <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
              {preview.translation}
            </Text>

            <div className="grid grid-cols-1 gap-2 rounded-12 bg-surface-elevated px-4 py-3 sm:grid-cols-2 sm:items-center">
              <Text variant={TextVariants.Caption} className="font-semibold text-success">
                {preview.feedbackLeft}
              </Text>
              <Text variant={TextVariants.Caption} className="text-text-secondary sm:text-right">
                {preview.feedbackRight}
              </Text>
            </div>
          </Card>
        </div>
      </Container>
    </section>
  );
};

export default memo(LearningExperience);
