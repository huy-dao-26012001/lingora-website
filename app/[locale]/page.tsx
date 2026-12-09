import { notFound } from "next/navigation";

import { getLandingContent } from "@/i18n/content";
import { isLocale } from "@/i18n/config";
import { getMessages } from "@/i18n/messages";
import {
  AboutUs,
  BlogResources,
  Community,
  Faq,
  Features,
  FinalCta,
  Footer,
  Hero,
  HowItWorks,
  LearningExperience,
  LearningJourney,
  MeetOurTeachers,
  Pricing,
  SocialProof,
  Testimonials,
} from "@/ui";

interface IHomeProps {
  params: Promise<{ locale: string }>;
}

export default async function Home({ params }: IHomeProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getLandingContent(locale);
  const messages = getMessages(locale);

  return (
    <div className="flex flex-1 flex-col bg-background text-foreground">
      <main className="flex flex-1 flex-col">
        <Hero content={content.hero} avatarLabel={messages.heroAvatarLabel} />
        <SocialProof content={content.socialProof} ariaLabel={messages.socialProofLabel} />
        <LearningJourney content={content.learningJourney} />
        <Features content={content.features} />
        <HowItWorks content={content.howItWorks} />
        <AboutUs content={content.aboutUs} />
        <MeetOurTeachers content={content.teachers} />
        <LearningExperience content={content.learningExperience} />
        <Testimonials
          content={content.testimonials}
          avatarLabel={messages.testimonialAvatarLabel}
        />
        <BlogResources content={content.blog} readArticleLabel={messages.readArticle} />
        <Community content={content.community} />
        <Pricing content={content.pricing} />
        <Faq content={content.faq} />
        <FinalCta content={content.finalCta} />
      </main>
      <Footer content={content.footer} opensInNewTab={messages.opensInNewTab} />
    </div>
  );
}
