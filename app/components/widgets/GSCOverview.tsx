import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";
import { ToggleGroup, ToggleGroupItem } from "../ui/toggle-group";

const data = [
  { date: "1 Nov", clicks: 2400, impressions: 45000, ctr: 5.3, position: 12.4 },
  { date: "5 Nov", clicks: 2210, impressions: 42000, ctr: 5.2, position: 13.1 },
  { date: "10 Nov", clicks: 2890, impressions: 52000, ctr: 5.6, position: 11.8 },
  { date: "15 Nov", clicks: 3200, impressions: 58000, ctr: 5.5, position: 11.2 },
  { date: "20 Nov", clicks: 2780, impressions: 48000, ctr: 5.8, position: 10.9 },
  { date: "25 Nov", clicks: 3450, impressions: 62000, ctr: 5.6, position: 10.5 },
  { date: "30 Nov", clicks: 3890, impressions: 68000, ctr: 5.7, position: 10.1 },
];

export function GSCOverview() {
  const [visibleMetrics, setVisibleMetrics] = useState(["clicks", "impressions"]);

  const toggleMetric = (metric: string) => {
    setVisibleMetrics((prev) =>
      prev.includes(metric)
        ? prev.filter((m) => m !== metric)
        : [...prev, metric]
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <ToggleGroup type="multiple" value={visibleMetrics} onValueChange={setVisibleMetrics}>
          <ToggleGroupItem value="clicks" aria-label="Clicks" className="data-[state=on]:bg-[#6366F1] data-[state=on]:text-white">
            Clicks
          </ToggleGroupItem>
          <ToggleGroupItem value="impressions" aria-label="Impressions" className="data-[state=on]:bg-[#8B5CF6] data-[state=on]:text-white">
            Impresiones
          </ToggleGroupItem>
          <ToggleGroupItem value="ctr" aria-label="CTR" className="data-[state=on]:bg-[#06B6D4] data-[state=on]:text-white">
            CTR
          </ToggleGroupItem>
          <ToggleGroupItem value="position" aria-label="Position" className="data-[state=on]:bg-[#F59E0B] data-[state=on]:text-white">
            Posición
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E3E6EA" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 12 }}
              stroke="#475569"
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 12 }}
              stroke="#475569"
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 12 }}
              stroke="#475569"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #E3E6EA",
                borderRadius: "6px",
              }}
            />
            <Legend />
            {visibleMetrics.includes("clicks") && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="clicks"
                stroke="#6366F1"
                strokeWidth={2}
                dot={{ fill: "#6366F1", r: 4 }}
                activeDot={{ r: 6 }}
                name="Clicks"
              />
            )}
            {visibleMetrics.includes("impressions") && (
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="impressions"
                stroke="#8B5CF6"
                strokeWidth={2}
                dot={{ fill: "#8B5CF6", r: 4 }}
                activeDot={{ r: 6 }}
                name="Impresiones"
              />
            )}
            {visibleMetrics.includes("ctr") && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="ctr"
                stroke="#06B6D4"
                strokeWidth={2}
                dot={{ fill: "#06B6D4", r: 4 }}
                activeDot={{ r: 6 }}
                name="CTR (%)"
              />
            )}
            {visibleMetrics.includes("position") && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="position"
                stroke="#F59E0B"
                strokeWidth={2}
                dot={{ fill: "#F59E0B", r: 4 }}
                activeDot={{ r: 6 }}
                name="Posición"
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
}

