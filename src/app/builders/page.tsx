"use client";

import { motion } from "framer-motion";
import {
  Trophy,
  Star,
  GitBranch,
  MessageSquare,
  ArrowRight,
  Clock,
  Code2,
  Users,
  Activity,
} from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";
import GlowButton from "@/components/GlowButton";
import SectionHeader from "@/components/SectionHeader";
import { builders, activityFeed } from "@/lib/data";

export default function BuildersPage() {
  return (
    <>
      <AnimatedBackground />

      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Builder Community"
            subtitle="Meet the talented builders shaping the AstaryaOPN ecosystem. Contribute, earn reputation, and build the future."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Leaderboard */}
            <div className="lg:col-span-2">
              <GlassCard hover={false} className="p-0 overflow-hidden">
                <div className="p-6 border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <Trophy className="w-5 h-5 text-yellow-400" />
                    <h3 className="text-lg font-semibold text-white">
                      Top Builders Leaderboard
                    </h3>
                  </div>
                </div>

                <div className="divide-y divide-white/5">
                  {builders.map((builder, index) => (
                    <motion.div
                      key={builder.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="flex items-center gap-4 p-4 hover:bg-white/5 transition-colors"
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        index === 0
                          ? "bg-yellow-500/20 text-yellow-400"
                          : index === 1
                          ? "bg-gray-300/20 text-gray-300"
                          : index === 2
                          ? "bg-orange-500/20 text-orange-400"
                          : "bg-white/5 text-gray-400"
                      }`}>
                        {index + 1}
                      </div>

                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-sm font-bold">
                        {builder.avatar}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="text-white font-medium text-sm truncate">{builder.name}</div>
                        <div className="text-gray-400 text-xs">{builder.role}</div>
                      </div>

                      <div className="hidden sm:flex items-center gap-4 text-xs">
                        <div className="text-center">
                          <div className="text-white font-medium">{builder.projects}</div>
                          <div className="text-gray-500">Projects</div>
                        </div>
                        <div className="text-center">
                          <div className="text-white font-medium">{builder.contributions}</div>
                          <div className="text-gray-500">Commits</div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-yellow-400" />
                        <span className="text-white text-sm font-medium">{builder.reputation}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Activity Feed */}
            <div className="space-y-6">
              <GlassCard hover={false}>
                <div className="flex items-center gap-3 mb-4">
                  <Activity className="w-5 h-5 text-purple-400" />
                  <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                </div>
                <div className="space-y-4">
                  {activityFeed.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 p-3 rounded-lg bg-white/5">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <GitBranch size={14} className="text-purple-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm text-gray-300 leading-relaxed">
                          <span className="text-white font-medium">{activity.user}</span>{" "}
                          {activity.action}{" "}
                          <span className="text-purple-300">{activity.target}</span>
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <Clock size={10} className="text-gray-500" />
                          <span className="text-gray-500 text-xs">{activity.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <h4 className="text-white font-medium mb-4">Community Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-purple-400" />
                      <span className="text-gray-400 text-sm">Active Builders</span>
                    </div>
                    <span className="text-white font-medium">2,847</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <Code2 size={14} className="text-blue-400" />
                      <span className="text-gray-400 text-sm">Commits/Week</span>
                    </div>
                    <span className="text-white font-medium">14,523</span>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div className="flex items-center gap-2">
                      <MessageSquare size={14} className="text-cyan-400" />
                      <span className="text-gray-400 text-sm">Forum Posts</span>
                    </div>
                    <span className="text-white font-medium">892</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Submission Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16"
          >
            <GlassCard hover={false} glow className="text-center p-12">
              <Code2 className="w-12 h-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white mb-3">Submit Your Project</h3>
              <p className="text-gray-400 max-w-lg mx-auto mb-6">
                Building on AstaryaOPN? Submit your project to be featured in
                the ecosystem and connect with other builders.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <GlowButton>
                  Submit Project <ArrowRight size={16} />
                </GlowButton>
                <GlowButton variant="outline">Apply for Grant</GlowButton>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>
    </>
  );
}
