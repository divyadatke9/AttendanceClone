import { useState } from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

export default function LeaveDonutChart({ data }) {

  const COLORS = ["#34D399", "#FACC15", "#F87171"];

  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="relative w-full h-60">

      {/* Center Hover Value */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <p className="text-sm text-white/80">
          {activeIndex !== null ? data[activeIndex].name : "Total Leaves"}
        </p>

        <h2 className="text-3xl font-semibold">
          {activeIndex !== null ? data[activeIndex].value : data.reduce((a,b)=>a+b.value,0)}
        </h2>
      </div>

      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            innerRadius={50}
            outerRadius={activeIndex !== null ? 88 : 80}
            paddingAngle={4}
            onMouseEnter={(_, index) => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(null)}
            animationDuration={1200}
          >
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={COLORS[i]}
                style={{
                  transition: "all .3s",
                  filter: activeIndex === i ? "brightness(115%)" : "none"
                }}
              />
            ))}
          </Pie>

          {/* Tooltip */}
          <Tooltip
            contentStyle={{
              background: "rgba(0,0,0,.65)",
              border: "1px solid rgba(255,255,255,.3)",
              borderRadius: "12px",
              color: "white"
            }}
            formatter={(value, name) => [`${value} Leaves`, name]}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}