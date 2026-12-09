import { memo } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";
import type { ITeacherItem } from "@/constants";

// Components
import { Badge, Card, Heading, Text } from "@/components/common";

interface ITeacherCardProps {
  teacher: ITeacherItem;
}

const TeacherCard = ({ teacher }: ITeacherCardProps) => {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-6">
      <div className="relative mb-5 aspect-3/2 w-full overflow-hidden rounded-16 bg-surface-elevated">
        <Image
          src={teacher.image}
          alt={teacher.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <Badge variant="neutral">{teacher.languages}</Badge>
        <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading4} className="mt-1">
          {teacher.name}
        </Heading>
        <Text variant={TextVariants.BodySmall} className="font-semibold text-primary">
          {teacher.role}
        </Text>
        <Text variant={TextVariants.BodySmall} className="text-text-secondary">
          {teacher.bio}
        </Text>
      </div>
    </Card>
  );
};

export default memo(TeacherCard);
