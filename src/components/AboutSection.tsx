import React from "react";
import FadeIn from "./FadeIn";
import AnimatedText from "./AnimatedText";
import ContactButton from "./ContactButton";

export default function AboutSection() {
  const animatedPara = "As a creative developer, ui ux designer, and logo designer, i build premium branding ecosystems and tactile digital products, serving as the founder of curva lab. I craft high-fidelity presentations, futuristic geometry, and recognizable digital interfaces that establish instant global brand equity. Let's engineer a luxury digital masterpiece together.";

  return (
    <section
      id="about"
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0C0C0C] overflow-hidden px-5 sm:px-8 md:px-10 py-20 z-0 select-none"
    >
      {/* Absolute Decorative 3D Assets with specific custom FadeIn bounds */}
      
      {/* Top-Left: Moon Icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="Decorative Moon Asset"
          referrerPolicy="no-referrer"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto opacity-80 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-pulse"
          style={{ animationDuration: "6s" }}
        />
      </FadeIn>

      {/* Bottom-Left: 3D Object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="Decorative 3D Object Asset"
          referrerPolicy="no-referrer"
          className="w-[100px] sm:w-[140px] md:w-[180px] h-auto opacity-85 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] leading-none animate-bounce"
          style={{ animationDuration: "8s" }}
        />
      </FadeIn>

      {/* Top-Right: Lego Icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="Decorative Lego Asset"
          referrerPolicy="no-referrer"
          className="w-[120px] sm:w-[160px] md:w-[210px] h-auto opacity-80 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-pulse"
          style={{ animationDuration: "5s" }}
        />
      </FadeIn>

      {/* Bottom-Right: 3D Group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="Decorative 3D Group Asset"
          referrerPolicy="no-referrer"
          className="w-[130px] sm:w-[170px] md:w-[220px] h-auto opacity-85 filter drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)] animate-bounce"
          style={{ animationDuration: "10s" }}
        />
      </FadeIn>

      {/* Center content columns */}
      <div className="w-full max-w-[800px] flex flex-col items-center text-center z-20">
        
        {/* Heading */}
        <FadeIn delay={0} y={40} duration={0.8}>
          <h2 className="hero-heading font-nos uppercase leading-none tracking-tight text-[clamp(2.5rem,10vw,140px)]">
            About me
          </h2>
        </FadeIn>

        {/* Animated text paragraph with exact specified offsets and text */}
        <div className="mt-10 sm:mt-14 md:mt-16 w-full px-2">
          <AnimatedText
            text={animatedPara}
            className="text-[#D7E2EA] font-medium leading-relaxed max-w-[560px] mx-auto text-[clamp(1rem,2vw,1.35rem)]"
          />
        </div>

        {/* Contact button below the paragraph */}
        <div className="mt-16 sm:mt-20 md:mt-24">
          <FadeIn delay={0.4} y={30} duration={0.8}>
            <ContactButton />
          </FadeIn>
        </div>

      </div>
    </section>
  );
}
