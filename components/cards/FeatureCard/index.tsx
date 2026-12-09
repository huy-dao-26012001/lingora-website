import { memo } from "react";
import {
  MdAutoGraph,
  MdChatBubbleOutline,
  MdExplore,
  MdPublic,
  MdSchedule,
  MdSchool,
} from "react-icons/md";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";
import type { IFeatureItem } from "@/constants";

// Components
import { Card, Heading, Text } from "@/components/common";

interface IFeatureCardProps {
  feature: IFeatureItem;
}

const iconMap = {
  path: MdExplore,
  teachers: MdSchool,
  conversation: MdChatBubbleOutline,
  flexible: MdSchedule,
  progress: MdAutoGraph,
  culture: MdPublic,
};

const FeatureCard = ({ feature }: IFeatureCardProps) => {
  const Icon = iconMap[feature.icon];

  return (
    <Card className="flex h-full flex-col gap-4 p-6">
      <div className="inline-flex size-12 items-center justify-center rounded-12 bg-accent text-foreground">
        <Icon aria-hidden="true" className="size-6" />
      </div>
      <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading4}>
        {feature.title}
      </Heading>
      <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
        {feature.description}
      </Text>
    </Card>
  );
};

export default memo(FeatureCard);
