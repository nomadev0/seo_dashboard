"use client";

import { useState, useEffect } from "react";
import { Sidebar } from "./components/Sidebar";
import { TopBar } from "./components/TopBar";
import { KPICard } from "./components/KPICard";
import { WidgetCard } from "./components/WidgetCard";
import { GSCOverview } from "./components/widgets/GSCOverview";
import { TopQueries } from "./components/widgets/TopQueries";
import { TopPages } from "./components/widgets/TopPages";
import { TechnicalIssues } from "./components/widgets/TechnicalIssues";
import { QuickWins } from "./components/widgets/QuickWins";
import { PerformanceDonut } from "./components/widgets/PerformanceDonut";
import { InternalLinks } from "./components/widgets/InternalLinks";
import { Backlinks } from "./components/widgets/Backlinks";
import { Competitors } from "./components/widgets/Competitors";
import { KeywordRankingsNew } from "./components/widgets/KeywordRankingsNew";
import { ContentGaps } from "./components/widgets/ContentGaps";
import { PerformanceChart } from "./components/widgets/PerformanceChart";
import { AddWidgetModal } from "./components/modals/AddWidgetModal";
import { ExportModal } from "./components/modals/ExportModal";
import { ShareModal } from "./components/modals/ShareModal";
import { FloatingActionButton } from "./components/FloatingActionButton";
import { QuickStats } from "./components/QuickStats";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/ui/breadcrumb";
import {
  MousePointer,
  Eye,
  TrendingUp,
  MapPin,
  FileX,
  AlertCircle,
  FileText,
  Link2,
  Users,
  BarChart3,
  Target,
  Lightbulb,
  Ruler,
} from "lucide-react";
import { Toaster } from "./components/ui/sonner";
import { toast } from "sonner";

// Grid (drag + resize)
import {
  Responsive,
  WidthProvider,
  type Layout,
  type Layouts,
} from "react-grid-layout";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

const ResponsiveGridLayout = WidthProvider(Responsive);

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [addWidgetOpen, setAddWidgetOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");
  const [editMode, setEditMode] = useState(false); // ← botón para habilitar redimensionar/arrastrar

  // Widgets visibles
  const [widgets, setWidgets] = useState<string[]>([
    "gsc-overview",
    "keyword-rankings",
    "performance-chart",
    "performance-donut",
    "technical-issues",
    "top-queries",
    "quick-wins",
    "internal-links",
    "content-gaps",
    "top-pages",
    "backlinks",
    "competitors",
  ]);

  useEffect(() => {
    if (isDark) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [isDark]);

  // Atajos
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "a" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setAddWidgetOpen(true);
      }
      if (e.key === "s" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        handleSaveLayout();
      }
      if (e.key === "e" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setEditMode((v) => !v);
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  // KPIs
  const kpis = [
    { title: "Clicks", value: "24,437", delta: 12.5, deltaType: "positive" as const, icon: MousePointer, tooltip: "Número total de clicks desde los resultados de búsqueda" },
    { title: "Impressions", value: "1.2M", delta: 8.3, deltaType: "positive" as const, icon: Eye, tooltip: "Veces que tu sitio apareció en resultados de búsqueda" },
    { title: "CTR", value: "5.51%", delta: 3.2, deltaType: "positive" as const, icon: TrendingUp, tooltip: "Click-Through Rate: porcentaje de clicks vs impresiones" },
    { title: "Avg Position", value: "28.2", delta: -5.4, deltaType: "positive" as const, icon: MapPin, tooltip: "Posición promedio en resultados de búsqueda (menor es mejor)" },
    { title: "Pages w/ No Imp.", value: "1,457", delta: 2.1, deltaType: "negative" as const, icon: FileX, tooltip: "Páginas sin impresiones en el periodo" },
    { title: "Issues Open", value: "88", delta: -12.3, deltaType: "positive" as const, icon: AlertCircle, tooltip: "Problemas técnicos pendientes de resolver" },
  ];

  // ---------- GRID: breakpoints / columnas ----------
  const breakpoints = { lg: 1200, md: 996, sm: 0 };
  const cols = { lg: 4, md: 2, sm: 1 };

  // Tamaños para replicar tus col-span/row-span
  const DEFAULT_SIZE_LG: Record<string, { w: number; h: number; minW?: number; minH?: number }> = {
    "gsc-overview":      { w: 3, h: 2, minW: 2, minH: 2 },
    "keyword-rankings":  { w: 1, h: 2, minW: 1, minH: 2 },
    "performance-chart": { w: 2, h: 3, minW: 2, minH: 2 },
    "performance-donut": { w: 1, h: 2, minW: 1, minH: 2 },
    "top-queries":       { w: 3, h: 2, minW: 2, minH: 2 },
    "top-pages":         { w: 4, h: 3, minW: 3, minH: 2 },
    "quick-wins":        { w: 3, h: 2, minW: 2, minH: 2 },
    "technical-issues":  { w: 1, h: 2, minW: 1, minH: 2 },
    "internal-links":    { w: 2, h: 2, minW: 2, minH: 2 },
    "backlinks":         { w: 4, h: 3, minW: 3, minH: 2 },
    "competitors":       { w: 4, h: 3, minW: 3, minH: 2 },
    "content-gaps":      { w: 2, h: 2, minW: 2, minH: 2 },
  };

  const [layouts, setLayouts] = useState<Layouts>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("seo-dash-layouts");
      if (saved) return JSON.parse(saved);
    }

    // Distribución inicial en lg respetando spans
    let currentX = 0;
    let currentY = 0;
    const lg: Layout[] = widgets.map((id) => {
      const size = DEFAULT_SIZE_LG[id] ?? { w: 1, h: 2 };
      if (currentX + size.w > cols.lg) {
        currentX = 0;
        currentY += 1;
      }
      const item: Layout = {
        i: id,
        x: currentX,
        y: currentY,
        w: size.w,
        h: size.h,
        minW: size.minW,
        minH: size.minH,
      };
      currentX += size.w;
      return item;
    });

    const md: Layout[] = lg.map((it) => ({ ...it, x: 0, w: Math.min(it.w, cols.md) }));
    const sm: Layout[] = lg.map((it) => ({ ...it, x: 0, w: 1 }));

    return { lg, md, sm };
  });

  const handleLayoutChange = (_current: Layout[], all: Layouts) => {
    setLayouts(all);
    if (typeof window !== "undefined") {
      localStorage.setItem("seo-dash-layouts", JSON.stringify(all));
    }
  };

  const handleAddWidget = (widgetId: string) => {
    setWidgets((prev) => [...prev, widgetId]);
    setLayouts((prev) => {
      const size = DEFAULT_SIZE_LG[widgetId] ?? { w: 1, h: 2 };
      const next = { ...prev };
      (Object.keys(cols) as Array<keyof typeof cols>).forEach((bp) => {
        const arr = (next[bp] ??= []);
        const wBP = Math.min(size.w, cols[bp]);
        arr.push({ i: widgetId, x: 0, y: Infinity, w: wBP, h: size.h, minW: size.minW, minH: size.minH });
      });
      return next;
    });
    toast.success("Widget añadido correctamente");
  };

  const handleRemoveWidget = (widgetId: string) => {
    setWidgets((prev) => prev.filter((id) => id !== widgetId));
    setLayouts((prev) => {
      const next: Layouts = {};
      for (const bp of Object.keys(prev) as Array<keyof Layouts>) {
        next[bp] = prev[bp]?.filter((l) => l.i !== widgetId) ?? [];
      }
      return next;
    });
    toast.success("Widget eliminado");
  };

  const handleSaveLayout = () => {
    toast.success("Layout guardado correctamente");
  };

  // Render de cada widget (sin motion en el contenedor)
  const renderWidget = (widgetId: string) => {
    switch (widgetId) {
      case "gsc-overview":
        return (
          <WidgetCard
            title="GSC Overview"
            icon={<TrendingUp className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <GSCOverview />
          </WidgetCard>
        );
      case "keyword-rankings":
        return (
          <WidgetCard
            title="Keyword Rankings"
            icon={<BarChart3 className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <KeywordRankingsNew />
          </WidgetCard>
        );
      case "performance-chart":
        return (
          <WidgetCard
            title="Performance Overview"
            icon={<TrendingUp className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <PerformanceChart />
          </WidgetCard>
        );
      case "performance-donut":
        return (
          <WidgetCard
            title="Performance by Position"
            icon={<Target className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <PerformanceDonut />
          </WidgetCard>
        );
      case "top-queries":
        return (
          <WidgetCard
            title="Top Queries"
            icon={<MousePointer className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <TopQueries />
          </WidgetCard>
        );
      case "top-pages":
        return (
          <WidgetCard
            title="Top Pages"
            icon={<FileText className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <TopPages />
          </WidgetCard>
        );
      case "quick-wins":
        return (
          <WidgetCard
            title="Quick Wins (Near Top 10)"
            icon={<Target className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <QuickWins />
          </WidgetCard>
        );
      case "technical-issues":
        return (
          <WidgetCard
            title="Technical Issues"
            icon={<AlertCircle className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <TechnicalIssues />
          </WidgetCard>
        );
      case "internal-links":
        return (
          <WidgetCard
            title="Internal Links Suggestions"
            icon={<Link2 className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <InternalLinks />
          </WidgetCard>
        );
      case "backlinks":
        return (
          <WidgetCard
            title="Backlinks"
            icon={<Link2 className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <Backlinks />
          </WidgetCard>
        );
      case "competitors":
        return (
          <WidgetCard
            title="Competitors Overview"
            icon={<Users className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <Competitors />
          </WidgetCard>
        );
      case "content-gaps":
        return (
          <WidgetCard
            title="Content Gaps & Opportunities"
            icon={<Lightbulb className="w-5 h-5" />}
            onRemove={() => handleRemoveWidget(widgetId)}
          >
            <ContentGaps />
          </WidgetCard>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#0B0E14] transition-colors flex">
      {/* Sidebar */}
      
    <aside className="sticky top-0 self-start h-screen ">

      
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
      </aside>
      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar
          onAddWidget={() => setAddWidgetOpen(true)}
          onSaveLayout={handleSaveLayout}
          onOpenLayouts={() => toast.info("Abriendo gestor de layouts")}
          onExport={() => setExportModalOpen(true)}
          onShare={() => setShareModalOpen(true)}
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
        />

        <div className="flex-1 overflow-y-auto">
          <div className="px-5 py-6 max-w-[1600px] mx-auto">
            {/* Breadcrumbs + botón modo edición */}
            <div className="mb-6 flex items-center justify-between gap-4">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/">Home</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/projects">Proyectos</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>ejemplo.com</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <button
                onClick={() => setEditMode((v) => !v)}
                className={`inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors ${
                  editMode
                    ? "bg-indigo-600 text-white hover:bg-indigo-500"
                    : "bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-100 dark:hover:bg-slate-600"
                }`}
                title="⌘/Ctrl + E"
              >
                <Ruler className="w-4 h-4" />
                {editMode ? "Cerrar edición" : "Editar diseño"}
              </button>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {kpis.map((kpi, index) => (
                <KPICard key={kpi.title} {...kpis[index]} index={index} />
              ))}
            </div>

            {/* Quick Stats */}
            <QuickStats />

            {/* Widget Grid (drag + resize solo en modo edición) */}
            <div className="mb-6">
              <ResponsiveGridLayout
                className={editMode ? "layout edit-on" : "layout edit-off"}
                layouts={layouts}
                onLayoutChange={handleLayoutChange}
                breakpoints={breakpoints}
                cols={cols}
                rowHeight={120}
                margin={[16, 16]}
                containerPadding={[0, 0]}
                isResizable={editMode}
                isDraggable={editMode}
                // Si quieres arrastrar sólo desde el header de la tarjeta:
                // draggableHandle=".widget-drag-handle"
                measureBeforeMount={false}
                useCSSTransforms
                compactType="vertical"
                preventCollision={false}
              >
                {widgets.map((id) => (
                  <div key={id} className="col-span-full">
                    {renderWidget(id)}
                  </div>
                ))}
              </ResponsiveGridLayout>

              {/* Estilos globales para ocultar la "asa" de resize cuando no está en edición */}
              <style jsx global>{`
                .layout.edit-off .react-resizable-handle {
                  display: none !important;
                }
              `}</style>
            </div>

            {/* Empty State */}
            {widgets.length === 0 && (
              <div className="text-center py-20">
                <div className="max-w-md mx-auto">
                  <div className="w-20 h-20 bg-[#6366F1] bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-10 h-10 text-[#6366F1]" />
                  </div>
                  <h3 className="mb-2">No hay widgets en tu dashboard</h3>
                  <p className="text-[#475569] dark:text-[#9CA3AF] mb-6">
                    Añade widgets para empezar a visualizar tus datos
                  </p>
                  <button
                    onClick={() => setAddWidgetOpen(true)}
                    className="bg-[#6366F1] hover:bg-[#5558E3] text-white px-6 py-3 rounded-lg transition-colors"
                  >
                    Añadir tu primer widget
                  </button>
                </div>
              </div>
            )}

            {/* Footer */}
            <div className="mt-12 pt-6 border-t border-[#E3E6EA] dark:border-[#2A3341] text-center text-sm text-[#475569] dark:text-[#9CA3AF]">
              <div className="flex items-center justify-center gap-4">
                <span>Propiedad conectada: ejemplo.com</span>
                <span>•</span>
                <span>Última sincronización: Hace 5 minutos</span>
                <span>•</span>
                <button className="text-[#6366F1] hover:underline">
                  Configuración de datos
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <AddWidgetModal
        open={addWidgetOpen}
        onOpenChange={setAddWidgetOpen}
        onAddWidget={handleAddWidget}
      />
      <ExportModal open={exportModalOpen} onOpenChange={setExportModalOpen} />
      <ShareModal open={shareModalOpen} onOpenChange={setShareModalOpen} />

      {/* FAB */}
      <FloatingActionButton onClick={() => setAddWidgetOpen(true)} />

      <Toaster position="bottom-right" />
    </div>
  );
}
