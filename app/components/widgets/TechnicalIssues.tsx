import { motion } from "framer-motion";
import { AlertCircle, Info, AlertTriangle } from "lucide-react";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

const issues = [
  { type: "Errores críticos", count: 3, severity: "high", color: "bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300", icon: AlertCircle },
  { type: "URLs sin indexar", count: 12, severity: "medium", color: "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300", icon: AlertTriangle },
  { type: "Meta descripciones faltantes", count: 28, severity: "low", color: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300", icon: Info },
  { type: "Imágenes sin alt", count: 45, severity: "low", color: "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300", icon: Info },
];

export function TechnicalIssues() {
  return (
    <div className="space-y-3">
      {issues.map((issue, index) => {
        const Icon = issue.icon;
        return (
          <motion.div
            key={issue.type}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-4 p-3 rounded-lg border border-[#E3E6EA] dark:border-[#2A3341] hover:border-[#6366F1] transition-colors cursor-pointer"
          >
            <div className={`p-2 rounded-lg ${issue.color}`}>
              <Icon className="w-4 h-4" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span>{issue.type}</span>
                <Badge variant="outline">{issue.count}</Badge>
              </div>
              <Progress 
                value={(issue.count / 50) * 100} 
                className="h-1.5"
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

