import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const data = [
  { range: "1-3", count: 245, color: "#10B981" },
  { range: "4-10", count: 412, color: "#06B6D4" },
  { range: "11-20", count: 328, color: "#F59E0B" },
  { range: "21-50", count: 186, color: "#EF4444" },
  { range: "51-100", count: 74, color: "#9CA3AF" },
];

export function KeywordRankings() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-4"
    >
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E3E6EA" />
          <XAxis
            dataKey="range"
            tick={{ fontSize: 12 }}
            stroke="#475569"
            label={{ value: "Rango de posiciones", position: "insideBottom", offset: -5 }}
          />
          <YAxis
            tick={{ fontSize: 12 }}
            stroke="#475569"
            label={{ value: "Nº Keywords", angle: -90, position: "insideLeft" }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #E3E6EA",
              borderRadius: "6px",
            }}
            cursor={{ fill: "rgba(99, 102, 241, 0.1)" }}
          />
          <Bar
            dataKey="count"
            radius={[6, 6, 0, 0]}
            animationDuration={800}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-3">
        {data.map((item, index) => (
          <motion.div
            key={item.range}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-2 p-2 rounded-lg bg-[#F8FAFC] dark:bg-[#111827]"
          >
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <div className="flex-1">
              <div className="text-xs text-[#475569] dark:text-[#9CA3AF]">
                Pos. {item.range}
              </div>
              <div className="text-sm">{item.count}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

