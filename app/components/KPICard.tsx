import { motion } from "framer-motion";
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface KPICardProps {
  title: string;
  value: string | number;
  delta: number;
  deltaType: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  tooltip?: string;
  index: number;
}

export function KPICard({
  title,
  value,
  delta,
  deltaType,
  icon: Icon,
  tooltip,
  index,
}: KPICardProps) {
  const getDeltaColor = () => {
    if (deltaType === "positive") return "text-green-600 dark:text-green-400";
    if (deltaType === "negative") return "text-red-600 dark:text-red-400";
    return "text-[#475569] dark:text-[#9CA3AF]";
  };

  return (
    <TooltipProvider>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        whileHover={{ y: -2, transition: { duration: 0.2 } }}
        className="bg-white dark:bg-[#1F2937] border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md"
      >
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4 text-[#6366F1]" />
                  <span className="text-[#475569] dark:text-[#9CA3AF]">{title}</span>
                </div>
              </TooltipTrigger>
              {tooltip && (
                <TooltipContent>
                  <p className="max-w-xs">{tooltip}</p>
                </TooltipContent>
              )}
            </Tooltip>
            <div className="mb-1">
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.05 + 0.2 }}
              >
                {value}
              </motion.span>
            </div>
            <div className={`flex items-center gap-1 ${getDeltaColor()}`}>
              {deltaType === "positive" && <TrendingUp className="w-3 h-3" />}
              {deltaType === "negative" && <TrendingDown className="w-3 h-3" />}
              <span className="text-sm">
                {delta > 0 ? "+" : ""}
                {delta}%
              </span>
              <span className="text-xs text-[#475569] dark:text-[#9CA3AF]">vs periodo anterior</span>
            </div>
          </div>
        </div>
      </motion.div>
    </TooltipProvider>
  );
}

