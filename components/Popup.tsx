"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "@/styles/components/Popup.css";

interface PopupProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;

  closeOnOverlay?: boolean;
  closeOnEscape?: boolean;

  width?: string;
  className?: string;
  contentClassName?: string;
}

export default function Popup({
  open,
  onClose,
  children,
  closeOnOverlay = true,
  closeOnEscape = true,
  width = "480px",
  className = "",
  contentClassName = "",
}: PopupProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement;
    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && closeOnEscape) {
        onClose();
      }

      if (event.key === "Tab") {
        const elements = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
        );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      dialogRef.current
        ?.querySelector<HTMLElement>("button, input, [tabindex='0']")
        ?.focus();
    });

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [open, closeOnEscape, onClose]);

  if (!open) return null;

  return (
    <div
      className="popup-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && closeOnOverlay) {
          onClose();
        }
      }}
    >
      <div className="popup-backdrop-glow" />

      <div
        ref={dialogRef}
        className={`popup-container ${className}`}
        style={{ maxWidth: width }}
        role="dialog"
        aria-modal="true"
      >
        <div className={`popup-content ${contentClassName}`}>{children}</div>
      </div>
    </div>
  );
}
