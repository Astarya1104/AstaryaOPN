"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Users,
  Boxes,
  Activity,
  ExternalLink,
  Filter,
} from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import StatsCard from "@/components/StatsCard";
import { ecosystemProjects } from "@/lib/data";

const categories = ["All", "DeFi", "AI", "Infrastructure", "Gaming"];

const ecosystemMetrics = [
  { icon: Boxes, value: "120+", label: "Projects", trend: "+12 this month" },
  { icon: Users, value: "1.2M", label: "Users", trend: "+8.5% growth" },
  { icon: TrendingUp, value: "$4.7B", label: "TVL", trend: "+$340M this week" },
  { icon: Activity, value: "99.99%", label: "Uptime", trend: "365 days" },
];

export default function EcosystemPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? ecosystemProjects
      : ecosystemProjects.filter((p) => p.category === activeCategory);

  return (
    <>
      <AnimatedBackground />

      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Ecosystem"
            subtitle="Explore the growing network of projects building on AstaryaOPN. From DeFi protocols to AI-powered applications."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
            {ecosystemMetrics.map((metric, index) => (
              <StatsCard
                key={metric.label}
                icon={metric.icon}
                value={metric.value}
                label={metric.label}
                trend={metric.trend}
                delay={index * 0.1}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
            <Filter size={16} className="text-gray-400 mr-2 flex-shrink-0" />
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category
                    ? "bg-purple-500/20 text-white border border-purple-500/30"
                    : "text-gray-400 hover:text-white bg-white/5 border border-white/10 hover:border-white/20"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="glass p-6 h-full hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/10 transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-white group-hover:text-purple-300 transition-colors">
                            {project.name}
                          </h3>
                          <ExternalLink size={14} className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                          project.category === "DeFi"
                            ? "bg-blue-500/20 text-blue-300"
                            : project.category === "AI"
                            ? "bg-purple-500/20 text-purple-300"
                            : project.category === "Infrastructure"
                            ? "bg-cyan-500/20 text-cyan-300"
                            : "bg-pink-500/20 text-pink-300"
                        }`}>
                          {project.category}
                        </span>
                      </div>
                      <span className={`flex items-center gap-1 text-xs font-medium ${
                        project.status === "live" ? "text-green-400" : "text-yellow-400"
                      }`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${
                          project.status === "live" ? "bg-green-400" : "bg-yellow-400"
                        } animate-pulse`} />
                        {project.status === "live" ? "Live" : "Beta"}
                      </span>
                    </div>

                    <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                      {project.description}
                    </p>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/5">
                      <div>
                        <div className="text-white font-semibold text-sm">{project.tvl}</div>
                        <div className="text-gray-500 text-xs">TVL</div>
                      </div>
                      <div>
                        <div className="text-white font-semibold text-sm">{project.users}</div>
                        <div className="text-gray-500 text-xs">Users</div>
                      </div>
                      <div>
                        <div className="text-green-400 font-semibold text-sm">{project.growth}</div>
                        <div className="text-gray-500 text-xs">Growth</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
