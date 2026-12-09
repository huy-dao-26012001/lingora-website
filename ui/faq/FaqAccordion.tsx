"use client";

import { memo, useState } from "react";

// Constants
import type { IFaqItem } from "@/constants";

// Components
import { FaqItem } from "@/components";

interface IFaqAccordionProps {
  items: IFaqItem[];
}

const FaqAccordion = ({ items }: IFaqAccordionProps) => {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="mt-10 border-t border-divider">
      {items.map((item) => (
        <FaqItem
          key={item.id}
          item={item}
          isOpen={openId === item.id}
          onToggle={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
        />
      ))}
    </div>
  );
};

export default memo(FaqAccordion);
