import React, { useEffect, useRef, useState } from "react";

const IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif"
];

// Row 1: First 11, tripled
const row1Images = IMAGES.slice(0, 11);
const row1Tripled = [...row1Images, ...row1Images, ...row1Images];

// Row 2: Remaining 10, tripled
const row2Images = IMAGES.slice(11);
const row2Tripled = [...row2Images, ...row2Images, ...row2Images];

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    let active = true;

    const calcOffset = () => {
      if (!sectionRef.current || !active) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;
      
      // Target calculation: (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setScrollOffset(offset);
    };

    // Initialize position
    calcOffset();

    const onScroll = () => {
      window.requestAnimationFrame(calcOffset);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", calcOffset, { passive: true });

    return () => {
      active = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", calcOffset);
    };
  }, []);

  // Compute translateX coordinates (row 1 RIGHT, row 2 LEFT)
  const row1Transform = `translate3d(${scrollOffset - 300}px, 0px, 0px)`;
  const row2Transform = `translate3d(${-(scrollOffset - 300)}px, 0px, 0px)`;

  return (
    <div
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1 - Moves RIGHT on scroll */}
        <div className="w-full overflow-hidden">
          <div
            style={{
              transform: row1Transform,
              willChange: "transform",
            }}
            className="flex gap-3 whitespace-nowrap"
          >
            {row1Tripled.map((url, i) => (
              <div
                key={`row1-${i}`}
                className="flex-shrink-0 w-[420px] h-[270px] select-none rounded-2xl overflow-hidden bg-[#121212]"
              >
                <img
                  src={url}
                  alt={`Design portfolio preview row-1-image-${i % 11}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - Moves LEFT on scroll */}
        <div className="w-full overflow-hidden">
          <div
            style={{
              transform: row2Transform,
              willChange: "transform",
            }}
            className="flex gap-3 whitespace-nowrap"
          >
            {row2Tripled.map((url, i) => (
              <div
                key={`row2-${i}`}
                className="flex-shrink-0 w-[420px] h-[270px] select-none rounded-2xl overflow-hidden bg-[#121212]"
              >
                <img
                  src={url}
                  alt={`Design portfolio preview row-2-image-${i % 10}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none pointer-events-none hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
