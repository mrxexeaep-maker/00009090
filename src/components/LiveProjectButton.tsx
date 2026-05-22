import React from "react";

interface LiveProjectButtonProps {
  onClick?: () => void;
  url?: string;
  className?: string;
  id?: string;
}

export default function LiveProjectButton({ onClick, url, className = "", id }: LiveProjectButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      onClick();
    } else if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button
      id={id}
      onClick={handleClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest cursor-pointer select-none
        px-8 py-3 sm:px-10 sm:py-3.5
        text-xs sm:text-sm md:text-base
        hover:bg-[#D7E2EA]/10 transition-all duration-300 active:scale-95 ${className}`}
    >
      Live Project
    </button>
  );
}
