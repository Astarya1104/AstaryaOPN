"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  delay?: number;
}

export default function GlassCard({
  children,
  className = "",
  hover = true,
  glow = false,
  delay = 0,
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -5, scale: 1.01 } : undefined}
      className={`glass p-6 ${glow ? "neon-border" : ""} ${
        hover ? "hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10" : ""
      } transition-all duration-300 ${className}`}
    >
      {children}
    </motion.div>
  );
}
