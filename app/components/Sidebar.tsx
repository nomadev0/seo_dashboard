import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  FileText,
  Link2,
  TrendingUp,
  Settings,
  Users,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Layers,
  Target,
  AlertCircle,
  Zap,
  Edit,
} from "lucide-react";
import { cn } from "./ui/utils";
import { Button } from "./ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "./ui/tooltip";

interface SidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

const menuItems = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutDashboard,
    badge: null,
  },
  {
    id: "keywords",
    label: "Keywords",
    icon: Search,
    badge: null,
  },
  {
    id: "pages",
    label: "Páginas",
    icon: FileText,
    badge: "245",
  },
  {
    id: "performance",
    label: "Performance",
    icon: TrendingUp,
    badge: null,
  },
  {
    id: "quick-wins",
    label: "Quick Wins",
    icon: Target,
    badge: "12",
    highlight: true,
  },
  {
    id: "technical",
    label: "Technical",
    icon: AlertCircle,
    badge: "88",
  },
  {
    id: "links",
    label: "Enlaces",
    icon: Link2,
    badge: null,
  },
  {
    id: "competitors",
    label: "Competidores",
    icon: Users,
    badge: "3",
  },
  {
    id: "reports",
    label: "Reportes",
    icon: BarChart3,
    badge: null,
  },
];

const quickActions = [
  {
    id: "optimization",
    label: "Optimizaciones",
    icon: Zap,
    color: "text-yellow-500",
  },
  {
    id: "insights",
    label: "Insights",
    icon: Layers,
    color: "text-purple-500",
  },
  {
    id: "ReDimensionar",
    label: "Re Diseñar",
    icon: Edit,
    color: "text-emerald-500",
  },
];

export function Sidebar({ activeSection = "overview", onSectionChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <TooltipProvider>
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ 
          x: 0, 
          opacity: 1,
          width: collapsed ? "80px" : "260px",
        }}
        transition={{ duration: 0.3 }}
        className="relative h-full bg-white dark:bg-[#1F2937] border-r border-[#E3E6EA] dark:border-[#2A3341] flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-[#E3E6EA] dark:border-[#2A3341]">
          <motion.div
            animate={{ justifyContent: collapsed ? "center" : "space-between" }}
            className="flex items-center"
          >
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg flex items-center justify-center">
                  <span className="text-white">M</span>
                </div>
                <div>
                  <div className="text-sm">Mindraft</div>
                  <div className="text-xs text-[#475569] dark:text-[#9CA3AF]">
                    Dashboard
                  </div>
                </div>
              </motion.div>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(!collapsed)}
              className={cn(
                "h-8 w-8 transition-transform",
                collapsed && "mx-auto"
              )}
            >
              {collapsed ? (
                <ChevronRight className="w-4 h-4" />
              ) : (
                <ChevronLeft className="w-4 h-4" />
              )}
            </Button>
          </motion.div>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto py-4">
          <nav className="space-y-1 px-3">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <Tooltip key={item.id} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <motion.button
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ x: collapsed ? 0 : 4 }}
                      onClick={() => onSectionChange?.(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all relative group",
                        isActive
                          ? "bg-[#6366F1] text-white shadow-lg shadow-[#6366F1]/20"
                          : "hover:bg-[#F8FAFC] dark:hover:bg-[#111827] text-[#475569] dark:text-[#9CA3AF]",
                        collapsed && "justify-center"
                      )}
                    >
                      {isActive && !collapsed && (
                        <motion.div
                          layoutId="activeIndicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full"
                          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      
                      <Icon
                        className={cn(
                          "w-5 h-5 shrink-0",
                          item.highlight && !isActive && "text-[#F59E0B]"
                        )}
                      />
                      
                      <AnimatePresence mode="wait">
                        {!collapsed && (
                          <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            animate={{ opacity: 1, width: "auto" }}
                            exit={{ opacity: 0, width: 0 }}
                            className="flex-1 flex items-center justify-between overflow-hidden"
                          >
                            <span className="whitespace-nowrap">{item.label}</span>
                            {item.badge && (
                              <motion.span
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className={cn(
                                  "px-2 py-0.5 rounded-full text-xs",
                                  isActive
                                    ? "bg-white/20"
                                    : item.highlight
                                    ? "bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300"
                                    : "bg-[#E3E6EA] dark:bg-[#2A3341] text-[#475569] dark:text-[#9CA3AF]"
                                )}
                              >
                                {item.badge}
                              </motion.span>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      {collapsed && item.badge && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#EF4444] text-white rounded-full flex items-center justify-center text-xs">
                          {item.badge}
                        </div>
                      )}
                    </motion.button>
                  </TooltipTrigger>
                  {collapsed && (
                    <TooltipContent side="right">
                      <p>{item.label}</p>
                    </TooltipContent>
                  )}
                </Tooltip>
              );
            })}
          </nav>

          {/* Quick Actions */}
          <div className="mt-6 px-3">
            {!collapsed && (
              <div className="text-xs text-[#475569] dark:text-[#9CA3AF] mb-2 px-3">
                Acciones Rápidas
              </div>
            )}
            <div className="space-y-1">
              {quickActions.map((action, index) => {
                const Icon = action.icon;
                return (
                  <Tooltip key={action.id} delayDuration={0}>
                    <TooltipTrigger asChild>
                      <motion.button
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: (menuItems.length + index) * 0.05 }}
                        whileHover={{ x: collapsed ? 0 : 4, scale: 1.02 }}
                        className={cn(
                          "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all hover:bg-[#F8FAFC] dark:hover:bg-[#111827]",
                          collapsed && "justify-center"
                        )}
                      >
                        <Icon className={cn("w-5 h-5", action.color)} />
                        {!collapsed && (
                          <span className="text-[#475569] dark:text-[#9CA3AF]">
                            {action.label}
                          </span>
                        )}
                      </motion.button>
                    </TooltipTrigger>
                    {collapsed && (
                      <TooltipContent side="right">
                        <p>{action.label}</p>
                      </TooltipContent>
                    )}
                  </Tooltip>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#E3E6EA] dark:border-[#2A3341]">
          <Tooltip delayDuration={0}>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                className={cn(
                  "w-full gap-3",
                  collapsed && "justify-center"
                )}
              >
                <Settings className="w-5 h-5" />
                {!collapsed && <span>Configuración</span>}
              </Button>
            </TooltipTrigger>
            {collapsed && (
              <TooltipContent side="right">
                <p>Configuración</p>
              </TooltipContent>
            )}
          </Tooltip>
        </div>
      </motion.div>
    </TooltipProvider>
  );
}

