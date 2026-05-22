import React from "react";
import FadeIn from "./FadeIn";
import Magnet from "./Magnet";
import ContactButton from "./ContactButton";
import portraitImg from "../portrait.png";
import logoImg from "../logo.png";

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Navbar */}
      <FadeIn delay={0} y={-20} duration={0.8} as="nav" className="relative z-30">
        <div className="w-full px-6 md:px-10 pt-6 md:pt-8 flex items-center justify-between text-[#D7E2EA] font-medium uppercase tracking-wider text-xs sm:text-sm md:text-base lg:text-[1.2rem]">
          {/* Logo placement */}
          <div className="flex items-center">
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="focus:outline-none cursor-pointer"
            >
              <img 
                src={logoImg} 
                alt="Logo" 
                className="h-10 sm:h-12 md:h-14 lg:h-16 w-auto object-contain select-none transition-transform hover:scale-105 duration-300" 
              />
            </button>
          </div>

          {/* Nav menu links */}
          <div className="flex items-center gap-4 sm:gap-6 md:gap-10 lg:gap-12">
            <button
              onClick={() => scrollToSection("about")}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("services")}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              Price
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="hover:opacity-70 transition-opacity duration-200 cursor-pointer"
            >
              Contact
            </button>
          </div>
        </div>
      </FadeIn>

      {/* 2. Hero Heading (Middle-top) - Set behind the portrait (z-10) */}
      <div className="w-full flex-grow flex items-center justify-center overflow-hidden relative z-10 px-6 md:px-10">
        <div className="w-full text-center overflow-hidden">
          <FadeIn delay={0.15} y={40} duration={0.8}>
            <h1 className="hero-heading font-nos uppercase tracking-tight leading-none whitespace-nowrap w-full text-[10vw] sm:text-[11.5vw] md:text-[13vw] lg:text-[14.5vw] mt-6 sm:mt-4 md:-mt-5">
              Hi i&apos;m Mani
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* 3. Hero Portrait (Absolute centered, z-20) - Stands in front of heading */}
      <FadeIn
        delay={0.6}
        y={30}
        duration={0.9}
        className="absolute left-1/2 -translate-x-1/2 z-20 pointer-events-auto
          top-[53%] -translate-y-1/2 lg:top-auto lg:translate-y-0 lg:bottom-0
          w-[54vw] sm:w-[46vw] md:w-[40vw] lg:w-[42vw] xl:w-[38vw] max-w-[780px]"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full h-full"
        >
          <img
            src={portraitImg}
            alt="Mani - Creative Developer & UI UX Designer"
            className="w-full h-auto object-contain pointer-events-none filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
          />
        </Magnet>
      </FadeIn>

      {/* 4. Bottom bar */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end relative z-30">
        <FadeIn delay={0.35} y={20} duration={0.8}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-left max-w-[200px] sm:max-w-[260px] md:max-w-[340px] text-[clamp(0.75rem,1.4vw,1.5rem)]">
            Creative Developer &amp; UI UX Designer • Logo Architect &amp; Founder of Curva Lab
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} duration={0.8}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
}
