"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  icon: LucideIcon;
  value: string;
  label: string;
  trend?: string;
  delay?: number;
}

export default function StatsCard({
  icon: Icon,
  value,
  label,
  trend,
  delay = 0,
}: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="glass p-6 text-center hover:border-purple-500/30 transition-all duration-300 group"
    >
      <div className="inline-flex p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 mb-4 group-hover:bg-purple-500/20 transition-colors">
        <Icon className="w-6 h-6 text-purple-400" />
      </div>
      <div className="text-2xl md:text-3xl font-bold text-white mb-1">
        {value}
      </div>
      <div className="text-gray-400 text-sm">{label}</div>
      {trend && (
        <div className="text-green-400 text-xs mt-2 font-medium">{trend}</div>
      )}
    </motion.div>
  );
}
