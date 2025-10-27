import { motion } from "framer-motion";
import { Lightbulb, Target, TrendingUp } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";

const gaps = [
  {
    topic: "SEO local para pequeños negocios",
    search_volume: 8900,
    difficulty: 42,
    opportunity: 88,
    competitors: 3,
    reason: "Alta demanda, baja competencia en tu nicho",
  },
  {
    topic: "Optimización de Core Web Vitals",
    search_volume: 6700,
    difficulty: 65,
    opportunity: 75,
    competitors: 5,
    reason: "Tus competidores principales tienen contenido aquí",
  },
  {
    topic: "SEO para e-commerce internacional",
    search_volume: 5200,
    difficulty: 58,
    opportunity: 82,
    competitors: 4,
    reason: "Gap significativo en tu estrategia de contenido",
  },
];

export function ContentGaps() {
  const getDifficultyColor = (difficulty: number) => {
    if (difficulty < 40) return "text-green-600";
    if (difficulty < 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getOpportunityColor = (opportunity: number) => {
    if (opportunity >= 80) return "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300";
    if (opportunity >= 60) return "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300";
    return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300";
  };

  return (
    <div className="space-y-4">
      {gaps.map((gap, index) => (
        <motion.div
          key={gap.topic}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.01 }}
          className="p-4 rounded-lg border border-[#E3E6EA] dark:border-[#2A3341] bg-gradient-to-br from-white via-[#F8FAFC] to-white dark:from-[#1F2937] dark:via-[#111827] dark:to-[#1F2937] hover:border-[#6366F1] transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg">
              <Lightbulb className="w-5 h-5 text-white" />
            </div>
            
            <div className="flex-1 space-y-3">
              <div>
                <h4 className="mb-1">{gap.topic}</h4>
                <p className="text-sm text-[#475569] dark:text-[#9CA3AF]">
                  {gap.reason}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <div className="flex items-center gap-1 text-xs text-[#475569] dark:text-[#9CA3AF] mb-1">
                    <Target className="w-3 h-3" />
                    Volumen búsqueda
                  </div>
                  <div className="text-sm">
                    {gap.search_volume.toLocaleString()}/mes
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#475569] dark:text-[#9CA3AF] mb-1">
                    Dificultad
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={gap.difficulty} className="h-1.5 flex-1" />
                    <span className={`text-sm ${getDifficultyColor(gap.difficulty)}`}>
                      {gap.difficulty}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-1 text-xs text-[#475569] dark:text-[#9CA3AF] mb-1">
                    <TrendingUp className="w-3 h-3" />
                    Competidores
                  </div>
                  <div className="text-sm">
                    {gap.competitors} de 5 cubiertos
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-[#E3E6EA] dark:border-[#2A3341]">
                <Badge variant="outline" className={getOpportunityColor(gap.opportunity)}>
                  Oportunidad: {gap.opportunity}%
                </Badge>
                <Button size="sm" className="bg-[#6366F1] hover:bg-[#5558E3] text-white">
                  Crear contenido
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

