import { ReactNode, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MoreVertical, Download, Copy, Trash2, Settings, Pin } from "lucide-react";
import { Button } from "./ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";

interface WidgetCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  loading?: boolean;
  error?: string;
  dataSource?: string;
  lastUpdated?: string;
  onEdit?: () => void;
  onDuplicate?: () => void;
  onRemove?: () => void;
  onExport?: () => void;
  overriddenFilters?: boolean;
}

export function WidgetCard({
  title,
  icon,
  children,
  loading = false,
  error,
  dataSource = "Google Search Console",
  lastUpdated = "Hace 5 minutos",
  onEdit,
  onDuplicate,
  onRemove,
  onExport,
  overriddenFilters = false,
}: WidgetCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="bg-white dark:bg-[#1F2937] border border-[#E3E6EA] dark:border-[#2A3341] rounded-xl overflow-hidden transition-all hover:shadow-xl hover:border-[#6366F1]/30 h-full flex flex-col"
    >
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#E3E6EA] dark:border-[#2A3341] flex items-center justify-between">
        <div className="flex items-center gap-2 flex-1">
          {icon && <div className="text-[#6366F1]">{icon}</div>}
          <h3 className="flex-1">{title}</h3>
          {overriddenFilters && (
            <Badge variant="outline" className="text-xs">
              Filtros personalizados
            </Badge>
          )}
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ opacity: isHovered ? 1 : 0 }}
            >
              <MoreVertical className="w-4 h-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {onEdit && (
              <DropdownMenuItem onClick={onEdit}>
                <Settings className="w-4 h-4 mr-2" />
                Configurar
              </DropdownMenuItem>
            )}
            {onDuplicate && (
              <DropdownMenuItem onClick={onDuplicate}>
                <Copy className="w-4 h-4 mr-2" />
                Duplicar
              </DropdownMenuItem>
            )}
            <DropdownMenuItem>
              <Pin className="w-4 h-4 mr-2" />
              Fijar rango
            </DropdownMenuItem>
            {onExport && (
              <DropdownMenuItem onClick={onExport}>
                <Download className="w-4 h-4 mr-2" />
                Exportar
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            {onRemove && (
              <DropdownMenuItem onClick={onRemove} className="text-red-600">
                <Trash2 className="w-4 h-4 mr-2" />
                Eliminar
              </DropdownMenuItem>
            )}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 overflow-auto">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              <Skeleton className="h-48 w-full" />
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 text-center"
            >
              <p className="text-red-600 mb-2">{error}</p>
              <Button variant="outline" size="sm">
                Reintentar
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <div className="px-4 py-2 border-t border-[#E3E6EA] dark:border-[#2A3341] flex items-center justify-between text-xs text-[#475569] dark:text-[#9CA3AF]">
        <span>{dataSource}</span>
        <span>{lastUpdated}</span>
      </div>
    </motion.div>
  );
}

