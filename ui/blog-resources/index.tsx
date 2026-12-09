import { memo } from "react";

// Constants
import { TextVariants, Variants } from "@/constants";

// Components
import { BlogCard } from "@/components";
import { Container, OverlayButton, SectionHeader, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IBlogResourcesProps {
  content: LandingContent["blog"];
  readArticleLabel: string;
}

const BlogResources = ({ content, readArticleLabel }: IBlogResourcesProps) => {
  return (
    <section id="blog" className="scroll-mt-20 py-16 xl:py-24">
      <Container>
        <SectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          description={content.description}
        />

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {content.articles.map((article) => (
            <BlogCard key={article.id} article={article} readArticleLabel={readArticleLabel} />
          ))}
        </div>

        <Text variant={TextVariants.BodySmall} className="mt-8 text-text-secondary">
          {content.subNote}
        </Text>

        <div className="mt-6">
          <OverlayButton
            overlay={{ type: "journal" }}
            label={content.ctaLabel}
            variants={Variants.Secondary}
          />
        </div>
      </Container>
    </section>
  );
};

export default memo(BlogResources);
