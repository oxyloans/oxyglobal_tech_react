
import React, { useEffect, useRef, useState } from "react";
import { PhoneCall, X } from "lucide-react";
import tollFreeIcon from "../assets/img/toll-free-icon.webp";

type TollFreeHelplineProps = {
  variant?: "footer" | "floating";
};

const PHONE_NUMBER = "040 4189 7778";
const PHONE_LINK = "tel:+914041897778";

const TollFreeHelpline: React.FC<TollFreeHelplineProps> = ({
  variant = "floating",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);
  // FOOTER VERSION
  if (variant === "footer") {
    return (
      <a
        href={PHONE_LINK}
        aria-label={`Call helpline ${PHONE_NUMBER}`}
        className="
          inline-flex max-w-full
          flex-wrap items-center
          justify-center gap-2
          rounded-full
          border border-[#C9DDF5]
          bg-gradient-to-r
          from-[#EAF2FF] via-white to-[#E6F6EC]
          px-3 py-2.5
          shadow-sm
          transition-all duration-300
          hover:-translate-y-0.5
          hover:shadow-md
          sm:gap-3 sm:px-5 sm:py-3
        "
      >
        <PhoneCall
          size={18}
          className="shrink-0 text-[#2F5FAA]"
        />

        <span
          className="
            text-[12px] font-bold
            text-[#173E78]
            sm:text-base
          "
        >
          Toll Free: {PHONE_NUMBER}
        </span>

        <span
          className="
            rounded-full
            bg-[#F97316]/15
            px-2 py-1
            text-[10px] font-bold
            text-[#D85B0B]
            sm:px-3 sm:text-xs
          "
        >
          24/7 · 365 Days
        </span>
      </a>
    );
  }

  // FLOATING VERSION
  return (
    <div
      ref={containerRef}
      className="
        fixed right-4
        bottom-[calc(14px+env(safe-area-inset-bottom))]
        z-[100]
        flex flex-col items-end
        sm:bottom-6 sm:right-6
      "
    >
      {/* EXPANDED HELPLINE POPUP CARD */}
      {isOpen && (
        <a
          href={PHONE_LINK}
          aria-label={`Call OXYGLOBAL helpline ${PHONE_NUMBER}`}
          className="
            mb-3 flex items-center gap-3.5
            rounded-2xl border border-[#7295CE]/45
            bg-[#173E78]/95 px-4 py-2.5
            text-white
            shadow-[0_14px_34px_rgba(23,62,120,0.32)]
            backdrop-blur-md
            transition-all duration-200
            hover:-translate-y-0.5 hover:bg-[#173E78]
            focus-visible:outline
            focus-visible:outline-2
            focus-visible:outline-offset-2
            focus-visible:outline-[#36A35C]
          "
        >
          <span className="flex flex-col">
            <span className="flex items-center gap-1.5 whitespace-nowrap text-[10px] font-semibold uppercase tracking-wider text-[#C9DDF5]">
              <span>Toll Free Helpline</span>
              <span className="text-[#36A35C]">•</span>
              <span className="text-[#9FE3B0]">24/7</span>
            </span>

            <span className="whitespace-nowrap text-sm font-bold tracking-wide text-white sm:text-base">
              {PHONE_NUMBER}
            </span>
          </span>

          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#36A35C] text-white">
              <PhoneCall size={15} strokeWidth={2.2} />
            </span>
          </span>
        </a>
      )}

      {/* CIRCULAR FLOATING TOGGLE BUTTON */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={
          isOpen
            ? "Close helpline popup"
            : `Open toll free helpline ${PHONE_NUMBER}`
        }
        className={`
          relative flex h-12 w-12 cursor-pointer
          items-center justify-center rounded-full
          text-white
          shadow-[0_10px_28px_rgba(23,62,120,0.32)]
          transition-all duration-300
          hover:scale-105 active:scale-95
          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-[#36A35C]
          sm:h-[52px] sm:w-[52px]
          ${
            isOpen
              ? "border border-[#7295CE]/45 bg-[#173E78] hover:bg-[#123261]"
              : "border border-[#7295CE]/60 bg-gradient-to-br from-[#173D7B] to-[#2F5FAA]"
          }
        `}
      >
        {isOpen ? (
          <X size={21} strokeWidth={2.3} />
        ) : (
          <>
            <img
              src={tollFreeIcon}
              alt="Toll Free"
              loading="lazy"
              decoding="async"
              className="h-7 w-7 object-contain brightness-0 invert sm:h-8 sm:w-8"
            />

            {/* ONLINE STATUS INDICATOR */}
            <span className="absolute right-0.5 top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36A35C] opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#173D7B] bg-[#36A35C]" />
            </span>
          </>
        )}
      </button>
    </div>
  );
};

export default TollFreeHelpline;
