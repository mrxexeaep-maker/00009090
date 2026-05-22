import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import FadeIn from "./FadeIn";
import LiveProjectButton from "./LiveProjectButton";
import KineticImages from "./KineticImages";
import MotionGifsShowcase from "./MotionGifsShowcase";

import logoProject1 from "../logo_project_1.png";
import logoProject2 from "../logo_project_2.png";
import logoProject3 from "../logo_project_3.png";

interface ProjectItem {
  id: string;
  name: string;
  category: string;
  col1_src1: string;
  col1_src2: string;
  col2_src: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "01",
    name: "Logo Designing",
    category: "Identity / Logo Design",
    col1_src1: logoProject1,
    col1_src2: logoProject2,
    col2_src: logoProject3
  },
  {
    id: "02",
    name: "Kinetic WebGL Engine",
    category: "Interactive / Three.js",
    col1_src1: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85",
    col1_src2: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85",
    col2_src: "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85"
  },
  {
    id: "03",
    name: "Interactive Motion Sites",
    category: "Interactive / Motion GIF",
    col1_src1: "",
    col1_src2: "",
    col2_src: ""
  }
];

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pb-32 pt-20 px-5 sm:px-8 md:px-10 -mt-10 sm:-mt-12 md:-mt-14 z-20 select-none overflow-hidden"
    >
      <div className="w-full max-w-6xl mx-auto">
        {/* Section Heading - Singular 'Project' */}
        <div className="text-center mb-16 sm:mb-20 md:mb-24">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2 className="hero-heading font-nos uppercase text-center text-[clamp(2.5rem,10vw,140px)] leading-none">
              Project
            </h2>
          </FadeIn>
        </div>

        {/* Sticky Stacking Cards Container */}
        <div className="flex flex-col gap-10 sm:gap-16 w-full">
          {PROJECTS.map((project, index) => (
            <Card
              key={project.id}
              project={project}
              index={index}
              total={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CardCompProps {
  key?: React.Key;
  project: ProjectItem;
  index: number;
  total: number;
}

function Card({ project, index, total }: CardCompProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // We track scroll progress relative to this specific card's scrolling heights
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Scale down target: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (total - 1 - index) * 0.03;
  
  // Transform scale based on scroll position of sticky block
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  
  // Dim the element as it goes behind to highlight 3D depth layers
  const dimOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const overlayBgOpacity = useTransform(scrollYProgress, [0, 1], [0, 0.35]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[85vh] sm:h-[90vh] flex items-start justify-center"
      style={{
        zIndex: index + 10,
      }}
    >
      <motion.div
        style={{
          scale,
          opacity: dimOpacity,
          top: `calc(96px + ${index * 28}px)`, // Offset card by index * 28px
          willChange: "transform",
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-9 flex flex-col justify-between h-[75vh] sm:h-[78vh] overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]"
      >
        {/* Subtle Stacking visual overlay darkening */}
        <motion.div
          style={{ opacity: overlayBgOpacity }}
          className="absolute inset-0 bg-[#0C0C0C] pointer-events-none z-10 rounded-[38px] sm:rounded-[48px] md:rounded-[58px]"
        />

        {/* Top Info Header */}
        <div className="flex flex-row justify-between items-center w-full z-20 space-x-2">
          {/* Left Metadata layout */}
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="font-nos text-[#D7E2EA] text-[clamp(2.5rem,8vw,100px)] leading-none select-none tracking-tighter">
              {project.id}
            </div>
            
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-normal">
                {project.category}
              </span>
              <span className="font-semibold text-[clamp(1.1rem,2vw,1.9rem)] leading-none uppercase text-[#D7E2EA] mt-1 tracking-tight">
                {project.name}
              </span>
            </div>
          </div>

          {/* Right Action Button */}
          <LiveProjectButton />
        </div>

        {/* Grid Images Layout OR WebGL Interactive Canvas */}
        {project.id === "02" ? (
          <div className="w-full flex-grow flex flex-col justify-center z-20 min-h-0 overflow-hidden mt-4">
            <KineticImages />
          </div>
        ) : project.id === "03" ? (
          <div className="w-full flex-grow flex flex-col justify-center z-20 min-h-0 overflow-hidden mt-4">
            <MotionGifsShowcase />
          </div>
        ) : (
          <div className="grid grid-cols-10 gap-3 sm:gap-5 w-full flex-grow items-center z-20 overflow-hidden mt-4">
            {/* Left Stack (col-span-4) */}
            <div className="col-span-10 sm:col-span-4 flex flex-col gap-3 sm:gap-4 h-full justify-center">
              <div className="overflow-hidden rounded-[24px] sm:rounded-[36px] border border-[#D7E2EA]/10 flex-shrink-0">
                <img
                  src={project.col1_src1}
                  alt={`${project.name} secondary preview 1`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-[clamp(110px,12vw,190px)] object-cover select-none hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="overflow-hidden rounded-[24px] sm:rounded-[36px] border border-[#D7E2EA]/10 flex-shrink-0">
                <img
                  src={project.col1_src2}
                  alt={`${project.name} secondary preview 2`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-[clamp(120px,16vw,250px)] object-cover select-none hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right Tall Image (col-span-6) */}
            <div className="col-span-10 sm:col-span-6 h-full flex flex-col justify-center">
              <div className="overflow-hidden rounded-[24px] sm:rounded-[36px] border border-[#D7E2EA]/10 h-full max-h-[480px]">
                <img
                  src={project.col2_src}
                  alt={`${project.name} main feature preview`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover select-none hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
