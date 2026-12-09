"use client";

import { memo } from "react";
import { MdClose } from "react-icons/md";

// Components
import Button from "../Button";
import Navbar from "@/components/Navbar";

// Constants
import { Sizes, Variants } from "@/constants";
import type { SiteMessages } from "@/i18n/messages";

// Overlays
import { useOverlay } from "@/ui/overlays/OverlayContext";

interface IMobileNavigationProps {
  onClose: () => void;
  messages: SiteMessages;
}

const MobileNavigation = ({ onClose, messages }: IMobileNavigationProps) => {
  const { openOverlay } = useOverlay();

  const handleLogin = () => {
    onClose();
    openOverlay({ type: "login" });
  };

  const handleBookTrial = () => {
    onClose();
    openOverlay({ type: "booking" });
  };

  return (
    <div className="flex min-h-full flex-col bg-surface px-4 py-4 text-foreground">
      <div className="flex shrink-0 justify-end">
        <Button
          iconOnly
          variants={Variants.Surface}
          sizes={Sizes.Small}
          aria-label={messages.mobileNavigation.close}
          leftIcon={<MdClose aria-hidden="true" className="h-5 w-5" />}
          onClick={onClose}
        />
      </div>
      <Navbar
        ariaLabel={messages.navigation.mobileLabel}
        items={messages.navigation.items}
        orientation="vertical"
        className="w-full flex-col items-stretch gap-1"
        itemClassName="w-full justify-start rounded-md px-2.5 py-2 text-sm font-medium"
      />
      <div className="mt-auto flex flex-col gap-4">
        <Button variants={Variants.Surface} label={messages.actions.login} onClick={handleLogin} />
        <Button
          variants={Variants.Primary}
          onClick={handleBookTrial}
          label={messages.actions.bookTrial}
        />
      </div>
    </div>
  );
};

export default memo(MobileNavigation);
