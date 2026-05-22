import React from "react";

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  id?: string;
}

export default function ContactButton({ onClick, className = "", id }: ContactButtonProps) {
  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default: smooth scroll to contact footer
      const footerElement = document.getElementById("contact");
      if (footerElement) {
        footerElement.scrollIntoView({ behavior: "smooth" });
      } else {
        // Fallback: smooth scroll to the very bottom of the page
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
      }
    }
  };

  return (
    <button
      id={id}
      onClick={handleClick}
      className={`contact-gradient-btn rounded-full font-medium uppercase tracking-widest text-white cursor-pointer select-none
        px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4
        text-xs sm:text-sm md:text-base ${className}`}
    >
      Contact Me
    </button>
  );
}
