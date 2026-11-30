
import React from "react";
import { PhoneCall } from "lucide-react";

type TollFreeHelplineProps = {
  variant?: "footer" | "floating";
};

const PHONE_NUMBER = "040 4189 7778";
const PHONE_LINK = "tel:+914041897778";

const TollFreeHelpline: React.FC<TollFreeHelplineProps> = ({
  variant = "floating",
}) => {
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
    <a
      href={PHONE_LINK}
      aria-label={`Call OXYGLOBAL helpline ${PHONE_NUMBER}`}
      className="
        fixed right-3
        bottom-[calc(12px+env(safe-area-inset-bottom))]
        z-[100]
        inline-flex items-center
        gap-1.5 rounded-full
        border border-[#D6E4F5]
        bg-white/95 px-2.5 py-1.5
        text-[#173E78]
        shadow-[0_8px_24px_rgba(47,95,170,0.16)]
        backdrop-blur-md
        transition-all duration-300
        hover:-translate-y-0.5
        hover:border-[#2F5FAA]
        hover:bg-[#F1F6FD]
        hover:shadow-[0_10px_28px_rgba(47,95,170,0.22)]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-2
        focus-visible:outline-[#36A35C]
        sm:bottom-5 sm:right-5
        sm:gap-2 sm:px-3 sm:py-1.5
      "
    >
      {/* PHONE ICON */}
      <span
        className="
          relative flex h-7 w-7
          shrink-0 items-center justify-center
          rounded-full bg-[#2F5FAA]/10
          text-[#2F5FAA]
          sm:h-8 sm:w-8
        "
      >
        <PhoneCall
          size={14}
          strokeWidth={2.1}
          className="sm:h-[15px] sm:w-[15px]"
        />

        {/* ONLINE STATUS DOT */}
        <span
          className="
            absolute -right-0.5 -top-0.5
            h-2.5 w-2.5 rounded-full
            border border-white
            bg-[#36A35C]
          "
        />
      </span>

      {/* NUMBER */}
      <span
        className="
          whitespace-nowrap
          text-[11.5px] font-bold
          tracking-tight text-[#173E78]
          sm:text-[13px]
        "
      >
        Toll Free: {PHONE_NUMBER}
      </span>

      {/* 24/7 BADGE */}
      <span
        className="
          whitespace-nowrap rounded-full
          bg-[#E5F5EA]
          px-2 py-0.5
          text-[10px] font-semibold
          text-[#258344]
          sm:text-[10.5px]
        "
      >
        24/7
      </span>
    </a>
  );
};

export default TollFreeHelpline;
