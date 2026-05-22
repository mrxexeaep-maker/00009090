import React, { useState, useEffect, useRef } from "react";

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  activeTransition?: string;
  inactiveTransition?: string;
  className?: string;
  id?: string;
}

export default function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = "transform 0.3s ease-out",
  inactiveTransition = "transform 0.6s ease-in-out",
  className = "",
  id,
}: MagnetProps) {
  const [transform, setTransform] = useState("translate3d(0px, 0px, 0px)");
  const [transition, setTransition] = useState(inactiveTransition);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const elemCenterX = rect.left + rect.width / 2;
      const elemCenterY = rect.top + rect.height / 2;

      // Distance from mouse to element center
      const distanceX = e.clientX - elemCenterX;
      const distanceY = e.clientY - elemCenterY;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const leftEdge = rect.left - padding;
      const rightEdge = rect.right + padding;
      const topEdge = rect.top - padding;
      const bottomEdge = rect.bottom + padding;

      const isWithinPadding = (
        mouseX >= leftEdge &&
        mouseX <= rightEdge &&
        mouseY >= topEdge &&
        mouseY <= bottomEdge
      );

      if (isWithinPadding) {
        // Apply magnetic strength reduction
        const targetX = distanceX / strength;
        const targetY = distanceY / strength;
        setTransform(`translate3d(${targetX}px, ${targetY}px, 0px)`);
        setTransition(activeTransition);
      } else {
        // Reset smoothly
        setTransform("translate3d(0px, 0px, 0px)");
        setTransition(inactiveTransition);
      }
    };

    const handleMouseLeave = () => {
      setTransform("translate3d(0px, 0px, 0px)");
      setTransition(inactiveTransition);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [padding, strength, activeTransition, inactiveTransition]);

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        transform,
        transition,
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
}
