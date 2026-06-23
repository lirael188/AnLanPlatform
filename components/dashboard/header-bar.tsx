"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

/** Sensor node icons (vision / laser / ultrasound). */
function VisionIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.6" />
    </svg>
  )
}
function LaserIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="2.4" fill="currentColor" stroke="none" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </svg>
  )
}
function UltrasoundIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 8a4 4 0 0 1 0 8M12 4a8 8 0 0 1 0 16M12 12h.01" />
    </svg>
  )
}

/** Linear three-in-one multi-sensor fusion topology shown next to the logo. */
function SensorTopology() {
  const nodes = [
    { name: "视觉", Icon: VisionIcon, delay: "0s" },
    { name: "激光", Icon: LaserIcon, delay: "0.5s" },
    { name: "超声", Icon: UltrasoundIcon, delay: "1s" },
  ]
  return (
    <div
      className="hidden items-center rounded-md border border-panel-border/50 bg-panel px-4 py-1.5 lg:flex"
      aria-label="三合一多传感融合拓扑"
    >
      {nodes.map((n, i) => (
        <div key={n.name} className="flex items-center">
          <div className="flex flex-col items-center gap-0.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full border border-tech-green/60 bg-tech-green/10 text-tech-green tech-glow animate-node"
              style={{ animationDelay: n.delay }}
            >
              <n.Icon />
            </span>
            <span className="text-[9px] leading-none text-foreground">{n.name}</span>
            <span className="text-[8px] leading-none text-tech-green">[在线]</span>
          </div>
          {i < nodes.length - 1 && (
            <span className="mx-1.5 mb-3 h-px w-6 bg-gradient-to-r from-tech-green/30 via-tech-green to-tech-green/30" />
          )}
        </div>
      ))}
    </div>
  )
}

/** Live clock, updates every second. */
function LiveClock() {
  const [now, setNow] = useState<Date | null>(null)
  useEffect(() => {
    setNow(new Date())
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const fmt = (d: Date) => {
    const p = (n: number) => String(n).padStart(2, "0")
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
  }

  return (
    <div className="text-right">
      <div className="font-mono text-base tabular-nums tracking-wider text-foreground sm:text-lg">
        {now ? fmt(now) : "--------- --:--:--"}
      </div>
      <div className="mt-1 flex items-center justify-end gap-1.5 text-xs">
        <span className="h-2 w-2 rounded-full bg-tech-green tech-glow animate-blink" />
        <span className="text-tech-green">自动运行中</span>
      </div>
    </div>
  )
}

export function HeaderBar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="relative flex items-center justify-between gap-4 border-b border-panel-border/60 px-4 py-2">
      {/* Left: logo slot + topology */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2.5">
          <div className="relative flex h-13 w-13 items-center justify-center overflow-hidden rounded-md border border-panel-border/60 bg-panel">
            <Image src="/images/logo1.png" alt="安澜智械 Logo" fill className="object-contain p-1" priority />
          </div>
          <div className="leading-tight">
            <div className="text-base font-bold tracking-wide text-foreground">安澜智械</div>
            <div className="text-[10px] tracking-[0.2em] text-muted-foreground">ANLAN INTELLIGENT</div>
          </div>
        </div>
        <SensorTopology />
      </div>

      {/* Center: title */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <h1 className="text-balance text-xl font-bold tracking-[0.18em] text-foreground text-glow sm:text-2xl lg:text-3xl">
          【 黄河闸门除锈智能监控平台 】
        </h1>
      </div>

      {/* Right: navigation links + clock */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              isActive("/")
                ? "border border-tech-cyan/60 bg-tech-cyan/10 text-tech-cyan"
                : "border border-transparent bg-panel/50 text-muted-foreground hover:border-panel-border/60 hover:text-foreground"
            }`}
          >
            监控大屏
          </Link>
          <Link
            href="/remote-control"
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all ${
              isActive("/remote-control")
                ? "border border-tech-cyan/60 bg-tech-cyan/10 text-tech-cyan"
                : "border border-transparent bg-panel/50 text-muted-foreground hover:border-panel-border/60 hover:text-foreground"
            }`}
          >
            远程控制实时监控
          </Link>
        </div>
        <LiveClock />
      </div>
    </header>
  )
}
