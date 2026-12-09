import { memo } from "react";

// Constants
import { TextVariants, Variants } from "@/constants";

// Components
import { TeacherCard } from "@/components";
import { Container, OverlayButton, SectionHeader, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IMeetOurTeachersProps {
  content: LandingContent["teachers"];
}

const MeetOurTeachers = ({ content }: IMeetOurTeachersProps) => {
  return (
    <section
      id="teachers"
      className="scroll-mt-20 border-t border-divider bg-surface-elevated/40 py-16 xl:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.teachers.map((teacher) => (
            <TeacherCard key={teacher.id} teacher={teacher} />
          ))}
        </div>

        <Text variant={TextVariants.Caption} className="mt-6 text-text-muted">
          {content.footnote}
        </Text>

        <div className="mt-6">
          <OverlayButton
            overlay={{ type: "teachers" }}
            label={content.ctaLabel}
            variants={Variants.Secondary}
          />
        </div>
      </Container>
    </section>
  );
};

export default memo(MeetOurTeachers);
