"use client";

import { memo } from "react";
import type { ReactNode } from "react";

// Constants
import type { Sizes, Variants } from "@/constants";

// Overlays
import { useOverlay, type OverlayState } from "@/ui/overlays/OverlayContext";

// Components
import Button from "../Button";

interface IOverlayButtonProps {
  overlay: OverlayState;
  label: string;
  variants?: Variants;
  sizes?: Sizes;
  rightIcon?: ReactNode;
  customClassName?: string;
}

const OverlayButton = ({
  overlay,
  label,
  variants,
  sizes,
  rightIcon,
  customClassName = "",
}: IOverlayButtonProps) => {
  const { openOverlay } = useOverlay();

  return (
    <Button
      label={label}
      variants={variants}
      sizes={sizes}
      rightIcon={rightIcon}
      customClassName={customClassName}
      onClick={() => openOverlay(overlay)}
    />
  );
};

export default memo(OverlayButton);
