"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Book,
  Code2,
  Rocket,
  ChevronRight,
  Search,
  ExternalLink,
  FileText,
  Terminal,
  Layers,
  Zap,
} from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";
import GlowButton from "@/components/GlowButton";
import { docsSections } from "@/lib/data";

const onboardingCards = [
  {
    icon: Rocket,
    title: "Quick Start",
    description: "Get up and running with AstaryaOPN in under 5 minutes.",
    color: "purple",
  },
  {
    icon: Code2,
    title: "Build Your First App",
    description: "Deploy your first smart contract on the network.",
    color: "blue",
  },
  {
    icon: Layers,
    title: "Architecture",
    description: "Understand the modular architecture and consensus layer.",
    color: "cyan",
  },
  {
    icon: Zap,
    title: "Performance Guide",
    description: "Optimize your dApp for maximum throughput and low latency.",
    color: "pink",
  },
];

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [searchQuery, setSearchQuery] = useState("");

  const activeDoc = docsSections.find((s) => s.id === activeSection);

  return (
    <>
      <AnimatedBackground />

      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gradient mb-4">
              Documentation
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
              Everything you need to build on AstaryaOPN. From getting started to advanced guides.
            </p>

            <div className="max-w-xl mx-auto relative">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search documentation..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/25 transition-all"
              />
            </div>
          </motion.div>

          {/* Onboarding Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {onboardingCards.map((card, index) => (
              <GlassCard key={card.title} delay={index * 0.1}>
                <div className={`p-3 rounded-xl mb-3 inline-block ${
                  card.color === "purple" ? "bg-purple-500/10 border border-purple-500/20"
                  : card.color === "blue" ? "bg-blue-500/10 border border-blue-500/20"
                  : card.color === "cyan" ? "bg-cyan-500/10 border border-cyan-500/20"
                  : "bg-pink-500/10 border border-pink-500/20"
                }`}>
                  <card.icon size={20} className={
                    card.color === "purple" ? "text-purple-400"
                    : card.color === "blue" ? "text-blue-400"
                    : card.color === "cyan" ? "text-cyan-400"
                    : "text-pink-400"
                  } />
                </div>
                <h3 className="text-white font-semibold mb-1">{card.title}</h3>
                <p className="text-gray-400 text-sm">{card.description}</p>
              </GlassCard>
            ))}
          </div>

          {/* Main Docs Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1">
              <GlassCard hover={false} className="sticky top-24 p-4">
                <nav className="space-y-1">
                  {docsSections.map((section) => (
                    <div key={section.id}>
                      <button
                        onClick={() => setActiveSection(section.id)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                          activeSection === section.id
                            ? "bg-purple-500/20 text-white border border-purple-500/30"
                            : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {section.title}
                      </button>
                      {activeSection === section.id && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="ml-4 mt-1 space-y-0.5"
                        >
                          {section.items.map((item) => (
                            <button
                              key={item.slug}
                              className="w-full text-left px-3 py-1.5 rounded text-xs text-gray-400 hover:text-purple-300 transition-colors"
                            >
                              {item.title}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </div>
                  ))}
                </nav>
              </GlassCard>
            </div>

            {/* Content */}
            <div className="lg:col-span-3">
              <GlassCard hover={false} className="p-8">
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                  <Book size={14} />
                  <span>Docs</span>
                  <ChevronRight size={14} />
                  <span className="text-purple-300">{activeDoc?.title}</span>
                </div>

                <h2 className="text-2xl font-bold text-white mb-6">{activeDoc?.title}</h2>

                <div className="space-y-6">
                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <p className="text-sm text-purple-200">
                      <strong>Note:</strong> This documentation covers the latest version of AstaryaOPN (v2.1). For legacy documentation, see the archive.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Overview</h3>
                    <p className="text-gray-400 leading-relaxed">
                      AstaryaOPN is a high-performance Layer 1 blockchain designed for scalable decentralized applications. With support for 12,000+ transactions per second and sub-second finality, it provides the infrastructure needed for DeFi, AI, Gaming, and Enterprise use cases.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">Quick Installation</h3>
                    <div className="relative rounded-xl overflow-hidden">
                      <div className="flex items-center gap-2 px-4 py-2 bg-dark-700 border-b border-white/5">
                        <Terminal size={14} className="text-gray-400" />
                        <span className="text-xs text-gray-400">Terminal</span>
                      </div>
                      <pre className="p-4 bg-dark-800 text-sm overflow-x-auto">
                        <code className="text-green-300">
{`# Install the AstaryaOPN CLI
npm install -g @astarya/cli

# Initialize a new project
astarya init my-dapp

# Start local development node
astarya dev`}
                        </code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-white mb-3">In This Section</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {activeDoc?.items.map((item) => (
                        <button
                          key={item.slug}
                          className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10 hover:border-purple-500/30 hover:bg-white/10 transition-all text-left group"
                        >
                          <FileText size={16} className="text-gray-400 group-hover:text-purple-400 transition-colors" />
                          <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{item.title}</span>
                          <ExternalLink size={12} className="ml-auto text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 mt-8">
                    <h4 className="text-white font-semibold mb-2">Need Help?</h4>
                    <p className="text-gray-400 text-sm mb-4">
                      Join our developer community for support, discussions, and updates.
                    </p>
                    <GlowButton size="sm" variant="outline">
                      Join Discord <ExternalLink size={14} />
                    </GlowButton>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
