import { memo } from "react";
import Link from "next/link";

// Constants
import { HeadingElement, HeadingSizes, TextVariants } from "@/constants";

// Components
import { Container, Heading, Logo, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";

interface IFooterProps {
  content: LandingContent["footer"];
  opensInNewTab: string;
}

const Footer = ({ content, opensInNewTab }: IFooterProps) => {
  return (
    <footer className="mt-auto border-t border-divider bg-surface py-12 xl:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
          {/* Brand & contact */}
          <div className="flex flex-col gap-5">
            <Logo />
            <Text
              variant={TextVariants.BodySmall}
              className="whitespace-pre-line text-text-secondary"
            >
              {content.tagline}
            </Text>
            <div className="flex flex-col gap-1 text-caption text-text-muted">
              {content.contactDetails.map((detail) => (
                <span key={detail}>{detail}</span>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {content.columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-4">
              <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading4}>
                {column.title}
              </Heading>
              <ul className="flex flex-col gap-2.5">
                {column.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-text-secondary transition-colors duration-150 hover:text-primary focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-divider pt-8">
          <div className="flex flex-wrap items-center gap-6">
            {content.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label.replace(" ↗", "")} ${opensInNewTab}`}
                className="text-body-sm font-medium text-foreground transition-colors duration-150 hover:text-primary"
              >
                {social.label}
              </a>
            ))}
          </div>

          <Text variant={TextVariants.Caption} className="text-text-muted">
            {content.copyright}
          </Text>
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {content.disclaimer}
          </Text>
        </div>
      </Container>
    </footer>
  );
};

export default memo(Footer);
