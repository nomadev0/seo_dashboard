import { useState } from "react";
import { FileDown, FileText, Image } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Checkbox } from "../ui/checkbox";
import { motion } from "framer-motion";

interface ExportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ExportModal({ open, onOpenChange }: ExportModalProps) {
  const [format, setFormat] = useState("csv");
  const [selectedWidgets, setSelectedWidgets] = useState<string[]>([
    "gsc-overview",
    "top-queries",
  ]);

  const widgets = [
    { id: "gsc-overview", name: "GSC Overview" },
    { id: "top-queries", name: "Top Queries" },
    { id: "top-pages", name: "Top Pages" },
    { id: "quick-wins", name: "Quick Wins" },
    { id: "technical-issues", name: "Technical Issues" },
  ];

  const handleExport = () => {
    // Simulación de exportación
    console.log("Exportando:", { format, selectedWidgets });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Exportar Dashboard</DialogTitle>
          <DialogDescription>
            Selecciona el formato y los widgets que deseas exportar
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <Label>Formato</Label>
            <RadioGroup value={format} onValueChange={setFormat}>
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center space-x-3 p-3 border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg cursor-pointer hover:border-[#6366F1] transition-colors"
              >
                <RadioGroupItem value="csv" id="csv" />
                <FileText className="w-4 h-4 text-[#6366F1]" />
                <Label htmlFor="csv" className="flex-1 cursor-pointer">
                  CSV (Datos tabulares)
                </Label>
              </motion.div>
              
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center space-x-3 p-3 border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg cursor-pointer hover:border-[#6366F1] transition-colors"
              >
                <RadioGroupItem value="pdf" id="pdf" />
                <FileDown className="w-4 h-4 text-[#EF4444]" />
                <Label htmlFor="pdf" className="flex-1 cursor-pointer">
                  PDF (Documento visual)
                </Label>
              </motion.div>
              
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center space-x-3 p-3 border border-[#E3E6EA] dark:border-[#2A3341] rounded-lg cursor-pointer hover:border-[#6366F1] transition-colors"
              >
                <RadioGroupItem value="png" id="png" />
                <Image className="w-4 h-4 text-[#8B5CF6]" />
                <Label htmlFor="png" className="flex-1 cursor-pointer">
                  PNG (Imagen)
                </Label>
              </motion.div>
            </RadioGroup>
          </div>

          <div className="space-y-3">
            <Label>Widgets a exportar</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {widgets.map((widget) => (
                <motion.div
                  key={widget.id}
                  whileHover={{ x: 4 }}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-[#F8FAFC] dark:hover:bg-[#111827] transition-colors"
                >
                  <Checkbox
                    id={widget.id}
                    checked={selectedWidgets.includes(widget.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedWidgets([...selectedWidgets, widget.id]);
                      } else {
                        setSelectedWidgets(
                          selectedWidgets.filter((id) => id !== widget.id)
                        );
                      }
                    }}
                  />
                  <Label htmlFor={widget.id} className="flex-1 cursor-pointer">
                    {widget.name}
                  </Label>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancelar
          </Button>
          <Button
            onClick={handleExport}
            disabled={selectedWidgets.length === 0}
            className="bg-[#6366F1] hover:bg-[#5558E3] text-white"
          >
            Exportar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

