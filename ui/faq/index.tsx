import { memo } from "react";

// Constants
import { Variants } from "@/constants";

// Components
import { Container, OverlayButton, SectionHeader } from "@/components/common";
import FaqAccordion from "./FaqAccordion";
import type { LandingContent } from "@/i18n/content";

interface IFaqProps {
  content: LandingContent["faq"];
}

const Faq = ({ content }: IFaqProps) => {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-divider bg-surface-elevated/40 py-16 xl:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <FaqAccordion items={content.items} />

        <div className="mt-10">
          <OverlayButton
            overlay={{ type: "contact" }}
            label={content.ctaLabel}
            variants={Variants.Secondary}
          />
        </div>
      </Container>
    </section>
  );
};

export default memo(Faq);
