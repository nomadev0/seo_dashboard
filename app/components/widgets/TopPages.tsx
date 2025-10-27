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
import { Button } from "../ui/button";

const pages = [
  {
    url: "/blog/mejores-herramientas-seo-2025",
    clicks: 3245,
    impressions: 52400,
    ctr: 6.2,
    position: 2.8,
    status: "published",
    delta: 15.3,
  },
  {
    url: "/guia/optimizacion-contenido",
    clicks: 2876,
    impressions: 48200,
    ctr: 6.0,
    position: 3.5,
    status: "published",
    delta: 8.7,
  },
  {
    url: "/recursos/keywords-investigacion",
    clicks: 2543,
    impressions: 44100,
    ctr: 5.8,
    position: 4.2,
    status: "published",
    delta: -2.4,
  },
  {
    url: "/blog/backlinks-estrategia",
    clicks: 2198,
    impressions: 39800,
    ctr: 5.5,
    position: 5.1,
    status: "published",
    delta: 12.8,
  },
  {
    url: "/herramientas/auditoria-seo",
    clicks: 1987,
    impressions: 35600,
    ctr: 5.6,
    position: 4.8,
    status: "draft",
    delta: -5.2,
  },
];

const statusColors = {
  published: "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300",
  draft: "bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300",
};

export function TopPages() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>URL</TableHead>
            <TableHead className="text-right">Clicks</TableHead>
            <TableHead className="text-right">Impresiones</TableHead>
            <TableHead className="text-right">CTR</TableHead>
            <TableHead className="text-right">Posición</TableHead>
            <TableHead className="text-right">Estado</TableHead>
            <TableHead className="text-right">Cambio</TableHead>
            <TableHead></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {pages.map((page, index) => (
            <motion.tr
              key={page.url}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group hover:bg-[#F8FAFC] dark:hover:bg-[#111827] cursor-pointer transition-colors"
            >
              <TableCell>
                <div className="flex items-center gap-2 max-w-md">
                  <span className="truncate">{page.url}</span>
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                  >
                    <ExternalLink className="w-3 h-3 text-[#475569] dark:text-[#9CA3AF]" />
                  </motion.div>
                </div>
              </TableCell>
              <TableCell className="text-right">{page.clicks.toLocaleString()}</TableCell>
              <TableCell className="text-right">{page.impressions.toLocaleString()}</TableCell>
              <TableCell className="text-right">{page.ctr}%</TableCell>
              <TableCell className="text-right">
                <Badge variant="outline" className="bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                  {page.position}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <Badge variant="outline" className={statusColors[page.status as keyof typeof statusColors]}>
                  {page.status === "published" ? "Publicado" : "Borrador"}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className={`flex items-center justify-end gap-1 ${page.delta > 0 ? "text-green-600" : "text-red-600"}`}>
                  {page.delta > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  <span>{Math.abs(page.delta)}%</span>
                </div>
              </TableCell>
              <TableCell>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                >
                  <Button variant="ghost" size="sm">
                    Ver detalles
                  </Button>
                </motion.div>
              </TableCell>
            </motion.tr>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

