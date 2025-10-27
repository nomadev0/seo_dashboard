import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Crown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

const competitors = [
  {
    domain: "ejemplo.com",
    isYou: true,
    keywords: 1245,
    traffic: 24437,
    visibility: 45.8,
    da: 68,
    delta: 12.5,
  },
  {
    domain: "competitor-a.com",
    isYou: false,
    keywords: 1586,
    traffic: 32150,
    visibility: 58.2,
    da: 72,
    delta: 8.3,
  },
  {
    domain: "competitor-b.com",
    isYou: false,
    keywords: 1420,
    traffic: 28900,
    visibility: 52.4,
    da: 70,
    delta: -3.2,
  },
  {
    domain: "competitor-c.com",
    isYou: false,
    keywords: 1134,
    traffic: 21800,
    visibility: 42.1,
    da: 65,
    delta: 5.7,
  },
];

export function Competitors() {
  const maxTraffic = Math.max(...competitors.map(c => c.traffic));

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Dominio</TableHead>
            <TableHead className="text-right">Keywords</TableHead>
            <TableHead className="text-right">Tráfico</TableHead>
            <TableHead>Visibilidad</TableHead>
            <TableHead className="text-right">DA</TableHead>
            <TableHead className="text-right">Tendencia</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {competitors.map((competitor, index) => (
            <motion.tr
              key={competitor.domain}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`group hover:bg-[#F8FAFC] dark:hover:bg-[#111827] cursor-pointer transition-colors ${
                competitor.isYou ? "bg-blue-50/50 dark:bg-blue-950/20" : ""
              }`}
            >
              <TableCell>
                <div className="flex items-center gap-2">
                  {index === 1 && (
                    <Crown className="w-4 h-4 text-yellow-500" />
                  )}
                  <span className={competitor.isYou ? "" : ""}>
                    {competitor.domain}
                  </span>
                  {competitor.isYou && (
                    <Badge variant="outline" className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300">
                      Tú
                    </Badge>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <span>{competitor.keywords.toLocaleString()}</span>
                  <Badge variant="outline" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="space-y-1">
                  <div>{competitor.traffic.toLocaleString()}/mes</div>
                  <Progress 
                    value={(competitor.traffic / maxTraffic) * 100} 
                    className="h-1.5 w-20 ml-auto"
                  />
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <div className="flex-1">
                    <Progress value={competitor.visibility} className="h-2" />
                  </div>
                  <span className="text-sm">{competitor.visibility}%</span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <Badge
                  variant="outline"
                  className={
                    competitor.da >= 70
                      ? "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300"
                      : "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300"
                  }
                >
                  {competitor.da}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className={`flex items-center justify-end gap-1 ${competitor.delta > 0 ? "text-green-600" : "text-red-600"}`}>
                  {competitor.delta > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{Math.abs(competitor.delta)}%</span>
                </div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

