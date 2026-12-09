"use client";

import { memo, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";

// Components
import { Button, Heading, Input, Modal, Select, Text } from "@/components/common";
import type { LandingContent } from "@/i18n/content";
import type { Locale } from "@/i18n/config";
import type { SiteMessages } from "@/i18n/messages";
import { useOverlay } from "./OverlayContext";

interface ILandingOverlaysProps {
  locale: Locale;
  content: Pick<LandingContent, "learningJourney" | "blog" | "footer" | "teachers">;
  messages: SiteMessages["overlays"];
}

const LandingOverlays = ({ locale, content, messages }: ILandingOverlaysProps) => {
  const { overlay, openOverlay, closeOverlay } = useOverlay();

  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingLanguage, setBookingLanguage] = useState(
    locale === "vi" ? "vietnamese" : "english"
  );
  const [bookingError, setBookingError] = useState("");

  const [contactEmail, setContactEmail] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginStatus, setLoginStatus] = useState("");

  const [communityEmail, setCommunityEmail] = useState("");
  const [communityJoined, setCommunityJoined] = useState(false);

  if (overlay.type === "none") return null;

  const handleBookingSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!bookingName.trim() || !bookingEmail.trim()) {
      setBookingError(`${messages.nameRequired}. ${messages.emailRequired}.`);
      return;
    }
    setBookingError("");
    const planLabel =
      overlay.type === "booking" && overlay.plan ? messages.planLabels[overlay.plan] : undefined;
    openOverlay({ type: "booking-success", plan: planLabel });
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!contactEmail.trim()) return;
    setContactSent(true);
  };

  const handleLoginSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!loginEmail.trim() || !loginPassword.trim()) return;
    setLoginStatus(messages.loginStatus);
  };

  const handleCommunitySubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!communityEmail.trim()) return;
    setCommunityJoined(true);
  };

  const selectedCourse =
    overlay.type === "course"
      ? (content.learningJourney.courses.find((course) => course.id === overlay.courseId) ??
        content.learningJourney.courses[0])
      : null;

  const selectedArticle =
    overlay.type === "article"
      ? (content.blog.articles.find((article) => article.id === overlay.articleId) ??
        content.blog.articles[0])
      : null;

  return (
    <Modal
      isOpen
      title={messages.dialogTitle}
      closeLabel={messages.closeDialog}
      onClose={closeOverlay}
    >
      {overlay.type === "booking" && (
        <form onSubmit={handleBookingSubmit} className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.bookingTitle}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.bookingDescription}
          </Text>
          <Text variant={TextVariants.Label} className="text-primary uppercase">
            {overlay.plan
              ? `${messages.trialPlan} · ${messages.planLabels[overlay.plan]}`
              : messages.noPlan}
          </Text>

          <Input
            id="booking-name"
            label={messages.name}
            placeholder={messages.namePlaceholder}
            value={bookingName}
            onChange={(e) => setBookingName(e.target.value)}
            error={bookingError && !bookingName.trim() ? messages.nameRequired : undefined}
          />
          <Input
            id="booking-email"
            type="email"
            label={messages.email}
            placeholder={messages.emailPlaceholder}
            value={bookingEmail}
            onChange={(e) => setBookingEmail(e.target.value)}
            error={bookingError && !bookingEmail.trim() ? messages.emailRequired : undefined}
          />
          <Select
            id="booking-language"
            label={messages.practiceLanguage}
            value={bookingLanguage}
            onChange={(e) => setBookingLanguage(e.target.value)}
            options={[
              { value: "english", label: messages.englishConversation },
              { value: "vietnamese", label: messages.vietnameseConversation },
              { value: "both", label: messages.bothLanguages },
            ]}
          />

          <Text variant={TextVariants.BodySmall} className="text-text-secondary">
            {messages.bookingHelper}
          </Text>

          <Button type="submit" label={messages.requestTrial} customClassName="w-full" />

          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.sampleBookingNotice}
          </Text>
        </form>
      )}

      {overlay.type === "booking-success" && (
        <div className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.bookingSuccessTitle}
          </Heading>
          <Text variant={TextVariants.BodyLarge} className="font-semibold text-success">
            ✓ {messages.trialPreview}
            {overlay.plan ? ` (${overlay.plan})` : ""}
          </Text>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.bookingSuccessDescription}
          </Text>
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.nothingSent}
          </Text>
          <Button
            label={messages.backToExploring}
            variants={Variants.Primary}
            customClassName="mt-2 w-full"
            onClick={closeOverlay}
          />
        </div>
      )}

      {overlay.type === "contact" && (
        <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.contactTitle}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.contactDescription}
          </Text>
          <div className="rounded-12 bg-surface-elevated p-4 text-body-sm text-text-secondary">
            {content.footer.contactDetails.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <Input
            id="contact-email"
            type="email"
            label={messages.emailOrMessage}
            placeholder={messages.emailPlaceholder}
            value={contactEmail}
            onChange={(e) => {
              setContactEmail(e.target.value);
              setContactSent(false);
            }}
          />
          <Button type="submit" label={messages.sendMessage} customClassName="w-full" />
          {contactSent && (
            <Text variant={TextVariants.BodySmall} className="text-success">
              {messages.messageReceived}
            </Text>
          )}
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.sampleContactNotice}
          </Text>
        </form>
      )}

      {overlay.type === "course" && selectedCourse && (
        <div className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {selectedCourse.modalTitle}
          </Heading>
          <Text variant={TextVariants.BodyLarge} className="font-semibold text-primary">
            {selectedCourse.modalSubtitle}
          </Text>
          <div className="relative aspect-16/9 w-full overflow-hidden rounded-16 bg-surface-elevated">
            <Image
              src={selectedCourse.image}
              alt={selectedCourse.imageAlt}
              fill
              sizes="430px"
              className="object-cover"
            />
          </div>
          <ul className="flex flex-col gap-2 text-body-sm text-text-secondary">
            {selectedCourse.modalDetails.map((detail) => (
              <li key={detail}>• {detail}</li>
            ))}
          </ul>
          <Button
            label={messages.bookTrial}
            customClassName="mt-2 w-full"
            onClick={() => openOverlay({ type: "booking" })}
          />
        </div>
      )}

      {overlay.type === "article" && selectedArticle && (
        <div className="flex flex-col gap-4">
          <Text variant={TextVariants.Label} className="tracking-wider text-text-muted uppercase">
            {messages.journalTitle}
          </Text>
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {selectedArticle.title}
          </Heading>
          <Text variant={TextVariants.Label} className="text-primary uppercase">
            {selectedArticle.category} · {messages.sampleEditorial}
          </Text>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {selectedArticle.excerpt}
          </Text>
          <ul className="flex flex-col gap-2 rounded-12 bg-surface-elevated p-4 text-body-sm text-foreground">
            {selectedArticle.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.articlePreview} · {selectedArticle.readTime}
          </Text>
        </div>
      )}

      {overlay.type === "teachers" && (
        <div className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.meetTeachersTitle}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.teachersDescription}
          </Text>
          <div className="flex flex-col gap-3">
            {content.teachers.teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-start gap-3 rounded-12 border border-divider p-3"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-8 bg-surface-elevated">
                  <Image
                    src={teacher.image}
                    alt={teacher.imageAlt}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-body-sm font-semibold text-foreground">{teacher.name}</span>
                  <span className="text-caption font-medium text-primary">{teacher.role}</span>
                  <span className="text-caption text-text-secondary">{teacher.bio}</span>
                </div>
              </div>
            ))}
          </div>
          <Button
            label={messages.bookTrial}
            customClassName="mt-2 w-full"
            onClick={() => openOverlay({ type: "booking" })}
          />
        </div>
      )}

      {overlay.type === "journal" && (
        <div className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.journalTitle}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.journalDescription}
          </Text>
          <div className="flex flex-col gap-3">
            {content.blog.articles.map((article) => (
              <Button
                key={article.id}
                type="button"
                variants={Variants.Secondary}
                onClick={() => openOverlay({ type: "article", articleId: article.id })}
                customClassName="!h-auto w-full !flex-col !items-start !gap-1 !px-4 !py-4 !text-left !whitespace-normal"
              >
                <span className="text-label text-primary uppercase">{article.category}</span>
                <span className="text-body-md font-semibold text-foreground">{article.title}</span>
                <span className="text-caption text-text-secondary">{article.excerpt}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {overlay.type === "login" && (
        <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.welcomeBack}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.loginDescription}
          </Text>
          <Input
            id="login-email"
            type="email"
            label={messages.email}
            placeholder={messages.emailPlaceholder}
            value={loginEmail}
            onChange={(e) => setLoginEmail(e.target.value)}
          />
          <Input
            id="login-password"
            type="password"
            label={messages.password}
            placeholder={messages.passwordPlaceholder}
            value={loginPassword}
            onChange={(e) => setLoginPassword(e.target.value)}
          />
          <Button type="submit" label={messages.login} customClassName="w-full" />
          {loginStatus && (
            <Text variant={TextVariants.BodySmall} className="text-primary">
              {loginStatus}
            </Text>
          )}
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.signInNotice}
          </Text>
        </form>
      )}

      {overlay.type === "community" && (
        <form onSubmit={handleCommunitySubmit} className="flex flex-col gap-4">
          <Heading as={HeadingElement.Heading2} size={HeadingSizes.Heading3}>
            {messages.findYourPeople}
          </Heading>
          <Text variant={TextVariants.BodyMedium} className="text-text-secondary">
            {messages.communityDescription}
          </Text>
          <Input
            id="community-email"
            type="email"
            label={messages.email}
            placeholder={messages.emailPlaceholder}
            value={communityEmail}
            onChange={(e) => {
              setCommunityEmail(e.target.value);
              setCommunityJoined(false);
            }}
          />
          <Button type="submit" label={messages.joinCommunity} customClassName="w-full" />
          {communityJoined && (
            <Text variant={TextVariants.BodySmall} className="text-success">
              {messages.communityJoined}
            </Text>
          )}
          <Text variant={TextVariants.Caption} className="text-text-muted">
            {messages.communityNotice}
          </Text>
        </form>
      )}
    </Modal>
  );
};

export default memo(LandingOverlays);
