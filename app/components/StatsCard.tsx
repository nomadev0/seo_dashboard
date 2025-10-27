import { motion } from "framer-motion";
import { LucideIcon, TrendingUp } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  color: string;
  index: number;
  change: number;
}

export function StatsCard({ label, value, icon: Icon, color, index, change }: StatsCardProps) {
  const percentage = Math.abs(change);
  const isPositive = change > 0;
  
  // Configuración del gauge (semicírculo)
  const radius = 35;
  const circumference = Math.PI * radius; // Solo la mitad del círculo
  const strokeWidth = 8;
  const progress = (percentage / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, type: "spring", stiffness: 200 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative overflow-hidden bg-white dark:bg-[#1F2937] border border-[#E3E6EA] dark:border-[#2A3341] rounded-xl p-5"
    >
      <div className="flex items-start gap-3 mb-4">
        <div 
          className="p-2.5 rounded-lg"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <div className="flex-1">
          <div className="text-sm text-[#475569] dark:text-[#9CA3AF]">
            {label}
          </div>
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div>
          <div className="text-xs text-[#94A3B8] dark:text-[#64748B] mb-1">
            This month
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 + 0.2 }}
            className="text-2xl"
          >
            {value}
          </motion.div>
        </div>

        {/* Gauge semicircular */}
        <div className="relative flex items-center justify-center">
          {/* Rayos decorativos */}
          <svg 
            width="90" 
            height="60" 
            className="absolute -top-2 -right-2 opacity-20"
            style={{ overflow: 'visible' }}
          >
            {[...Array(12)].map((_, i) => {
              const angle = (i * 15) - 90; // De -90 a 90 grados
              const radians = (angle * Math.PI) / 180;
              const x1 = 45 + Math.cos(radians) * 28;
              const y1 = 45 + Math.sin(radians) * 28;
              const x2 = 45 + Math.cos(radians) * 38;
              const y2 = 45 + Math.sin(radians) * 38;
              
              return (
                <motion.line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: i < (percentage / 100) * 12 ? 0.3 : 0.1 }}
                  transition={{ delay: index * 0.1 + 0.3 + i * 0.02 }}
                />
              );
            })}
          </svg>

          <svg width="80" height="50" className="relative">
            {/* Background arc */}
            <path
              d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth} ${radius + strokeWidth}`}
              fill="none"
              stroke="#E5E7EB"
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            {/* Progress arc */}
            <motion.path
              d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth} ${radius + strokeWidth}`}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: circumference - progress }}
              transition={{ delay: index * 0.1 + 0.3, duration: 1, ease: "easeOut" }}
            />
          </svg>

          {/* Porcentaje en el centro */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 + 0.5 }}
            className="absolute bottom-1 flex items-center gap-1"
            style={{ color }}
          >
            <span className="text-sm">{isPositive ? '+' : '-'}{percentage}%</span>
            <TrendingUp className="w-3 h-3" />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

