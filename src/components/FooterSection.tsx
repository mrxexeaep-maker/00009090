import React, { useState } from "react";
import { Mail, ArrowUpRight, Instagram, Copy, Check, Sparkles } from "lucide-react";
import FadeIn from "./FadeIn";
import logoImg from "../logo.png";

export default function FooterSection() {
  const [copied, setCopied] = useState(false);
  const email = "mrx.exeaep@gmail.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative bg-[#0C0C0C] pt-24 pb-12 px-5 sm:px-8 md:px-10 border-t border-[#D7E2EA]/10 select-none overflow-hidden z-20"
    >
      <div className="w-full max-w-6xl mx-auto flex flex-col justify-between">
        
        {/* Top Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 items-start pb-20 border-b border-[#D7E2EA]/10">
          
          {/* Left Column: CTA */}
          <div className="flex flex-col">
            <FadeIn delay={0} y={30} duration={0.8}>
              <span className="text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-medium flex items-center gap-2">
                <Sparkles size={14} className="text-[#B600A8] animate-pulse" />
                Available for Freeland &amp; Contracts
              </span>
            </FadeIn>
            <FadeIn delay={0.1} y={30} duration={0.8}>
              <h2 className="hero-heading font-nos uppercase text-[5vw] sm:text-[4.5vw] md:text-[3.5vw] lg:text-[4rem] leading-none mt-4 tracking-tight">
                LET&apos;S CREATE<br />SOMETHING BOLD
              </h2>
            </FadeIn>
            <FadeIn delay={0.2} y={30} duration={0.8}>
              <p className="mt-6 text-[#D7E2EA]/75 font-light leading-relaxed max-w-sm text-sm sm:text-base">
                Feel free to reach out to launch custom AI branding architectures, cinematic 3D streetwear collaborations, premium identity systems, or interactive product design consultancies.
              </p>
            </FadeIn>
          </div>

          {/* Right Column: Email copying & quick links */}
          <div className="flex flex-col space-y-10 sm:space-y-12">
            
            {/* Kopier email box */}
            <FadeIn delay={0.3} y={30} duration={0.8}>
              <div className="flex flex-col space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40">
                  Direct Email
                </span>
                <div className="group relative flex items-center justify-between bg-[#141414] border border-[#D7E2EA]/10 rounded-2xl p-4 sm:p-5 hover:border-[#D7E2EA]/30 transition-colors duration-300">
                  <a
                    href={`mailto:${email}`}
                    className="flex items-center space-x-3 text-[#D7E2EA]/70 hover:text-white transition-colors duration-200 cursor-pointer"
                    title="Send Email"
                  >
                    <Mail size={18} className="text-[#D7E2EA]/60 hover:text-white transition-colors" />
                    <span className="font-mono text-sm sm:text-lg font-medium">
                      {email}
                    </span>
                    <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-70 transition-opacity duration-300" />
                  </a>
                  <button
                    onClick={copyToClipboard}
                    className="flex-shrink-0 cursor-pointer bg-[#222] hover:bg-[#333] active:scale-95 text-[#D7E2EA] p-2.5 rounded-xl transition-all duration-200"
                    title="Copy to Clipboard"
                  >
                    {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </FadeIn>

            {/* Social Grid */}
            <FadeIn delay={0.4} y={30} duration={0.8}>
              <div className="flex flex-col space-y-4">
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/40">
                  Social Channels
                </span>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://www.instagram.com/mni.abyss/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 bg-[#141414] border border-[#D7E2EA]/10 px-4 py-2.5 rounded-full hover:bg-gradient-to-tr hover:from-[#F9CE49] hover:to-[#C13584] hover:text-white hover:border-transparent transition-all duration-300 text-sm font-medium"
                  >
                    <Instagram size={16} />
                    <span>Instagram</span>
                    <ArrowUpRight size={14} className="opacity-50" />
                  </a>
                </div>
              </div>
            </FadeIn>

          </div>
        </div>

        {/* Bottom copyright & Up Control */}
        <div className="flex flex-col sm:flex-row justify-between items-center pt-8 text-xs sm:text-sm text-[#D7E2EA]/40 font-light gap-4">
          <div className="flex items-center gap-3">
            <img 
              src={logoImg} 
              alt="Mani Logo" 
              className="h-6 w-auto object-contain opacity-40 hover:opacity-100 transition-opacity duration-300"
            />
            <p>© {new Date().getFullYear()} MANI • CURVA LAB. ALL RIGHTS RESERVED.</p>
          </div>
          <button
            onClick={scrollToTop}
            className="group flex items-center space-x-2 cursor-pointer text-[#D7E2EA]/40 hover:text-[#D7E2EA] transition-colors font-medium uppercase tracking-wider text-xs"
          >
            <span>Back to top</span>
            <span className="inline-block transform group-hover:-translate-y-1 transition-transform duration-300">
              ↑
            </span>
          </button>
        </div>

      </div>
    </footer>
  );
}
