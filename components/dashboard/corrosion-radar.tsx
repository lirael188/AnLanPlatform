"use client"

import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts"

const data = [
  { dim: "点蚀深度", v: 72 },
  { dim: "面锈蚀率", v: 58 },
  { dim: "氧化层厚度", v: 80 },
  { dim: "泥沙附着率", v: 45 },
  { dim: "涂层厚度", v: 63 },
]

export function CorrosionRadar() {
  return (
    <div className="relative h-[170px] w-full" style={{ transform: 'scale(1.28)', transformOrigin: 'top center', marginTop: '12px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="var(--grid-line)" />
          <PolarAngleAxis
            dataKey="dim"
            tick={{ fill: "var(--muted-foreground)", fontSize: 10 }}
          />
          <Radar
            dataKey="v"
            stroke="var(--tech-cyan)"
            strokeWidth={2}
            fill="var(--tech-cyan)"
            fillOpacity={0.28}
            isAnimationActive
          />
        </RadarChart>
      </ResponsiveContainer>
      {/* center grade badge */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded border border-tech-cyan/50 bg-background/80 px-2 py-1 text-center">
        <div className="text-[10px] text-muted-foreground">除锈等级</div>
        <div className="text-xs font-bold text-tech-amber">II级 · 轻度点蚀</div>
      </div>
    </div>
  )
}
