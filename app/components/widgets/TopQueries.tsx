import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";

const queries = [
  { query: "seo herramientas", clicks: 1243, impressions: 23400, ctr: 5.3, position: 3.2, delta: 12.5 },
  { query: "analisis keywords", clicks: 987, impressions: 19800, ctr: 5.0, position: 4.1, delta: -3.2 },
  { query: "optimizar seo", clicks: 876, impressions: 17600, ctr: 5.0, position: 5.3, delta: 8.7 },
  { query: "posicionamiento web", clicks: 745, impressions: 15200, ctr: 4.9, position: 6.8, delta: 15.2 },
  { query: "backlinks gratis", clicks: 654, impressions: 13100, ctr: 5.0, position: 7.2, delta: -5.8 },
  { query: "auditoria seo", clicks: 543, impressions: 11500, ctr: 4.7, position: 8.9, delta: 4.3 },
];

export function TopQueries() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Query</TableHead>
            <TableHead className="text-right">Clicks</TableHead>
            <TableHead className="text-right">Impresiones</TableHead>
            <TableHead className="text-right">CTR</TableHead>
            <TableHead className="text-right">Posición</TableHead>
            <TableHead className="text-right">Cambio</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {queries.map((item, index) => (
            <motion.tr
              key={item.query}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group hover:bg-[#F8FAFC] dark:hover:bg-[#111827] cursor-pointer transition-colors"
            >
              <TableCell>
                <div className="max-w-xs truncate">{item.query}</div>
              </TableCell>
              <TableCell className="text-right">{item.clicks.toLocaleString()}</TableCell>
              <TableCell className="text-right">{item.impressions.toLocaleString()}</TableCell>
              <TableCell className="text-right">{item.ctr}%</TableCell>
              <TableCell className="text-right">
                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {item.position}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className={`flex items-center justify-end gap-1 ${item.delta > 0 ? "text-green-600" : "text-red-600"}`}>
                  {item.delta > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{Math.abs(item.delta)}%</span>
                </div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

