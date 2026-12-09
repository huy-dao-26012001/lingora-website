"use client";

import { memo, useEffect } from "react";
import type { ReactNode } from "react";
import { MdClose } from "react-icons/md";

// Constants
import { Sizes, Variants } from "@/constants";

// Components
import Button from "../Button";

interface IModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: ReactNode;
}

const Modal = ({ isOpen, onClose, title, closeLabel, children }: IModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
    >
      <button
        type="button"
        aria-label={closeLabel}
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
      />
      <div className="no-scrollbar relative z-10 max-h-[90vh] w-full max-w-120 overflow-y-auto rounded-24 border border-divider bg-surface p-6 text-foreground shadow-xl">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="text-label font-semibold tracking-wider text-text-muted uppercase">
            LINGORA
          </span>
          <Button
            iconOnly
            variants={Variants.Secondary}
            sizes={Sizes.Small}
            aria-label={closeLabel}
            leftIcon={<MdClose aria-hidden="true" className="size-4" />}
            onClick={onClose}
          />
        </div>
        {children}
      </div>
    </div>
  );
};

export default memo(Modal);
