import { memo } from "react";

// Constants
import { HeadingElement, HeadingSizes, TextVariants, Variants } from "@/constants";
import type { IPricingPlan } from "@/constants";

// Components
import { Card, Heading, OverlayButton, Text } from "@/components/common";

interface IPricingCardProps {
  plan: IPricingPlan;
}

const PricingCard = ({ plan }: IPricingCardProps) => {
  return (
    <Card highlighted={plan.highlighted} className="flex h-full flex-col p-8">
      <Text
        variant={TextVariants.Label}
        className={`tracking-wider uppercase ${
          plan.highlighted ? "text-primary" : "text-text-muted"
        }`}
      >
        {plan.badge}
      </Text>

      <Heading as={HeadingElement.Heading3} size={HeadingSizes.Heading3} className="mt-4">
        {plan.name}
      </Heading>

      <Text variant={TextVariants.BodyMedium} className="mt-2 text-text-secondary">
        {plan.subtitle}
      </Text>

      <div className="mt-6 flex flex-col gap-1">
        <span className="font-heading text-heading-2 text-foreground">{plan.price}</span>
        <Text variant={TextVariants.BodySmall} className="text-text-muted">
          {plan.unit}
        </Text>
      </div>

      <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-divider pt-6 text-body-sm text-text-secondary">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <div className="mt-8">
        <OverlayButton
          overlay={{ type: "booking", plan: plan.id }}
          label={plan.ctaLabel}
          variants={plan.highlighted ? Variants.Primary : Variants.Secondary}
          customClassName="w-full"
        />
      </div>
    </Card>
  );
};

export default memo(PricingCard);
