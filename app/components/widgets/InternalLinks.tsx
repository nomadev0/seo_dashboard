import { motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const suggestions = [
  {
    from: "/blog/seo-basico",
    to: "/blog/mejores-herramientas-seo-2025",
    anchor: "herramientas SEO avanzadas",
    impact: "high",
    relevance: 95,
  },
  {
    from: "/guia/keywords",
    to: "/recursos/keywords-investigacion",
    anchor: "investigación de palabras clave",
    impact: "high",
    relevance: 92,
  },
  {
    from: "/blog/contenido-seo",
    to: "/guia/optimizacion-contenido",
    anchor: "optimizar tu contenido",
    impact: "medium",
    relevance: 88,
  },
  {
    from: "/blog/link-building",
    to: "/blog/backlinks-estrategia",
    anchor: "estrategias de backlinks",
    impact: "medium",
    relevance: 85,
  },
];

export function InternalLinks() {
  const getImpactColor = (impact: string) => {
    if (impact === "high") return "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300";
    if (impact === "medium") return "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300";
    return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300";
  };

  return (
    <div className="space-y-3">
      {suggestions.map((suggestion, index) => (
        <motion.div
          key={`${suggestion.from}-${suggestion.to}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.01 }}
          className="p-4 rounded-lg border border-[#E3E6EA] dark:border-[#2A3341] bg-gradient-to-r from-white to-[#F8FAFC] dark:from-[#1F2937] dark:to-[#111827] hover:border-[#6366F1] transition-all"
        >
          <div className="flex items-start gap-4">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getImpactColor(suggestion.impact)}>
                  Impacto {suggestion.impact === "high" ? "alto" : "medio"}
                </Badge>
                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950">
                  {suggestion.relevance}% relevante
                </Badge>
              </div>
              
              <div className="flex items-center gap-2 text-sm">
                <div className="flex-1">
                  <div className="text-[#475569] dark:text-[#9CA3AF] text-xs mb-1">Desde:</div>
                  <div className="truncate">{suggestion.from}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6366F1] shrink-0" />
                <div className="flex-1">
                  <div className="text-[#475569] dark:text-[#9CA3AF] text-xs mb-1">Hacia:</div>
                  <div className="truncate">{suggestion.to}</div>
                </div>
              </div>
              
              <div className="text-sm">
                <span className="text-[#475569] dark:text-[#9CA3AF]">Anchor text sugerido: </span>
                <span className="text-[#6366F1]">"{suggestion.anchor}"</span>
              </div>
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="sm" className="bg-[#6366F1] hover:bg-[#5558E3] text-white gap-2">
                <Plus className="w-4 h-4" />
                Añadir
              </Button>
            </motion.div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

