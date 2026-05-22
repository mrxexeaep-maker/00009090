import { motion } from "motion/react";
import React from "react";

interface FadeInProps {
  key?: React.Key;
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  as?: any;
  className?: string;
  id?: string;
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = "div",
  className = "",
  id,
}: FadeInProps) {
  // Use motion.create to dynamically wrap the element
  // In Framer Motion / Motion v12, motion.create(element) creates animations for customizable containers
  const MotionComponent = (motion as any).create 
    ? (motion as any).create(as) 
    : (motion as any)[as] || motion.div;

  return (
    <MotionComponent
      id={id}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{
        delay,
        duration,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </MotionComponent>
  );
}
