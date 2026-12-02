"use client";

import { memo, useEffect, useState } from "react";
import type { LinkProps } from "next/link";
import { MdMenu } from "react-icons/md";

// Components
import { MobileNavigation } from "@/components";

interface ISidebarProps {
  loginHref: LinkProps["href"];
  trialHref: LinkProps["href"];
}

const Sidebar = ({ loginHref, trialHref }: ISidebarProps) => {
  const [isOpen, setIsOpen] = useState(false);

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
    <div className="md:hidden">
      {/* Open sidebar */}
      <button
        type="button"
        aria-label="Open navigation"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
      >
        <MdMenu aria-hidden="true" className="size-5" />
      </button>

      {/* Sidebar overlay */}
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
          aria-label="Close navigation overlay"
          onClick={handleClose}
          className={`absolute inset-0 size-full bg-black/40 transition-opacity duration-200 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Sidebar panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className={`absolute inset-y-0 left-0 w-full max-w-sm overflow-y-auto shadow-xl transition-transform duration-200 ease-out ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <MobileNavigation onClose={handleClose} loginHref={loginHref} trialHref={trialHref} />
        </aside>
      </div>
    </div>
  );
};

export default memo(Sidebar);
