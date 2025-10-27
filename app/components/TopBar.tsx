import { useState } from "react";
import { Search, Bell, User, Sun, Moon, Plus, Save, Layout, Download, Share2, ChevronDown } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "./ui/dropdown-menu";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { motion } from "framer-motion";

interface TopBarProps {
  onAddWidget: () => void;
  onSaveLayout: () => void;
  onOpenLayouts: () => void;
  onExport: () => void;
  onShare: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function TopBar({
  onAddWidget,
  onSaveLayout,
  onOpenLayouts,
  onExport,
  onShare,
  isDark,
  onToggleTheme,
}: TopBarProps) {
  const [selectedDateRange, setSelectedDateRange] = useState("28");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedDevice, setSelectedDevice] = useState("all");

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white dark:bg-[#111827] border-b border-[#E3E6EA] dark:border-[#2A3341] shadow-sm"
    >
      <div className="px-5 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Left Section */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-[#6366F1] to-[#8B5CF6] rounded-lg flex items-center justify-center">
                <span className="text-white">M</span>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="gap-2 px-3">
                    <span>ejemplo.com</span>
                    <ChevronDown className="w-4 h-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-64">
                  <div className="p-2">
                    <Input placeholder="Buscar proyectos..." className="h-8" />
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>ejemplo.com</DropdownMenuItem>
                  <DropdownMenuItem>mitienda.com</DropdownMenuItem>
                  <DropdownMenuItem>blog.com</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Center Section */}
          <div className="flex items-center gap-3 flex-1 max-w-3xl">
            <Select value={selectedDateRange} onValueChange={setSelectedDateRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7">Últimos 7 días</SelectItem>
                <SelectItem value="28">Últimos 28 días</SelectItem>
                <SelectItem value="90">Últimos 90 días</SelectItem>
                <SelectItem value="custom">Personalizado</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedCountry} onValueChange={setSelectedCountry}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="País" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los países</SelectItem>
                <SelectItem value="us">Estados Unidos</SelectItem>
                <SelectItem value="es">España</SelectItem>
                <SelectItem value="mx">México</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedDevice} onValueChange={setSelectedDevice}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Dispositivo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="desktop">Desktop</SelectItem>
                <SelectItem value="mobile">Móvil</SelectItem>
                <SelectItem value="tablet">Tablet</SelectItem>
              </SelectContent>
            </Select>

            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569]" />
              <Input
                placeholder="Buscar URLs, queries, widgets..."
                className="pl-10"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            <Button
              onClick={onAddWidget}
              className="bg-[#6366F1] hover:bg-[#5558E3] text-white gap-2"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden lg:inline">Añadir Widget</span>
            </Button>

            <Button onClick={onSaveLayout} variant="outline" className="gap-2">
              <Save className="w-4 h-4" />
              <span className="hidden lg:inline">Guardar</span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <Layout className="w-4 h-4" />
                  <span className="hidden lg:inline">Layouts</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onOpenLayouts}>
                  Gestionar Layouts
                </DropdownMenuItem>
                <DropdownMenuItem>Layout por defecto</DropdownMenuItem>
                <DropdownMenuItem>Vista SEO completa</DropdownMenuItem>
                <DropdownMenuItem>Vista técnica</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button onClick={onExport} variant="outline" size="icon">
              <Download className="w-4 h-4" />
            </Button>

            <Button onClick={onShare} variant="outline" size="icon">
              <Share2 className="w-4 h-4" />
            </Button>

            <div className="h-6 w-px bg-[#E3E6EA] dark:bg-[#2A3341]" />

            <Button
              variant="ghost"
              size="icon"
              className="relative"
            >
              <Bell className="w-4 h-4" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 p-0 flex items-center justify-center bg-[#DF3F40] text-white text-xs">
                3
              </Badge>
            </Button>

            <Button
              onClick={onToggleTheme}
              variant="ghost"
              size="icon"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <User className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Mi cuenta</DropdownMenuItem>
                <DropdownMenuItem>Configuración</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Cerrar sesión</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

