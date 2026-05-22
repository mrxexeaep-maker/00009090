import React, { useState, useEffect, useCallback, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls, PerspectiveCamera, useGLTF } from "@react-three/drei";

// List of available images provided in the public folder
const KINETIC_IMAGES = [
  { url: "/images/img1.webp" },
  { url: "/images/img2.webp" },
  { url: "/images/img3.webp" },
  { url: "/images/img4.webp" },
  { url: "/images/img5.webp" },
  { url: "/images/img6.webp" },
  { url: "/images/img7.webp" },
  { url: "/images/img8.webp" },
  { url: "/images/img9.webp" },
  { url: "/images/img10.webp" },
  { url: "/images/img11.webp" },
  { url: "/images/img12.webp" },
  { url: "/images/img13.webp" },
];

// Helper to pre-load and cache canvas collage texture
interface ImagePreloadData {
  img: HTMLImageElement;
  width: number;
  height: number;
}

async function preloadImage(
  imageUrl: string,
  axis: "x" | "y",
  canvasHeight: number,
  canvasWidth: number
): Promise<ImagePreloadData> {
  const img = new Image();
  img.crossOrigin = "anonymous";

  await new Promise<void>((resolve, reject) => {
    img.onload = () => resolve();
    img.onerror = () => reject(new Error(`Failed to load: ${imageUrl}`));
    img.src = imageUrl;
  });

  const aspectRatio = img.naturalWidth / img.naturalHeight;
  let calculatedWidth = 0;
  let calculatedHeight = 0;

  if (axis === "x") {
    calculatedHeight = canvasHeight;
    calculatedWidth = canvasHeight * aspectRatio;
  } else {
    calculatedWidth = canvasWidth;
    calculatedHeight = canvasWidth / aspectRatio;
  }

  return { img, width: calculatedWidth, height: calculatedHeight };
}

interface CanvasDimensions {
  totalWidth: number;
  totalHeight: number;
}

function calculateCanvasDimensions(
  imageData: ImagePreloadData[],
  axis: "x" | "y",
  gap: number,
  canvasHeight: number,
  canvasWidth: number
): CanvasDimensions {
  if (axis === "x") {
    const totalWidth = imageData.reduce(
      (sum, data, index) => sum + data.width + (index > 0 ? gap : 0),
      0
    );
    return { totalWidth, totalHeight: canvasHeight };
  } else {
    const totalHeight = imageData.reduce(
      (sum, data, index) => sum + data.height + (index > 0 ? gap : 0),
      0
    );
    return { totalWidth: canvasWidth, totalHeight };
  }
}

async function buildCollageTexture(
  images: { url: string }[],
  options: {
    gap?: number;
    canvasHeight?: number;
    canvasWidth?: number;
    axis?: "x" | "y";
  } = {}
) {
  const { gap = 10, canvasHeight = 512, canvasWidth = 512, axis = "x" } = options;

  const imageData = await Promise.all(
    images.map((image) => preloadImage(image.url, axis, canvasHeight, canvasWidth))
  );

  const dimensions = calculateCanvasDimensions(
    imageData,
    axis,
    gap,
    canvasHeight,
    canvasWidth
  );

  const canvasElement = document.createElement("canvas");
  const context = canvasElement.getContext("2d");
  if (!context) throw new Error("No 2D Context");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvasElement.width = dimensions.totalWidth * dpr;
  canvasElement.height = dimensions.totalHeight * dpr;

  if (dpr !== 1) context.scale(dpr, dpr);

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, dimensions.totalWidth, dimensions.totalHeight);

  let currentX = 0;
  let currentY = 0;

  for (const data of imageData) {
    context.drawImage(data.img, currentX, currentY, data.width, data.height);
    if (axis === "x") {
      currentX += data.width + gap;
    } else {
      currentY += data.height + gap;
    }
  }

  const texture = new THREE.CanvasTexture(canvasElement);
  texture.needsUpdate = true;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  return {
    texture,
    aspectRatio: dimensions.totalWidth / dimensions.totalHeight,
  };
}

// 1. BILLBOARD mesh matching Billboard.jsx
function setupCylinderTextureMapping(
  texture: THREE.Texture,
  aspectRatio: number,
  radius: number,
  height: number
) {
  const cylinderCircumference = 2 * Math.PI * radius;
  const cylinderAspectRatio = cylinderCircumference / height;

  if (aspectRatio > cylinderAspectRatio) {
    texture.repeat.x = cylinderAspectRatio / aspectRatio;
    texture.repeat.y = 1;
    texture.offset.x = (1 - texture.repeat.x) / 2;
  } else {
    texture.repeat.x = 1;
    texture.repeat.y = aspectRatio / cylinderAspectRatio;
  }
  texture.offset.y = (1 - texture.repeat.y) / 2;
}

interface BillboardProps {
  texture: THREE.Texture;
  aspectRatio: number;
  radius?: number;
  rotation?: [number, number, number];
  position?: [number, number, number];
  autoSpinSpeed?: number;
}

function Billboard({
  texture,
  aspectRatio,
  radius = 5,
  autoSpinSpeed = 1.0,
  ...props
}: BillboardProps) {
  const ref = useRef<THREE.Mesh>(null);

  // Setup texture mapping on load/change
  setupCylinderTextureMapping(texture, aspectRatio, radius, 2);

  useFrame((state, delta) => {
    if (texture) {
      // Rotate the texture mapping slightly over time for the rolling effect
      texture.offset.x += delta * 0.001 * autoSpinSpeed;
    }
  });

  return (
    <mesh ref={ref} {...props}>
      <cylinderGeometry args={[radius, radius, 2, 100, 1, true]} />
      <meshBasicMaterial
        map={texture}
        side={THREE.DoubleSide}
        toneMapped={false}
        onBeforeCompile={(shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <color_fragment>",
            `#include <color_fragment>
            if (!gl_FrontFacing) {
                vec3 blackCol = vec3(0.0);
                diffuseColor.rgb = mix(diffuseColor.rgb, blackCol, 0.75);
            }`
          );
        }}
      />
    </mesh>
  );
}

// 2. BANNER mesh matching Banner.jsx
interface BannerProps {
  radius?: number;
  rotation?: [number, number, number];
  position?: [number, number, number];
  autoSpinSpeed?: number;
}

function Banner({ radius = 1.6, autoSpinSpeed = 1.0, ...props }: BannerProps) {
  const ref = useRef<THREE.Mesh>(null);
  
  // Load standard banner fallback texture or customized
  const bannerTexture = useLoader(THREE.TextureLoader, "/banner.jpg");
  bannerTexture.wrapS = bannerTexture.wrapT = THREE.RepeatWrapping;

  useFrame((state, delta) => {
    if (bannerTexture) {
      bannerTexture.offset.x += (delta / 30) * autoSpinSpeed;
    }
  });

  return (
    <mesh ref={ref} {...props}>
      <cylinderGeometry
        args={[radius, radius, radius * 0.07, radius * 80, radius * 10, true]}
      />
      <meshBasicMaterial
        map={bannerTexture}
        side={THREE.DoubleSide}
        toneMapped={false}
        onBeforeCompile={(shader) => {
          shader.uniforms.repeatX = { value: 0.2 };
          shader.fragmentShader = shader.fragmentShader
            .replace(
              "#include <common>",
              `#include <common>
              uniform float repeatX;
              vec3 pal( in float t, in vec3 a, in vec3 b, in vec3 c, in vec3 d ) {
                  return a + b*cos( 6.28318*(c*t+d) );
              }`
            )
            .replace(
              "#include <color_fragment>",
              `#include <color_fragment>
              if (!gl_FrontFacing) {
                  diffuseColor.rgb = pal( vMapUv.x * repeatX, vec3(0.5,0.5,0.5), vec3(0.5,0.5,0.5), vec3(1.0,1.0,1.0), vec3(0.0,0.1,0.2) );
              }`
            );
        }}
      />
    </mesh>
  );
}

// 3. PAPER mesh matching Paper.jsx
interface PaperProps {
  texture: THREE.Texture;
  rotation?: [number, number, number];
  position?: [number, number, number];
  autoSpinSpeed?: number;
}

function Paper({ texture, autoSpinSpeed = 1.0, ...props }: PaperProps) {
  const { scene } = useGLTF("/paper.glb");
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (scene && scene.children.length > 0) {
      const mesh = scene.children[0] as THREE.Mesh;
      meshRef.current = mesh;

      if (texture && mesh.material) {
        texture.colorSpace = THREE.SRGBColorSpace;
        
        // Setup paper material directly
        const mat = mesh.material as THREE.MeshBasicMaterial;
        mat.map = texture;
        mat.toneMapped = false;
        mat.side = THREE.DoubleSide;
      }
    }
  }, [scene, texture]);

  useFrame((state, delta) => {
    if (texture) {
      texture.offset.y += (delta / 30) * autoSpinSpeed;
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.RepeatWrapping;
    }
  });

  return <primitive {...props} object={scene} />;
}

// 4. SPIRAL mesh matching Spiral.jsx
interface SpiralProps {
  texture: THREE.Texture;
  autoSpinSpeed?: number;
}

function Spiral({ texture, autoSpinSpeed = 1.0 }: SpiralProps) {
  const { scene } = useGLTF("/spiral.glb");
  const meshRef = useRef<THREE.Mesh | null>(null);

  useEffect(() => {
    if (scene && scene.children.length > 0) {
      const mesh = scene.children[0] as THREE.Mesh;
      meshRef.current = mesh;

      if (texture) {
        texture.colorSpace = THREE.SRGBColorSpace;
        
        // Recreate MeshImageMaterial shader style for backfaces
        mesh.material = new THREE.MeshBasicMaterial({
          map: texture,
          side: THREE.DoubleSide,
          toneMapped: false,
        });

        mesh.material.onBeforeCompile = (shader) => {
          shader.fragmentShader = shader.fragmentShader.replace(
            "#include <color_fragment>",
            `#include <color_fragment>
            if (!gl_FrontFacing) {
                vec3 blackCol = vec3(0.0);
                diffuseColor.rgb = mix(diffuseColor.rgb, blackCol, 0.7);
            }`
          );
        };
      }
    }
  }, [scene, texture]);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      if (mat && mat.map) {
        mat.map.offset.x -= (delta / 50) * autoSpinSpeed;
        mat.map.wrapS = THREE.RepeatWrapping;
        mat.map.wrapT = THREE.RepeatWrapping;
      }
    }
  });

  return <primitive object={scene} />;
}

// MAIN RENDER WITH UI MODE SWITCHERS
export default function KineticImages() {
  const [activeMode, setActiveMode] = useState<"tower" | "paper" | "spiral">("tower");
  const [textureState, setTextureState] = useState<{
    texture: THREE.Texture;
    aspectRatio: number;
  } | null>(null);
  
  const [isLoading, setIsLoading] = useState(true);
  const [autoSpinSpeed, setAutoSpinSpeed] = useState<number>(1);

  // Load collage texture depending on the selected mode
  useEffect(() => {
    let active = true;
    setIsLoading(true);

    const loadTexture = async () => {
      try {
        if (activeMode === "paper") {
          // Paper uses 5 vertical sliced images
          const results = await buildCollageTexture(KINETIC_IMAGES.slice(0, 5), {
            gap: 0,
            canvasWidth: 1024,
            axis: "y",
          });
          if (active) {
            setTextureState(results);
            setIsLoading(false);
          }
        } else {
          // Tower and Spiral use horizontal layout of all images
          const results = await buildCollageTexture(KINETIC_IMAGES, {
            gap: 15,
            canvasHeight: 512,
            axis: "x",
          });
          if (active) {
            setTextureState(results);
            setIsLoading(false);
          }
        }
      } catch (e) {
        console.error("Collage texture composite failed:", e);
        setIsLoading(false);
      }
    };

    loadTexture();

    return () => {
      active = false;
    };
  }, [activeMode]);

  const COUNT = 10;
  const GAP = 3.2;

  return (
    <div className="relative w-full h-[380px] sm:h-[450px] md:h-[500px] border border-white/10 rounded-[32px] overflow-hidden bg-black/95 group select-none flex flex-col">
      
      {/* Absolute top interactive controls */}
      <div className="absolute top-4 left-4 right-4 z-40 flex flex-col sm:flex-row gap-3 items-center justify-between pointer-events-none">
        {/* Toggle Pills Mode Selection (Pointer events activated) */}
        <div className="flex bg-[#0C0C0C]/90 backdrop-blur-md rounded-full border border-white/10 p-1 pointer-events-auto">
          <button
            onClick={() => setActiveMode("tower")}
            className={`px-3 py-1 text-xs uppercase font-mono rounded-full tracking-wider transition-all ${
              activeMode === "tower"
                ? "bg-white text-black font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            Tower
          </button>
          <button
            onClick={() => setActiveMode("paper")}
            className={`px-3 py-1 text-xs uppercase font-mono rounded-full tracking-wider transition-all ${
              activeMode === "paper"
                ? "bg-white text-black font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            Paper
          </button>
          <button
            onClick={() => setActiveMode("spiral")}
            className={`px-3 py-1 text-xs uppercase font-mono rounded-full tracking-wider transition-all ${
              activeMode === "spiral"
                ? "bg-white text-black font-semibold"
                : "text-white/60 hover:text-white"
            }`}
          >
            Spiral
          </button>
        </div>

        {/* Speed / Control panel */}
        <div className="flex items-center gap-3 bg-[#0C0C0C]/90 backdrop-blur-md rounded-full border border-white/10 px-4 py-1.5 pointer-events-auto">
          <span className="text-[10px] font-mono uppercase tracking-widest text-white/50">Speed:</span>
          <button
            onClick={() => setAutoSpinSpeed(0)}
            className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center transition-all ${
              autoSpinSpeed === 0 ? "bg-white text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            0
          </button>
          <button
            onClick={() => setAutoSpinSpeed(1)}
            className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center transition-all ${
              autoSpinSpeed === 1 ? "bg-white text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            1x
          </button>
          <button
            onClick={() => setAutoSpinSpeed(2)}
            className={`w-5 h-5 rounded-full text-[10px] font-mono flex items-center justify-center transition-all ${
              autoSpinSpeed === 2 ? "bg-white text-black font-bold" : "text-white/60 hover:text-white"
            }`}
          >
            2x
          </button>
        </div>
      </div>

      {/* Kinetic instructions overlay */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 bg-black/60 backdrop-blur-lg border border-white/5 py-1 px-4 rounded-full pointer-events-none transition-all duration-300 opacity-60 group-hover:opacity-100">
        <p className="text-[10px] font-mono uppercase text-white/80 tracking-widest text-center whitespace-nowrap">
          Drag to orbit 3D View • Scroll to Zoom
        </p>
      </div>

      {/* Canvas view layer */}
      <div className="relative w-full flex-grow">
        {isLoading && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-white/10 border-t-white animate-spin" />
            <p className="font-mono text-[10px] uppercase text-white/40 tracking-widest">
              Stitching Texture Canvas...
            </p>
          </div>
        )}

        {!isLoading && textureState && (
          <Canvas className="w-full h-full" gl={{ antialias: true }}>
            <color attach="background" args={["#080808"]} />
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 5]} intensity={1.5} />

            {/* Custom Mode Setup camera controls */}
            {activeMode === "tower" && (
              <>
                <PerspectiveCamera
                  makeDefault
                  fov={7}
                  position={[0, 0, 70]}
                  near={0.01}
                  far={100000}
                />
                <group rotation={[-0.15, 0, -0.2]}>
                  {Array.from({ length: COUNT }).map((_, index) => [
                    <Billboard
                      key={`billboard-${index}`}
                      radius={5}
                      rotation={[0, index * Math.PI * 0.5, 0]}
                      position={[0, (index - (Math.ceil(COUNT / 2) - 1)) * GAP, 0]}
                      texture={textureState.texture}
                      aspectRatio={textureState.aspectRatio}
                      autoSpinSpeed={autoSpinSpeed}
                    />,
                    <Banner
                      key={`banner-${index}`}
                      radius={5.035}
                      rotation={[0, 0, 0.085]}
                      position={[
                        0,
                        (index - (Math.ceil(COUNT / 2) - 1)) * GAP - GAP * 0.5,
                        0,
                      ]}
                      autoSpinSpeed={autoSpinSpeed}
                    />,
                  ])}
                </group>
              </>
            )}

            {activeMode === "paper" && (
              <>
                <PerspectiveCamera
                  makeDefault
                  fov={20}
                  position={[0, 0, 13]}
                  near={0.01}
                  far={100000}
                />
                <Paper
                  rotation={[0, Math.PI * 0.3, 0]}
                  position={[0, 0.5, 0]}
                  texture={textureState.texture}
                  autoSpinSpeed={autoSpinSpeed}
                />
              </>
            )}

            {activeMode === "spiral" && (
              <>
                <PerspectiveCamera
                  makeDefault
                  fov={7}
                  position={[0, 0, 100]}
                  near={0.01}
                  far={100000}
                />
                <Spiral texture={textureState.texture} autoSpinSpeed={autoSpinSpeed} />
              </>
            )}

            <OrbitControls enableZoom={true} enablePan={false} maxDistance={150} minDistance={5} />
          </Canvas>
        )}
      </div>
    </div>
  );
}

// Preload the GLTF models globally for faster interaction fallback
useGLTF.preload("/paper.glb");
useGLTF.preload("/spiral.glb");
