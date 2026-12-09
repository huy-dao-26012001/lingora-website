import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import Heading from "../Heading";
import Text from "../Text";

interface ISectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  headingAs?: HeadingElement;
  headingSize?: HeadingSizes;
  className?: string;
}

const SectionHeader = ({
  eyebrow,
  title,
  description,
  headingAs = HeadingElement.Heading2,
  headingSize = HeadingSizes.Heading2,
  className = "",
}: ISectionHeaderProps) => {
  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
        {eyebrow}
      </Text>
      <Heading as={headingAs} size={headingSize}>
        {title}
      </Heading>
      {description && (
        <Text variant={TextVariants.BodyLarge} className="max-w-3xl text-text-secondary">
          {description}
        </Text>
      )}
    </div>
  );
};

export default memo(SectionHeader);
