import React from "react";
import FadeIn from "./FadeIn";

interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "01",
    name: "Web UI / UX Design",
    description: "Sculpting ultra-premium, interactive digital canvases. We engineer microscopic layout grids, intuitive user-experience paths, and high-fidelity screen flows that captivate users and establish instant brand authority."
  },
  {
    id: "02",
    name: "Frontend Web Engineering",
    description: "Translating custom designs into sleek, lightning-fast React and TypeScript applications. Fully-optimized codebases built with modern styling frameworks, state systems, and clean component architecture."
  },
  {
    id: "03",
    name: "3D & WebGL Experiences",
    description: "Pioneering the web frontier with high-performance 3D graphics. Harnessing React Three Fiber, custom GLSL shaders, and WebGL matrices to build rich, physics-based tactile environments that run buttery smooth at 60 FPS."
  },
  {
    id: "04",
    name: "Full-Stack Platforms",
    description: "Developing robust, scalable server infrastructures, API gateways, and cloud integrations. We couple headless content systems, payment gateways, and real-time database endpoints to support high-traffic platforms."
  },
  {
    id: "05",
    name: "Web Performance & SEO",
    description: "Fine-tuning asset pipelines, code-splitting bundles, and auditing render loops. We achieve near-perfect speed performance metrics, pristine SEO architecture, and global server-side rendering latency."
  }
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-white text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-10 select-none"
    >
      <div className="w-full max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="text-center">
          <FadeIn delay={0} y={40} duration={0.8}>
            <h2 className="text-[#0C0C0C] font-nos uppercase text-center text-[clamp(2.5rem,10vw,140px)] leading-none">
              Services
            </h2>
          </FadeIn>
        </div>

        {/* Vertical List of services */}
        <div className="mt-16 sm:mt-20 md:mt-28 flex flex-col">
          {SERVICES.map((item, index) => (
            <FadeIn
              key={item.id}
              delay={index * 0.1}
              y={30}
              duration={0.8}
              className={`flex flex-col sm:flex-row items-start sm:items-center py-8 sm:py-10 md:py-12 border-b border-[#0C0C0C]/15 gap-4 sm:gap-10 md:gap-16
                ${index === 0 ? "border-t border-[#0C0C0C]/15" : ""}`}
            >
              {/* Left Item Number */}
              <div className="font-nos text-[#0C0C0C] text-[clamp(3rem,10vw,140px)] leading-none select-none tracking-tighter w-full sm:w-28 md:w-36 flex-shrink-0">
                {item.id}
              </div>

              {/* Right Stack: Title + Description */}
              <div className="flex-grow flex flex-col justify-center">
                <h3 className="font-medium uppercase text-[#0C0C0C] text-[clamp(1.1rem,2.2vw,2.15rem)] tracking-wide mb-2">
                  {item.name}
                </h3>
                <p className="font-light leading-relaxed text-[#0C0C0C]/70 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)]">
                  {item.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
