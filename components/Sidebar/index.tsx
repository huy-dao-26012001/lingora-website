"use client";

import { memo, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { MdMenu } from "react-icons/md";

// Components
import { Button, MobileNavigation } from "@/components";
import type { SiteMessages } from "@/i18n/messages";
import { Sizes, Variants } from "@/constants";

interface ISidebarProps {
  messages: SiteMessages;
}

const Sidebar = ({ messages }: ISidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  const handleClose = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      {/* Open Sidebar */}
      <Button
        type="button"
        aria-label={messages.mobileNavigation.open}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        variants={Variants.Surface}
        sizes={Sizes.Small}
        customClassName="!size-10 !rounded-full !p-0"
        iconOnly
        leftIcon={<MdMenu aria-hidden="true" className="size-5" />}
        onClick={() => {
          setHasOpened(true);
          setIsOpen(true);
        }}
      />

      {hasOpened &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            aria-hidden={!isOpen}
            className={`fixed inset-0 z-50 transition-[visibility] duration-200 ${
              isOpen ? "visible" : "invisible"
            }`}
          >
            {/* Backdrop */}
            <button
              type="button"
              tabIndex={isOpen ? 0 : -1}
              aria-label={messages.mobileNavigation.closeOverlay}
              onClick={handleClose}
              className={`absolute inset-0 size-full bg-black/40 transition-opacity duration-200 ${
                isOpen ? "opacity-100" : "opacity-0"
              }`}
            />

            {/* Sidebar Panel */}
            <aside
              role="dialog"
              aria-modal="true"
              aria-label={messages.navigation.mobileMenuLabel}
              className={`no-scrollbar absolute inset-y-0 left-0 w-full max-w-1/2 overflow-auto shadow-xl transition-transform duration-200 ease-out ${
                isOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <MobileNavigation onClose={handleClose} messages={messages} />
            </aside>
          </div>,
          document.body
        )}
    </div>
  );
};

export default memo(Sidebar);
