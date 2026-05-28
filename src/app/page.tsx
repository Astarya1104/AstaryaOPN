"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Zap,
  Shield,
  Globe,
  Layers,
  TrendingUp,
  Users,
  Activity,
  Database,
} from "lucide-react";
import Link from "next/link";
import AnimatedBackground from "@/components/AnimatedBackground";
import ParticleField from "@/components/ParticleField";
import GlowButton from "@/components/GlowButton";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import StatsCard from "@/components/StatsCard";

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "12,000+ TPS with sub-second finality. Built for the next generation of Web3 applications.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "Multi-layer security with formal verification and real-time threat monitoring.",
  },
  {
    icon: Globe,
    title: "Cross-Chain Native",
    description:
      "Seamless interoperability with 12+ blockchains through our native bridge protocol.",
  },
  {
    icon: Layers,
    title: "Modular Architecture",
    description:
      "Composable building blocks for DeFi, AI, Gaming, and Infrastructure.",
  },
];

const stats = [
  { icon: TrendingUp, value: "$4.7B", label: "Total Value Locked", trend: "+12.3% this week" },
  { icon: Users, value: "1.2M", label: "Active Addresses", trend: "+8.5% this month" },
  { icon: Activity, value: "12,847", label: "Transactions/Second", trend: "Peak: 18,200" },
  { icon: Database, value: "156", label: "Active Validators", trend: "99.99% uptime" },
];

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
        <ParticleField count={40} />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-sm border-purple-500/20 mb-8"
            >
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-gray-300">
                Mainnet Live &mdash; 156 Validators Active
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span className="text-white">The Modern Gateway to</span>
              <br />
              <span className="text-gradient">Next-Gen Web3</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
              AstaryaOPN is the high-performance ecosystem powering DeFi, AI,
              Infrastructure, and Gaming applications. Build the future of
              decentralized technology with unmatched speed and security.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/ecosystem">
                <GlowButton size="lg">
                  Explore Ecosystem <ArrowRight size={18} />
                </GlowButton>
              </Link>
              <Link href="/docs">
                <GlowButton variant="secondary" size="lg">
                  Read Documentation
                </GlowButton>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
          >
            {stats.map((stat, index) => (
              <StatsCard
                key={stat.label}
                icon={stat.icon}
                value={stat.value}
                label={stat.label}
                trend={stat.trend}
                delay={index * 0.1}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Built for Performance"
            subtitle="Everything you need to build, deploy, and scale decentralized applications on the fastest Web3 infrastructure."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <GlassCard key={feature.title} delay={index * 0.1}>
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20">
                    <feature.icon className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Live Network Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Live Network Activity"
            subtitle="Real-time metrics from the AstaryaOPN network."
          />

          <GlassCard hover={false} className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white font-medium">Transactions Per Second</h4>
                  <span className="text-green-400 text-sm font-medium">+15.3%</span>
                </div>
                <div className="h-48 flex items-end gap-1">
                  {Array.from({ length: 24 }, (_, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${30 + Math.random() * 70}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                      className="flex-1 bg-gradient-to-t from-purple-600/50 to-blue-500/50 rounded-t-sm"
                    />
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="text-white font-medium mb-4">Network Status</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-400 text-sm">Block Time</span>
                    <span className="text-white font-medium">0.4s</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-400 text-sm">Gas Price</span>
                    <span className="text-white font-medium">0.001 OPN</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-400 text-sm">Epoch</span>
                    <span className="text-white font-medium">#47,823</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                    <span className="text-gray-400 text-sm">Finality</span>
                    <span className="text-green-400 font-medium">Instant</span>
                  </div>
                </div>
              </div>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-12 neon-border"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build?
            </h2>
            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
              Join the ecosystem of builders creating the next generation of
              decentralized applications on AstaryaOPN.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/builders">
                <GlowButton size="lg">
                  Join Builders <ArrowRight size={18} />
                </GlowButton>
              </Link>
              <Link href="/dashboard">
                <GlowButton variant="outline" size="lg">
                  View Dashboard
                </GlowButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
