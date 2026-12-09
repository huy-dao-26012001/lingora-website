import { memo } from "react";

// Constants
// Components
import { CourseCard } from "@/components";
import { Container, SectionHeader } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface ILearningJourneyProps {
  content: LandingContent["learningJourney"];
}

const LearningJourney = ({ content }: ILearningJourneyProps) => {
  return (
    <section id="courses" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {content.courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default memo(LearningJourney);
