import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import { Avatar, Container, Heading, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface ITestimonialsProps {
  content: LandingContent["testimonials"];
  avatarLabel: string;
}

const Testimonials = ({ content, avatarLabel }: ITestimonialsProps) => {
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-y border-divider bg-surface-elevated/60 py-16 xl:py-24"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 xl:grid-cols-2 xl:gap-16">
          {/* Editorial quote */}
          <div className="flex flex-col gap-6">
            <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
              {content.eyebrow}
            </Text>

            <blockquote className="font-heading text-heading-3 text-foreground md:text-heading-2">
              {content.quote}
            </blockquote>

            <Text variant={TextVariants.Caption} className="text-text-muted">
              {content.footnote}
            </Text>
          </div>

          {/* Student details */}
          <div className="flex flex-col gap-4 rounded-24 border border-divider bg-surface p-8">
            <Avatar initials="SN" label={avatarLabel} />
            <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading3}>
              {content.studentName}
            </Heading>
            <Text
              variant={TextVariants.BodyMedium}
              className="whitespace-pre-line text-text-secondary"
            >
              {content.studentBackground}
            </Text>
            <Text variant={TextVariants.BodySmall} className="font-semibold text-primary">
              {content.closingLine}
            </Text>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default memo(Testimonials);
