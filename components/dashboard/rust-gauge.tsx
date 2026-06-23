"use client"

interface NeedleGaugeProps {
  /** 0 - 100 (percentage shown on the dial, mapped over [0, max]) */
  value: number
  /** max value the dial represents */
  max?: number
  size?: number
}

/** Semi-circular needle gauge (speedometer style) for 锈迹比例. */
export function RustNeedleGauge({ value, max = 30, size = 132 }: NeedleGaugeProps) {
  const stroke = 10
  const cx = size / 2
  const cy = size / 2
  const r = (size - stroke) / 2
  // 180deg arc from left (180°) to right (0°)
  const c = Math.PI * r // half circumference
  const ratio = Math.min(value, max) / max
  // needle angle: 180° (left) -> 0° (right)
  const angle = 180 - ratio * 180
  const rad = (angle * Math.PI) / 180
  const nx = cx + Math.cos(rad) * (r - 12)
  const ny = cy - Math.sin(rad) * (r - 12)

  return (
    <div className="relative" style={{ width: size, height: size / 2 + 14 }}>
      <svg width={size} height={size / 2 + 14} aria-label="锈迹比例仪表盘">
        <defs>
          <linearGradient id="gaugeArc" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--tech-green)" />
            <stop offset="60%" stopColor="var(--tech-cyan)" />
            <stop offset="100%" stopColor="var(--tech-amber)" />
          </linearGradient>
        </defs>
        {/* track */}
        <path
          d={`M ${stroke / 2} ${cy} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${cy}`}
          fill="none"
          stroke="var(--grid-line)"
          strokeWidth={stroke}
          strokeLinecap="round"
        />
        {/* value arc */}
        <path
          d={`M ${stroke / 2} ${cy} A ${r} ${r} 0 0 1 ${size - stroke / 2} ${cy}`}
          fill="none"
          stroke="url(#gaugeArc)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - ratio)}
          style={{ transition: "stroke-dashoffset 1s ease" }}
        />
        {/* needle */}
        <line
          x1={cx}
          y1={cy}
          x2={nx}
          y2={ny}
          stroke="var(--foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{ transition: "all 1s ease" }}
        />
        <circle cx={cx} cy={cy} r="5" fill="var(--tech-cyan)" className="tech-glow" />
        <circle cx={cx} cy={cy} r="2" fill="var(--background)" />
      </svg>
    </div>
  )
}
