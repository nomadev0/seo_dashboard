import { motion } from "framer-motion";
import { Target, TrendingUp } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const quickWins = [
  {
    query: "herramientas seo gratis 2025",
    currentPosition: 11,
    potentialClicks: 450,
    impact: "high",
    difficulty: "easy",
  },
  {
    query: "analisis de palabras clave",
    currentPosition: 12,
    potentialClicks: 380,
    impact: "high",
    difficulty: "medium",
  },
  {
    query: "como mejorar seo",
    currentPosition: 13,
    potentialClicks: 320,
    impact: "medium",
    difficulty: "easy",
  },
  {
    query: "backlinks de calidad",
    currentPosition: 14,
    potentialClicks: 280,
    impact: "medium",
    difficulty: "medium",
  },
];

export function QuickWins() {
  const getImpactColor = (impact: string) => {
    if (impact === "high") return "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300";
    if (impact === "medium") return "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300";
    return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300";
  };

  return (
    <div className="space-y-3">
      {quickWins.map((item, index) => (
        <motion.div
          key={item.query}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="p-4 rounded-lg border border-[#E3E6EA] dark:border-[#2A3341] bg-gradient-to-r from-[#F8FAFC] to-white dark:from-[#111827] dark:to-[#1F2937] hover:border-[#6366F1] transition-all cursor-pointer"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-4 h-4 text-[#6366F1]" />
                <span className="flex-1">{item.query}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#475569] dark:text-[#9CA3AF]">
                <div className="flex items-center gap-1">
                  <span>Posición actual:</span>
                  <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950">
                    #{item.currentPosition}
                  </Badge>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span>+{item.potentialClicks} clicks potenciales</span>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <Badge className={getImpactColor(item.impact)}>
                Impacto {item.impact === "high" ? "alto" : "medio"}
              </Badge>
              <Button variant="outline" size="sm">
                Optimizar
              </Button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

