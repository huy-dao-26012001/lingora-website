import { memo } from "react";
import Link from "next/link";
import type { LinkProps } from "next/link";
import { MdClose } from "react-icons/md";

// Components
import Navbar from "@/components/Navbar";

// Constants
import { NAVIGATION_ITEMS } from "@/constants";

interface IMobileNavigationProps {
  onClose: () => void;
  loginHref: LinkProps["href"];
  trialHref: LinkProps["href"];
}

const MobileNavigation = ({ onClose, loginHref, trialHref }: IMobileNavigationProps) => {
  return (
    <div className="flex min-h-full flex-col bg-surface px-4 py-4 text-foreground">
      {/* Close button */}
      <div className="mb-3">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation"
          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
        >
          <MdClose aria-hidden="true" className="size-3.5" />
          <span>Close</span>
        </button>
      </div>

      {/* Navigation */}
      <Navbar
        ariaLabel="Mobile navigation"
        items={NAVIGATION_ITEMS}
        orientation="vertical"
        className="w-full flex-col items-stretch gap-1"
        itemClassName="w-full justify-start rounded-md px-2.5 py-2 text-sm font-medium"
      />

      {/* Login */}
      <Link
        href={loginHref}
        onClick={onClose}
        className="inline-flex min-h-9 items-center rounded-md px-2.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
      >
        Login
      </Link>

      {/* CTA */}
      <div className="mt-auto pt-4">
        <Link
          href={trialHref}
          onClick={onClose}
          className="flex min-h-10 w-full items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          Book a Free Trial
        </Link>
      </div>
    </div>
  );
};

export default memo(MobileNavigation);
