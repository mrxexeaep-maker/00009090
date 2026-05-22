import { motion, useScroll, useTransform, MotionValue } from "motion/react";
import React, { useRef } from "react";

interface AnimatedTextProps {
  text: string;
  className?: string;
  id?: string;
}

export default function AnimatedText({ text, className = "", id }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Track scroll space relative to this paragraph
  const { scrollYProgress } = useScroll({
    target: containerRef as any,
    offset: ["start 0.8", "end 0.2"],
  });

  const characters = text.split("");
  const totalChars = characters.length;

  return (
    <p
      ref={containerRef}
      id={id}
      className={`relative flex flex-wrap justify-center text-center select-none ${className}`}
    >
      {characters.map((char, index) => {
        // Calculate smooth staggered start & end scroll offsets
        // Each character fades in over a window of the scroll, staggered by its index position
        const start = index / totalChars;
        const end = Math.min(1, (index + 4) / totalChars);

        return (
          <Character
            key={index}
            char={char}
            scrollYProgress={scrollYProgress}
            start={start}
            end={end}
          />
        );
      })}
    </p>
  );
}

interface CharacterProps {
  key?: React.Key;
  char: string;
  scrollYProgress: MotionValue<number>;
  start: number;
  end: number;
}

function Character({ char, scrollYProgress, start, end }: CharacterProps) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

  if (char === " ") {
    return <span className="inline-block">&nbsp;</span>;
  }

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for size and spacing */}
      <span className="opacity-0 select-none pointer-events-none">{char}</span>
      {/* Absolute positioned animated character */}
      <motion.span
        style={{ opacity }}
        className="absolute top-0 left-0 w-full text-center"
      >
        {char}
      </motion.span>
    </span>
  );
}
