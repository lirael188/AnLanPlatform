interface FlipStatProps {
  label: string
  value: number
  unit?: string
}

function DigitCard({ d }: { d: string }) {
  return (
    <span className="relative flex h-9 w-7 items-center justify-center rounded border border-panel-border/70 bg-gradient-to-b from-secondary to-background font-mono text-xl font-bold tabular-nums text-tech-cyan">
      {/* metallic split line */}
      <span className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-background/80" />
      {d}
    </span>
  )
}

export function FlipStat({ label, value, unit = "次" }: FlipStatProps) {
  const digits = String(value).split("")
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="flex items-center gap-1">
        {digits.map((d, i) => (
          <DigitCard key={i} d={d} />
        ))}
        <span className="ml-1 text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  )
}
