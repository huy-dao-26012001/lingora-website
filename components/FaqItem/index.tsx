"use client";

import { memo } from "react";
import { MdExpandMore } from "react-icons/md";

// Constants
import { TextVariants, Variants } from "@/constants";
import type { IFaqItem } from "@/constants";

// Components
import { Button, Text } from "@/components/common";

interface IFaqItemProps {
  item: IFaqItem;
  isOpen: boolean;
  onToggle: () => void;
}

const FaqItem = ({ item, isOpen, onToggle }: IFaqItemProps) => {
  const panelId = `${item.id}-panel`;
  const triggerId = `${item.id}-trigger`;

  return (
    <div className="border-b border-divider">
      <Button
        id={triggerId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={onToggle}
        variants={Variants.Tertiary}
        customClassName="!h-auto !w-full !justify-between !rounded-none !px-0 !py-6 !text-left !font-normal !whitespace-normal hover:!bg-transparent hover:!text-primary"
      >
        <span className="text-heading-4 font-semibold text-foreground">{item.question}</span>
        <MdExpandMore
          aria-hidden="true"
          className={`size-6 shrink-0 text-text-muted transition-transform duration-150 ${
            isOpen ? "rotate-180 text-primary" : ""
          }`}
        />
      </Button>

      {isOpen && (
        <div id={panelId} role="region" aria-labelledby={triggerId} className="pb-6">
          <Text variant={TextVariants.BodyMedium} className="max-w-3xl text-text-secondary">
            {item.answer}
          </Text>
        </div>
      )}
    </div>
  );
};

export default memo(FaqItem);
