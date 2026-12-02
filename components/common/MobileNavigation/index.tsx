import { memo } from "react";
import { MdClose } from "react-icons/md";

// Components
import Button from "../Button";
import Navbar from "@/components/Navbar";

import { NAVIGATION_ITEMS, Sizes, Variants } from "@/constants";

interface IMobileNavigationProps {
  onClose: () => void;
}

const MobileNavigation = ({ onClose }: IMobileNavigationProps) => {
  const handleLogin = () => {
    // TODO: Update later
    onClose();
  };

  const handleBookTrial = () => {
    // TODO: Update later
    onClose();
  };

  return (
    <div className="flex min-h-full flex-col bg-surface px-4 py-4 text-foreground">
      <div className="flex shrink-0 justify-end">
        <Button
          iconOnly
          variants={Variants.Surface}
          sizes={Sizes.Small}
          aria-label="Close navigation"
          leftIcon={<MdClose aria-hidden="true" className="h-5 w-5" />}
          onClick={onClose}
        />
      </div>
      <Navbar
        ariaLabel="Mobile navigation"
        items={NAVIGATION_ITEMS}
        orientation="vertical"
        className="w-full flex-col items-stretch gap-1"
        itemClassName="w-full justify-start rounded-md px-2.5 py-2 text-sm font-medium"
      />
      <div className="mt-auto flex flex-col gap-4">
        <Button variants={Variants.Surface} label="Login" onClick={handleLogin} />
        <Button variants={Variants.Primary} onClick={handleBookTrial} label="Book a Free Trial" />
      </div>
    </div>
  );
};

export default memo(MobileNavigation);
