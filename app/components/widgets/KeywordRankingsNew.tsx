import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

const data = [
  { range: "1-10", count: 657, percentage: 53, color: "#FF6B2C" },
  { range: "11-20", count: 328, percentage: 26, color: "#FFB088" },
  { range: "21-50", count: 186, percentage: 15, color: "#FFD4BB" },
  { range: "51-100", count: 74, percentage: 6, color: "#FFE8DD" },
];

export function KeywordRankingsNew() {
  return (
    <div className="space-y-6">
      {/* Header with dropdown */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-[#475569] dark:text-[#9CA3AF]">
          Annual profile
        </div>
        <Select defaultValue="2025">
          <SelectTrigger className="w-24 h-8 text-sm">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2025">2025</SelectItem>
            <SelectItem value="2024">2024</SelectItem>
            <SelectItem value="2023">2023</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Concentric circles visualization */}
      <div className="relative flex items-center justify-center py-8">
        <svg width="240" height="240" className="relative">
          {/* Concentric circles */}
          {data.map((item, index) => {
            const radius = 110 - index * 26;
            const circumference = 2 * Math.PI * radius;
            
            return (
              <g key={item.range}>
                {/* Background circle */}
                <circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="24"
                />
                
                {/* Colored circle with animation */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r={radius}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="24"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    delay: index * 0.2,
                    duration: 1.5,
                    ease: "easeOut",
                  }}
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: "120px 120px",
                  }}
                />
              </g>
            );
          })}
          
          {/* Center text */}
          <text
            x="120"
            y="115"
            textAnchor="middle"
            className="text-xs fill-[#94A3B8] dark:fill-[#64748B]"
          >
            Total
          </text>
          <text
            x="120"
            y="135"
            textAnchor="middle"
            className="text-2xl fill-[#1F2937] dark:fill-white"
          >
            1.2M
          </text>
        </svg>

        {/* Floating labels */}
        {data.map((item, index) => {
          const angle = (index * 90 - 45) * (Math.PI / 180);
          const distance = 120 + (index * 5);
          const x = 120 + Math.cos(angle) * distance;
          const y = 120 + Math.sin(angle) * distance;
          
          return (
            <motion.div
              key={item.range}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.2 + 0.5 }}
              className="absolute text-xs bg-white dark:bg-[#1F2937] px-2 py-1 rounded shadow-sm border border-[#E3E6EA] dark:border-[#2A3341]"
              style={{
                left: `${x}px`,
                top: `${y}px`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <div className="text-[#475569] dark:text-[#9CA3AF] whitespace-nowrap">
                Pos. {item.range}
              </div>
              <div className="flex items-center gap-1" style={{ color: item.color }}>
                <span>{item.count}</span>
                <TrendingUp className="w-3 h-3" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-3">
        {data.map((item, index) => (
          <motion.div
            key={item.range}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 + 0.8 }}
            className="flex items-center gap-2 p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#111827]"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div className="flex-1">
              <div className="text-xs text-[#475569] dark:text-[#9CA3AF]">
                Pos. {item.range}
              </div>
              <div className="text-sm flex items-center gap-1">
                <span>{item.count}</span>
                <span className="text-xs text-[#94A3B8]">({item.percentage}%)</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

