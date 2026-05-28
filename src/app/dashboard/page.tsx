"use client";

import { motion } from "framer-motion";
import {
  Activity,
  TrendingUp,
  Clock,
  Server,
  Cpu,
  Gauge,
  ArrowUpRight,
  ArrowDownRight,
  CheckCircle2,
  Timer,
  Blocks,
  Wallet,
} from "lucide-react";
import AnimatedBackground from "@/components/AnimatedBackground";
import GlassCard from "@/components/GlassCard";
import SectionHeader from "@/components/SectionHeader";
import { dashboardStats, transactions, networkMetrics } from "@/lib/data";

export default function DashboardPage() {
  return (
    <>
      <AnimatedBackground />

      <section className="relative pt-32 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Network Dashboard"
            subtitle="Real-time overview of the AstaryaOPN network performance and analytics."
          />

          {/* Top Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <MetricCard icon={Activity} label="TPS" value={dashboardStats.tps} change="+15.3%" positive />
            <MetricCard icon={Clock} label="Block Time" value={dashboardStats.blockTime} change="-0.1s" positive />
            <MetricCard icon={Server} label="Validators" value={dashboardStats.validators.toString()} change="+4" positive />
            <MetricCard icon={Wallet} label="Active Addresses" value={dashboardStats.activeAddresses} change="+8.5%" positive />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <GlassCard hover={false}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Transactions Per Second</h3>
                <span className="text-green-400 text-sm flex items-center gap-1">
                  <ArrowUpRight size={14} />+15.3%
                </span>
              </div>
              <div className="h-48 flex items-end gap-1.5">
                {networkMetrics.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(metric.tps / 15000) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="flex-1 bg-gradient-to-t from-purple-600 to-purple-400 rounded-t-sm relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-700 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {metric.tps.toLocaleString()} TPS
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                {networkMetrics.map((metric) => (
                  <span key={metric.time}>{metric.time}</span>
                ))}
              </div>
            </GlassCard>

            <GlassCard hover={false}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-white font-semibold">Validator Growth</h3>
                <span className="text-green-400 text-sm flex items-center gap-1">
                  <ArrowUpRight size={14} />+4 this week
                </span>
              </div>
              <div className="h-48 flex items-end gap-1.5">
                {networkMetrics.map((metric, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${((metric.validators - 140) / 20) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    className="flex-1 bg-gradient-to-t from-blue-600 to-cyan-400 rounded-t-sm relative group"
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-700 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {metric.validators} validators
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="flex justify-between mt-2 text-xs text-gray-500">
                {networkMetrics.map((metric) => (
                  <span key={metric.time}>{metric.time}</span>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Network Status Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <StatusCard icon={Blocks} label="Total Transactions" value={dashboardStats.totalTx} />
            <StatusCard icon={TrendingUp} label="Total Value Locked" value={dashboardStats.tvl} />
            <StatusCard icon={Gauge} label="Gas Price" value={dashboardStats.gasPrice} />
            <StatusCard icon={Cpu} label="Network Uptime" value={dashboardStats.uptime} />
          </div>

          {/* Transaction Table */}
          <GlassCard hover={false} className="overflow-hidden p-0">
            <div className="p-6 border-b border-white/5">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <Timer size={18} className="text-purple-400" />
                  Recent Transactions
                </h3>
                <span className="text-xs text-gray-400">Auto-refreshing every 5s</span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">TX Hash</th>
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">From</th>
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">To</th>
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">Value</th>
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">Time</th>
                    <th className="text-left p-4 text-gray-400 text-xs font-medium uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {transactions.map((tx, index) => (
                    <motion.tr
                      key={tx.hash}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-white/5 transition-colors"
                    >
                      <td className="p-4"><span className="text-purple-300 font-mono text-sm">{tx.hash}</span></td>
                      <td className="p-4"><span className="text-gray-300 font-mono text-sm">{tx.from}</span></td>
                      <td className="p-4"><span className="text-gray-300 font-mono text-sm">{tx.to}</span></td>
                      <td className="p-4"><span className="text-white font-medium text-sm">{tx.value}</span></td>
                      <td className="p-4"><span className="text-gray-400 text-sm">{tx.time}</span></td>
                      <td className="p-4">
                        <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                          tx.status === "confirmed" ? "bg-green-500/20 text-green-400" : "bg-yellow-500/20 text-yellow-400"
                        }`}>
                          {tx.status === "confirmed" ? <CheckCircle2 size={10} /> : <Timer size={10} />}
                          {tx.status}
                        </span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </section>
    </>
  );
}

function MetricCard({ icon: Icon, label, value, change, positive }: {
  icon: React.ElementType; label: string; value: string; change: string; positive: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass p-4 hover:border-purple-500/30 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-2">
        <Icon size={18} className="text-purple-400" />
        <span className={`text-xs flex items-center gap-0.5 ${positive ? "text-green-400" : "text-red-400"}`}>
          {positive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {change}
        </span>
      </div>
      <div className="text-xl font-bold text-white">{value}</div>
      <div className="text-gray-400 text-xs mt-1">{label}</div>
    </motion.div>
  );
}

function StatusCard({ icon: Icon, label, value }: {
  icon: React.ElementType; label: string; value: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass p-4 text-center hover:border-purple-500/30 transition-all duration-300"
    >
      <Icon size={20} className="text-purple-400 mx-auto mb-2" />
      <div className="text-lg font-bold text-white">{value}</div>
      <div className="text-gray-400 text-xs mt-1">{label}</div>
    </motion.div>
  );
}
