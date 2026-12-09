import { memo } from "react";
import Image from "next/image";
import { MdArrowForward } from "react-icons/md";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";
import type { ICoursePathway } from "@/constants";

// Components
import { Badge, Card, Heading, OverlayButton, Text } from "@/components/common";

interface ICourseCardProps {
  course: ICoursePathway;
}

const CourseCard = ({ course }: ICourseCardProps) => {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-6 transition-colors duration-150 hover:border-border">
      <div className="relative mb-6 aspect-3/2 w-full overflow-hidden rounded-16 bg-surface-elevated">
        <Image
          src={course.image}
          alt={course.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-3">
        <Badge variant="accent">{course.badge}</Badge>
        <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading3}>
          {course.title}
        </Heading>
        <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
          {course.description}
        </Text>

        <ul className="mt-1 flex flex-col gap-1.5 text-body-sm text-text-secondary">
          {course.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span aria-hidden="true" className="text-success">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-4">
          <OverlayButton
            overlay={{ type: "course", courseId: course.id }}
            label={course.ctaLabel}
            variants={Variants.Secondary}
            rightIcon={<MdArrowForward aria-hidden="true" className="size-4" />}
          />
        </div>
      </div>
    </Card>
  );
};

export default memo(CourseCard);
