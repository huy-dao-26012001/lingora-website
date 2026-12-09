import { memo } from "react";
import Image from "next/image";
import { MdArrowForward } from "react-icons/md";

// Constants
import { HeadingElement, HeadingSizes, Sizes, TextVariants, Variants } from "@/constants";
import type { IArticleItem } from "@/constants";

// Components
import { Badge, Card, Heading, OverlayButton, Text } from "@/components/common";

interface IBlogCardProps {
  article: IArticleItem;
  readArticleLabel: string;
}

const BlogCard = ({ article, readArticleLabel }: IBlogCardProps) => {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-6">
      <div className="relative mb-5 aspect-3/2 w-full overflow-hidden rounded-16 bg-surface-elevated">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="neutral">{article.category}</Badge>
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {article.readTime}
          </Text>
        </div>

        <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading4} className="mt-1">
          {article.title}
        </Heading>

        <Text variant={TextVariants.BodySmall} className="text-text-secondary">
          {article.excerpt}
        </Text>

        <div className="mt-auto pt-4">
          <OverlayButton
            overlay={{ type: "article", articleId: article.id }}
            label={readArticleLabel}
            variants={Variants.Tertiary}
            sizes={Sizes.Small}
            customClassName="px-0 hover:bg-transparent hover:text-primary"
            rightIcon={<MdArrowForward aria-hidden="true" className="size-4" />}
          />
        </div>
      </div>
    </Card>
  );
};

export default memo(BlogCard);
