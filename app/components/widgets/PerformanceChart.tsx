import { motion } from "framer-motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { ExternalLink } from "lucide-react";

const data = [
  { date: "1 Sep", luxury: 18, commercial: 12 },
  { date: "2 Sep", luxury: 22, commercial: 15 },
  { date: "3 Sep", luxury: 40, commercial: 36, highlighted: true },
  { date: "4 Sep", luxury: 30, commercial: 20 },
  { date: "5 Sep", luxury: 25, commercial: 18 },
  { date: "6 Sep", luxury: 23, commercial: 16 },
];

export function PerformanceChart() {
  const maxValue = 50;
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg">Property Type</h3>
        <div className="flex items-center gap-2">
          <Select defaultValue="monthly">
            <SelectTrigger className="w-28 h-9">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="weekly">Weekly</SelectItem>
              <SelectItem value="daily">Daily</SelectItem>
            </SelectContent>
          </Select>
          <button className="p-2 hover:bg-[#F8FAFC] dark:hover:bg-[#111827] rounded-lg transition-colors">
            <ExternalLink className="w-4 h-4 text-[#475569] dark:text-[#9CA3AF]" />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="relative h-64 pt-4">
        {/* Horizontal grid lines */}
        <div className="absolute inset-0 flex flex-col justify-between">
          {[50, 40, 30, 20, 10, 0].map((value) => (
            <div key={value} className="flex items-center">
              <span className="text-xs text-[#94A3B8] dark:text-[#64748B] w-8">
                {value}
              </span>
              <div className="flex-1 h-px border-t border-dashed border-[#E5E7EB] dark:border-[#374151] ml-2" />
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="absolute inset-0 flex items-end justify-around pl-10 pr-2">
          {data.map((item, index) => {
            const luxuryHeight = (item.luxury / maxValue) * 100;
            const commercialHeight = (item.commercial / maxValue) * 100;
            
            return (
              <div key={item.date} className="flex flex-col items-center gap-2 flex-1 max-w-[60px]">
                {/* Bars container */}
                <div className="w-full flex gap-1 items-end h-56">
                  {/* Commercial bar (with stripes) */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${commercialHeight}%` }}
                    transition={{ delay: index * 0.1, duration: 0.6, ease: "easeOut" }}
                    className="flex-1 rounded-t-full relative overflow-hidden bg-[#FFE8DD] dark:bg-[#4B2E24]"
                    style={{
                      backgroundImage: `repeating-linear-gradient(
                        45deg,
                        transparent,
                        transparent 4px,
                        rgba(255, 255, 255, 0.3) 4px,
                        rgba(255, 255, 255, 0.3) 8px
                      )`,
                    }}
                  />
                  
                  {/* Luxury bar */}
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${luxuryHeight}%` }}
                    transition={{ delay: index * 0.1 + 0.1, duration: 0.6, ease: "easeOut" }}
                    className={`flex-1 rounded-t-full relative ${
                      item.highlighted
                        ? "bg-gradient-to-t from-[#FF6B2C] to-[#FF8A5C]"
                        : "bg-[#FFDCC8] dark:bg-[#5A3A2A]"
                    }`}
                  />
                </div>
                
                {/* Date label */}
                <div className="text-xs text-[#475569] dark:text-[#9CA3AF] whitespace-nowrap">
                  {item.date}
                </div>

                {/* Tooltip on hover for highlighted item */}
                {item.highlighted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.8 }}
                    className="absolute bg-white dark:bg-[#1F2937] border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg p-2 shadow-lg -top-16 z-10"
                  >
                    <div className="text-xs font-medium mb-1">{item.date} 2025</div>
                    <div className="flex items-center gap-2 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#FF6B2C]" />
                        <span>{item.luxury} Luxury</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <div className="flex items-center gap-1">
                        <div className="w-2 h-2 rounded-full bg-[#FFE8DD]" />
                        <span>{item.commercial} Commercial</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF6B2C]" />
          <span className="text-sm text-[#475569] dark:text-[#9CA3AF]">Luxury</span>
        </div>
        <div className="flex items-center gap-2">
          <div 
            className="w-3 h-3 rounded-full bg-[#FFE8DD]"
            style={{
              backgroundImage: `repeating-linear-gradient(
                45deg,
                transparent,
                transparent 2px,
                rgba(255, 255, 255, 0.5) 2px,
                rgba(255, 255, 255, 0.5) 4px
              )`,
            }}
          />
          <span className="text-sm text-[#475569] dark:text-[#9CA3AF]">Commercial</span>
        </div>
      </div>
    </div>
  );
}

