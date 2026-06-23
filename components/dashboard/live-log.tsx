"use client"

import { useEffect, useRef, useState } from "react"

interface LogEntry {
  id: number
  time: string
  text: string
}

const seedLogs: Omit<LogEntry, "id">[] = [
  { time: "15:30:22", text: "03号闸门 - 视觉传感检测完成 - 锈迹占比23%" },
  { time: "15:30:24", text: "激光除锈主轴启动，当前功率 500W" },
  { time: "15:30:28", text: "超声波探伤测厚组件介入，通信正常" },
]

const stream: string[] = [
  "无人机航向校准完成，定位精度 ±2cm",
  "棕刚玉磨料余量预警，建议及时补料",
  "水路压力稳定，输出 78%",
  "激光功率自适应调节至 480W",
  "环境粉尘浓度采样：45 mg/m³",
  "三维孪生模型同步刷新完成",
]

function now() {
  const d = new Date()
  const p = (n: number) => String(n).padStart(2, "0")
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
}

export function LiveLog() {
  const [logs, setLogs] = useState<LogEntry[]>(() =>
    seedLogs.map((l, i) => ({ ...l, id: i })),
  )
  const idRef = useRef(seedLogs.length)
  const streamRef = useRef(0)

  useEffect(() => {
    const t = setInterval(() => {
      const text = stream[streamRef.current % stream.length]
      streamRef.current += 1
      setLogs((prev) => {
        const next = [...prev, { id: idRef.current++, time: now(), text }]
        return next.slice(-12)
      })
    }, 3200)
    return () => clearInterval(t)
  }, [])

  return (
    <div className="flex h-full flex-col-reverse gap-1.5 overflow-hidden font-mono text-xs">
      {[...logs].reverse().map((l) => (
        <div key={l.id} className="animate-log-in flex gap-2 leading-snug">
          <span className="shrink-0 text-tech-cyan">[{l.time}]</span>
          <span className="text-muted-foreground">{l.text}</span>
        </div>
      ))}
    </div>
  )
}
