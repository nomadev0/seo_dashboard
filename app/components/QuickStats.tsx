import { motion } from "framer-motion";
import { StatsCard } from "./StatsCard";
import { Database, Zap, Clock, CheckCircle } from "lucide-react";

export function QuickStats() {
  const stats = [
    {
      label: "Total Keywords",
      value: "1,245",
      icon: Database,
      color: "#FF6B2C",
      change: 12,
    },
    {
      label: "Avg. Load Time",
      value: "1.2s",
      icon: Zap,
      color: "#1F2937",
      change: 15,
    },
    {
      label: "Last Crawl",
      value: "2h ago",
      icon: Clock,
      color: "#06B6D4",
      change: 8,
    },
    {
      label: "Health Score",
      value: "92/100",
      icon: CheckCircle,
      color: "#EF4444",
      change: 40,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
    >
      {stats.map((stat, index) => (
        <StatsCard key={stat.label} {...stat} index={index} />
      ))}
    </motion.div>
  );
}

