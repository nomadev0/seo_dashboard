import { motion } from "framer-motion";
import { ExternalLink, TrendingUp, TrendingDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";

const backlinks = [
  {
    source: "techcrunch.com",
    targetUrl: "/blog/mejores-herramientas-seo-2025",
    anchor: "SEO tools 2025",
    da: 94,
    traffic: 2500,
    type: "dofollow",
    delta: 12,
  },
  {
    source: "searchenginejournal.com",
    targetUrl: "/guia/optimizacion-contenido",
    anchor: "content optimization guide",
    da: 89,
    traffic: 1800,
    type: "dofollow",
    delta: 8,
  },
  {
    source: "moz.com",
    targetUrl: "/recursos/keywords-investigacion",
    anchor: "keyword research",
    da: 92,
    traffic: 2200,
    type: "dofollow",
    delta: -3,
  },
  {
    source: "hubspot.com",
    targetUrl: "/blog/backlinks-estrategia",
    anchor: "backlink strategy",
    da: 90,
    traffic: 1950,
    type: "nofollow",
    delta: 15,
  },
  {
    source: "semrush.com",
    targetUrl: "/herramientas/auditoria-seo",
    anchor: "SEO audit",
    da: 88,
    traffic: 1600,
    type: "dofollow",
    delta: 5,
  },
];

export function Backlinks() {
  const getDAColor = (da: number) => {
    if (da >= 90) return "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300";
    if (da >= 70) return "bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300";
    return "bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300";
  };

  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Dominio origen</TableHead>
            <TableHead>URL destino</TableHead>
            <TableHead>Anchor text</TableHead>
            <TableHead className="text-right">DA</TableHead>
            <TableHead className="text-right">Tráfico est.</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Tendencia</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {backlinks.map((link, index) => (
            <motion.tr
              key={`${link.source}-${index}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group hover:bg-[#F8FAFC] dark:hover:bg-[#111827] cursor-pointer transition-colors"
            >
              <TableCell>
                <div className="flex items-center gap-2">
                  <span>{link.source}</span>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <ExternalLink className="w-3 h-3 text-[#475569] dark:text-[#9CA3AF]" />
                  </motion.div>
                </div>
              </TableCell>
              <TableCell>
                <div className="max-w-xs truncate text-[#475569] dark:text-[#9CA3AF]">
                  {link.targetUrl}
                </div>
              </TableCell>
              <TableCell>
                <span className="text-[#6366F1]">{link.anchor}</span>
              </TableCell>
              <TableCell className="text-right">
                <Badge variant="outline" className={getDAColor(link.da)}>
                  {link.da}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                {link.traffic.toLocaleString()}/mes
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={
                    link.type === "dofollow"
                      ? "bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                  }
                >
                  {link.type}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className={`flex items-center justify-end gap-1 ${link.delta > 0 ? "text-green-600" : "text-red-600"}`}>
                  {link.delta > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{Math.abs(link.delta)}%</span>
                </div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

