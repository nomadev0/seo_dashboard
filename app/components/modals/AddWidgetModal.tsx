import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BarChart3, Table2, Target, AlertCircle, Link2, Users, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";

interface AddWidgetModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddWidget: (widgetType: string) => void;
}

const widgets = [
  {
    id: "gsc-overview",
    name: "GSC Overview",
    description: "Visión general de rendimiento con métricas clave",
    category: "performance",
    icon: BarChart3,
    type: "Chart",
    requires: "GSC",
  },
  {
    id: "keyword-rankings",
    name: "Keyword Rankings",
    description: "Distribución de keywords por rango de posición",
    category: "performance",
    icon: BarChart3,
    type: "Chart",
    requires: "GSC",
  },
  {
    id: "performance-chart",
    name: "Performance Chart",
    description: "Gráfico de rendimiento comparativo por tipo",
    category: "performance",
    icon: BarChart3,
    type: "Chart",
    requires: "GSC",
  },
  {
    id: "top-queries",
    name: "Top Queries",
    description: "Tabla de queries con mejor rendimiento",
    category: "keywords",
    icon: Table2,
    type: "Table",
    requires: "GSC",
  },
  {
    id: "top-pages",
    name: "Top Pages",
    description: "Páginas con más tráfico orgánico",
    category: "pages",
    icon: FileText,
    type: "Table",
    requires: "GSC",
  },
  {
    id: "quick-wins",
    name: "Quick Wins (Near Top 10)",
    description: "Oportunidades de mejora rápida",
    category: "keywords",
    icon: Target,
    type: "List",
    requires: "GSC",
  },
  {
    id: "technical-issues",
    name: "Technical Issues",
    description: "Problemas técnicos detectados",
    category: "technical",
    icon: AlertCircle,
    type: "List",
    requires: "CSV",
  },
  {
    id: "internal-links",
    name: "Internal Links Suggestions",
    description: "Sugerencias de enlaces internos",
    category: "links",
    icon: Link2,
    type: "List",
    requires: "GSC",
  },
  {
    id: "backlinks",
    name: "Backlinks",
    description: "Análisis de enlaces entrantes",
    category: "links",
    icon: Link2,
    type: "Table",
    requires: "CSV",
  },
  {
    id: "performance-donut",
    name: "Performance by Position",
    description: "Distribución de keywords por posición",
    category: "performance",
    icon: BarChart3,
    type: "Chart",
    requires: "GSC",
  },
  {
    id: "competitors",
    name: "Competitors Overview",
    description: "Comparación con competidores",
    category: "competitors",
    icon: Users,
    type: "Table",
    requires: "CSV",
  },
  {
    id: "content-gaps",
    name: "Content Gaps",
    description: "Oportunidades de contenido sin cubrir",
    category: "keywords",
    icon: Target,
    type: "List",
    requires: "GSC",
  },
];

export function AddWidgetModal({ open, onOpenChange, onAddWidget }: AddWidgetModalProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredWidgets = widgets.filter((widget) => {
    const matchesSearch =
      widget.name.toLowerCase().includes(search.toLowerCase()) ||
      widget.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || widget.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Añadir Widget</DialogTitle>
          <DialogDescription>
            Selecciona un widget para añadir a tu dashboard
          </DialogDescription>
        </DialogHeader>

        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569]" />
          <Input
            placeholder="Buscar widgets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>

        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="all">Todos</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="keywords">Keywords</TabsTrigger>
            <TabsTrigger value="pages">Páginas</TabsTrigger>
            <TabsTrigger value="technical">Técnico</TabsTrigger>
            <TabsTrigger value="links">Enlaces</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="flex-1 overflow-y-auto mt-4">
            <div className="grid grid-cols-2 gap-3">
              <AnimatePresence>
                {filteredWidgets.map((widget, index) => {
                  const Icon = widget.icon;
                  return (
                    <motion.div
                      key={widget.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.02 }}
                      onClick={() => {
                        onAddWidget(widget.id);
                        onOpenChange(false);
                      }}
                      className="p-4 border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg cursor-pointer hover:border-[#6366F1] transition-all bg-white dark:bg-[#1F2937]"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 rounded-lg bg-[#6366F1] bg-opacity-10">
                          <Icon className="w-5 h-5 text-[#6366F1]" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="mb-1 truncate">{widget.name}</h4>
                          <p className="text-sm text-[#475569] dark:text-[#9CA3AF] mb-2">
                            {widget.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="text-xs">
                              {widget.type}
                            </Badge>
                            <Badge
                              variant="outline"
                              className={`text-xs ${
                                widget.requires === "GSC"
                                  ? "bg-blue-50 dark:bg-blue-950"
                                  : "bg-purple-50 dark:bg-purple-950"
                              }`}
                            >
                              {widget.requires}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

