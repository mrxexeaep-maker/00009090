import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Monitor, Smartphone, Film, Grid, Play, Pause, RefreshCw, Zap, Eye, Layout, Compass } from "lucide-react";

interface MotionSite {
  id: string;
  title: string;
  studio: string;
  category: string;
  gifUrl: string;
  altUrl: string;
  description: string;
  techStack: string[];
  fps: number;
}

const MOTION_SITES: MotionSite[] = [
  {
    id: "01",
    title: "Space Voyage",
    studio: "Cosmology Media Studio",
    category: "3D Orbital Simulation",
    gifUrl: "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
    altUrl: "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
    description: "Deep-space cosmic odyssey landing page featuring gravity orbit vectors, dynamic planetary depth shifts, and starry particle meshes that react to scroll velocity.",
    techStack: ["React Three Fiber", "GSAP", "Custom Shaders"],
    fps: 60
  },
  {
    id: "02",
    title: "CodeNest Hub",
    studio: "Syntactical Guild",
    category: "Isometric Matrix Grid",
    gifUrl: "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
    altUrl: "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
    description: "Developer console dashboard rendering high-fidelity isometric modules. Interlocking workspace tiles fold on command alongside interactive console stream modules.",
    techStack: ["CSS Grid", "Framer Motion", "Anime.js"],
    fps: 60
  },
  {
    id: "03",
    title: "Vex Ventures",
    studio: "Vex Design Corp",
    category: "Brutalist Geometric Portal",
    gifUrl: "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
    altUrl: "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
    description: "Striking brutalist layouts shifting within high-contrast wireframe lines. Implements custom magnetic link anchors, kinetic banners, and instant container state changes.",
    techStack: ["Vanilla JS", "TailwindCSS", "Spline"],
    fps: 65
  },
  {
    id: "04",
    title: "Stellar AI V2",
    studio: "Aetherial Synthesis",
    category: "Generative Glow Field",
    gifUrl: "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
    altUrl: "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
    description: "A premium glassmorphic interface hosting fluid glowing nebulae and node vectors representing neural connections. Shimmers softly with chromatic dispersion shaders under cursor sweeps.",
    techStack: ["WebGL Shaders", "Three.js", "TailwindCSS"],
    fps: 60
  },
  {
    id: "05",
    title: "Asme Editorial",
    studio: "Editorial Space",
    category: "Responsive Serif Slide",
    gifUrl: "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
    altUrl: "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
    description: "Sophisticated typography-led storytelling interface featuring elegant editorial grids. Implements synchronous sliding image rows and smooth text-fill mask reveal triggers.",
    techStack: ["GSAP ScrollTrigger", "Lenis", "Svelte"],
    fps: 60
  },
  {
    id: "06",
    title: "Transform Data",
    studio: "Kinetic Statistics",
    category: "Morphing Chart Engine",
    gifUrl: "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
    altUrl: "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
    description: "Visualizes deep statistical flows where static grid rows transform into liquid canvas waves. Dynamic line graphics react synchronously to simulated database updates.",
    techStack: ["Canvas 2D API", "D3.js", "Framer Motion"],
    fps: 58
  },
  {
    id: "07",
    title: "Vitara Mechanical",
    studio: "Chronos Lux Lab",
    category: "3D Product Rotator",
    gifUrl: "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
    altUrl: "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
    description: "High-end luxury watch showcase displaying real-time responsive 3D watch mechanisms. Gears rotate sequentially upon cursor scroll, accompanied by glowing metallic status panels.",
    techStack: ["Three.js", "GLTF Parser", "GSAP"],
    fps: 62
  },
  {
    id: "08",
    title: "Terra Eco-Canvas",
    studio: "Biosphere Digital",
    category: "Organic Hover Distortion",
    gifUrl: "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
    altUrl: "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
    description: "Ethereal map grid layered with textured interactive layouts. Dragging triggers vector waves and heatmaps representing localized atmospheric states.",
    techStack: ["Mapbox GL", "Shaders", "React"],
    fps: 60
  },
  {
    id: "09",
    title: "Skyelite Aviation",
    studio: "Aero Dynamics Lab",
    category: "Kinetic Wind Trail",
    gifUrl: "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
    altUrl: "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
    description: "High-performance aeronautical portal. Implements lightweight vector airflow trails twisting around aerospace components on user screen interactions.",
    techStack: ["WebGL2", "PixiJS", "Vite"],
    fps: 60
  },
  {
    id: "10",
    title: "Aethera Fluidics",
    studio: "Chroma Flow Studio",
    category: "Ethereal Fluid Dynamics",
    gifUrl: "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
    altUrl: "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
    description: "Interactive visual showcase powered by a fluid simulation engine. Hovering over headings yields beautiful gaseous pastel-colored eddies and swirling visual tails.",
    techStack: ["WebGL Fluid Engine", "Framer Motion"],
    fps: 60
  },
  {
    id: "11",
    title: "DesignPro Agency",
    studio: "Studio Bold Studio",
    category: "Springy Typography Lens",
    gifUrl: "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
    altUrl: "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
    description: "Award-winning creative portfolio utilizing responsive spring physics. Bold text components stretch dynamically when grabbed or swept across by cursor focus.",
    techStack: ["Framer Motion", "Lenis", "Vanilla JS"],
    fps: 60
  },
  {
    id: "12",
    title: "Stellar AI V1",
    studio: "Original Nodes Inc",
    category: "Particle Orbit Field",
    gifUrl: "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
    altUrl: "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
    description: "Original dark particle constellation showing space-age widgets. Floating cosmic elements gravitate towards center points in clean modern orbital matrices.",
    techStack: ["Three.js ParticleSystem", "GSAP"],
    fps: 60
  }
];

export default function MotionGifsShowcase() {
  const [selectedSite, setSelectedSite] = useState<MotionSite>(MOTION_SITES[0]);
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile" | "cinema">("desktop");
  const [showCRT, setShowCRT] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [showMetrics, setShowMetrics] = useState<boolean>(true);
  
  // Custom mouse coordinates tracking for target lens effect simulation
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const renderContainerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!renderContainerRef.current) return;
    const rect = renderContainerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });
  };

  const currentGifUrl = isPlaying ? selectedSite.gifUrl : "https://img.icons8.com/color/480/paused--v1.png"; // Placeholder for pause or just show with static layer

  return (
    <div className="relative w-full border border-white/10 rounded-[32px] overflow-hidden bg-[#0A0A0A] select-none flex flex-col min-h-[500px]">
      
      {/* 1. TOP UTILITY HEADER RAIL BAR */}
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-[#0C0C0C] z-30">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
          <span className="font-mono text-[10px] tracking-widest text-white/40 uppercase hidden sm:inline ml-2">
            Dynamic Motion Lab — Device Simulator
          </span>
        </div>

        {/* Display Device Control Selection pills */}
        <div className="flex bg-[#141414] rounded-full p-1 border border-white/5">
          <button
            onClick={() => setDeviceMode("desktop")}
            className={`p-1.5 rounded-full transition-all ${
              deviceMode === "desktop"
                ? "bg-white text-black"
                : "text-white/60 hover:text-white"
            }`}
            title="Desktop Safari Frame"
          >
            <Monitor className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDeviceMode("mobile")}
            className={`p-1.5 rounded-full transition-all ${
              deviceMode === "mobile"
                ? "bg-white text-black"
                : "text-white/60 hover:text-white"
            }`}
            title="Mobile iPhone Frame"
          >
            <Smartphone className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setDeviceMode("cinema")}
            className={`p-1.5 rounded-full transition-all ${
              deviceMode === "cinema"
                ? "bg-white text-black"
                : "text-white/60 hover:text-white"
            }`}
            title="Cinema Immersive Screen"
          >
            <Film className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. MAIN BENTO GRID BODY: Left Showcase Frame, Right Controls & Selector list */}
      <div className="grid grid-cols-12 w-full flex-grow">
        
        {/* LEFT SIMULATOR FRAME COMPONENT CONTAINER (Col scale: 8 out of 12 for desktop layout) */}
        <div className="col-span-12 lg:col-span-8 p-6 flex flex-col justify-center items-center relative border-r border-white/10 bg-[#070707] min-h-[360px] md:min-h-[440px]">
          
          {/* Diagnostic Stats Overlay Layer */}
          {showMetrics && (
            <div className="absolute top-4 left-4 z-20 pointer-events-none flex flex-col font-mono text-[9px] text-[#A5C0D4]/40 scale-90 origin-top-left">
              <span>SIMULATOR SCALE: 100%</span>
              <span>RENDER ENGINE: WEBGL MATRIX</span>
              <span>LENS RES: 1024 x 1024 px</span>
              <span>SAMPLING RATE: 8x MSAA</span>
              <span>LATENCY: 0.14ms</span>
              <span>FPS: {isPlaying ? selectedSite.fps : 0} / 60</span>
            </div>
          )}

          {/* Interactive Safari/Device Frame Render viewport */}
          <div 
            ref={renderContainerRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`relative transition-all duration-500 overflow-hidden flex flex-col bg-neutral-900 border border-white/10 ${
              deviceMode === "desktop" 
                ? "w-full max-w-[620px] aspect-[16/10] rounded-xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)]" 
                : deviceMode === "mobile"
                ? "w-[240px] sm:w-[280px] aspect-[9/18.5] rounded-[36px] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.8)] border-4 border-neutral-800"
                : "w-full h-full min-h-[320px] rounded-none border-0"
            }`}
          >
            {/* Desktop Safari Header details if in desktop mode */}
            {deviceMode === "desktop" && (
              <div className="h-7 border-b border-white/5 bg-neutral-950 flex items-center justify-between px-3 text-[10px]">
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                  <span className="w-2 h-2 rounded-full bg-white/15" />
                </div>
                <div className="bg-neutral-900 px-12 py-0.5 rounded text-[9px] font-mono text-white/40 border border-white/5 max-w-[190px] truncate">
                  motion-site://{selectedSite.title.toLowerCase().replace(" ", "-")}.design
                </div>
                <div className="w-6" />
              </div>
            )}

            {/* Mobile dynamic speaker notch/camera if mobile */}
            {deviceMode === "mobile" && (
              <div className="absolute top-2 left-1/2 -translate-x-1/2 bg-neutral-800 h-4 w-28 rounded-full z-20 flex justify-center items-center">
                <div className="w-3 h-1 rounded-full bg-neutral-900 mr-2" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#141414]" />
              </div>
            )}

            {/* Simulated Live GIF Frame screen container */}
            <div className="relative w-full flex-grow overflow-hidden bg-black flex items-center justify-center">
              
              {/* Actual GIF Image Render */}
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedSite.id + "-" + isPlaying}
                  src={selectedSite.gifUrl}
                  alt={selectedSite.title}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover select-none transition-transform duration-700 ${
                    !isPlaying ? "filter grayscale opacity-30 contrast-125" : "opacity-100"
                  }`}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.4 }}
                />
              </AnimatePresence>

              {/* CRT phosphor glass coating simulator overlay if toggled */}
              {showCRT && (
                <div className="absolute inset-0 pointer-events-none z-10 scanlines opacity-50 bg-[#020202]/10" />
              )}

              {/* Drag instruction if selected */}
              <div className="absolute top-3 right-3 z-20 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-[8px] font-mono text-white/60 tracking-wider">LIVE RECORD</span>
              </div>

              {/* Dynamic Coordinate tracking focal lens circle cursor follows state */}
              {isHovered && isPlaying && (
                <div
                  className="absolute pointer-events-none w-24 h-24 border border-white/30 rounded-full flex items-center justify-center z-20 mix-blend-difference"
                  style={{
                    left: `${mousePos.x - 48}px`,
                    top: `${mousePos.y - 48}px`,
                    transition: "transform 0.1s ease-out, opacity 0.2s ease",
                  }}
                >
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  <div className="absolute -top-1 -left-1 text-[8px] font-mono tracking-tighter text-white opacity-40">
                    +{Math.round(mousePos.x)},{Math.round(mousePos.y)}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Bottom Screen Home indicator pills */}
            {deviceMode === "mobile" && (
              <div className="absolute bottom-1 w-full flex justify-center py-1">
                <span className="w-20 h-1 bg-white/40 rounded-full" />
              </div>
            )}
          </div>
        </div>

        {/* RIGHT CONTROL HUB AND DIRECTORY LIST PANEL (Col scale: 4 out of 12) */}
        <div className="col-span-12 lg:col-span-4 flex flex-col flex-grow bg-[#090909] p-5 sm:p-6 justify-between border-t lg:border-t-0 border-white/10 z-20">
          
          {/* Section Directory Subheading */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-2">
              <Compass className="w-4 h-4 text-white/50" />
              <span className="text-[10px] font-mono tracking-widest text-[#A5C0D4]/70 uppercase font-semibold">
                Lab Index Portfolio
              </span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-sans">
              Curated WebGL physics animations and editorial scroll structures recording motion flows at 60 FPS.
            </p>
          </div>

          {/* Directory Navigation Scroll List */}
          <div className="flex flex-col gap-2.5 flex-grow overflow-y-auto max-h-[220px] mb-6">
            {MOTION_SITES.map((site) => {
              const fileIsSelected = selectedSite.id === site.id;
              return (
                <button
                  key={site.id}
                  onClick={() => setSelectedSite(site)}
                  className={`w-full flex items-start text-left p-3.5 rounded-2xl border transition-all ${
                    fileIsSelected
                      ? "border-white bg-white/5 text-white"
                      : "border-white/5 bg-transparent hover:border-white/20 text-white/50 hover:text-white/80"
                  }`}
                >
                  <span className="font-mono text-[10px] text-white/40 font-bold mr-3 mt-0.5">
                    {site.id}
                  </span>
                  <div className="flex flex-col flex-grow overflow-hidden">
                    <div className="flex justify-between items-center w-full">
                      <span className="font-bold text-xs uppercase tracking-tight block truncate pr-2">
                        {site.title}
                      </span>
                      {fileIsSelected && (
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                      )}
                    </div>
                    <span className="text-[9px] text-white/30 truncate mt-0.5 uppercase tracking-wide">
                      {site.studio} • {site.category}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Site Description panel and Tech-Stats Pill List */}
          <div className="border shadow-inner bg-[#0B0B0B] border-white/5 p-4 rounded-2xl mb-6">
            <span className="text-[9px] font-mono uppercase text-white/30 block tracking-widest mb-1">
              Structure Analysis
            </span>
            <p className="text-xs leading-relaxed text-white/80 font-sans min-h-[55px]">
              {selectedSite.description}
            </p>
            
            <div className="flex flex-wrap gap-1.5 mt-3">
              {selectedSite.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-[8px] font-mono uppercase bg-white/5 text-white/60 border border-white/10 px-2 py-0.5 rounded-md"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive controls: Filter toggle button rails */}
          <div className="flex flex-col sm:flex-row gap-2">
            {/* Play/Pause Simulator and Scanline Toggle switches */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className={`flex-grow flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-mono border transition-all ${
                isPlaying
                  ? "bg-white text-black hover:bg-white/90 border-transparent font-bold"
                  : "bg-transparent text-white border-white/20 hover:border-white/40"
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Stop Simulator
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" /> Start Engine
                </>
              )}
            </button>

            <button
              onClick={() => setShowCRT(!showCRT)}
              className={`px-4 py-3 border rounded-xl text-xs font-mono flex items-center justify-center gap-2 transition-all ${
                showCRT
                  ? "bg-[#D7E2EA]/15 text-[#D7E2EA] border-[#D7E2EA]/30"
                  : "bg-transparent text-white/60 border-white/10 hover:border-white/20 hover:text-white"
              }`}
            >
              <Layout className="w-3.5 h-3.5" />
              Scanline: <span className="font-bold">{showCRT ? "ON" : "OFF"}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Styled CRT Phospher Scanline Styling Injector */}
      <style>{`
        .scanlines {
          background: linear-gradient(
            rgba(18, 16, 16, 0) 50%, 
            rgba(0, 0, 0, 0.25) 50%
          ), linear-gradient(
            90deg,
            rgba(255, 0, 0, 0.04),
            rgba(0, 255, 0, 0.01),
            rgba(0, 0, 255, 0.04)
          );
          background-size: 100% 4px, 6px 100%;
          animation: crtScroller 30s linear infinite;
        }
        @keyframes crtScroller {
          0% { background-position: 0 0; }
          100% { background-position: 0 100%; }
        }
      `}</style>
    </div>
  );
}
