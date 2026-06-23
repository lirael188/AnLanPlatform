"use client"

interface WaterBallProps {
  level: number
  warning: number
  size?: number
}

/** Animated liquid-fill sphere for 黄河水位线. */
export function WaterBall({ level, warning, size = 130 }: WaterBallProps) {
  // map level vs warning into fill height (0-100)
  const fill = Math.min(82, Math.max(8, (level / warning) * 100))

  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border-2 border-tech-cyan/50"
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 bg-background/60" />
      {/* water body */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: `${fill}%`, transition: "height 1s ease" }}
      >
        {/* waves */}
        <div className="animate-wave absolute -top-3 left-0 flex w-[200%]">
          <svg viewBox="0 0 120 20" preserveAspectRatio="none" className="h-5 w-1/2" style={{ color: "var(--tech-blue)" }}>
            <path d="M0 10 Q30 0 60 10 T120 10 V20 H0 Z" fill="currentColor" fillOpacity="0.85" />
          </svg>
          <svg viewBox="0 0 120 20" preserveAspectRatio="none" className="h-5 w-1/2" style={{ color: "var(--tech-blue)" }}>
            <path d="M0 10 Q30 0 60 10 T120 10 V20 H0 Z" fill="currentColor" fillOpacity="0.85" />
          </svg>
        </div>
        <div className="animate-wave-slow absolute -top-2 left-0 flex w-[200%]">
          <svg viewBox="0 0 120 20" preserveAspectRatio="none" className="h-4 w-1/2" style={{ color: "var(--tech-cyan)" }}>
            <path d="M0 10 Q30 2 60 10 T120 10 V20 H0 Z" fill="currentColor" fillOpacity="0.6" />
          </svg>
          <svg viewBox="0 0 120 20" preserveAspectRatio="none" className="h-4 w-1/2" style={{ color: "var(--tech-cyan)" }}>
            <path d="M0 10 Q30 2 60 10 T120 10 V20 H0 Z" fill="currentColor" fillOpacity="0.6" />
          </svg>
        </div>
        <div className="h-full w-full bg-tech-blue/70" />
      </div>
      {/* center value */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold tabular-nums text-foreground text-glow">{level.toFixed(1)} m</span>
        <span className="text-[10px] text-tech-amber">警戒线 {warning.toFixed(1)} m</span>
      </div>
    </div>
  )
}
