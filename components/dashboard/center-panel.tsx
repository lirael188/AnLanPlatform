import Link from "next/link"
import DamScene from "./DamScene"

function CoordOverlay() {
  const rows = [
    { k: "X", v: "12.4" },
    { k: "Y", v: "45.2" },
    { k: "Z", v: "8.7" },
    { k: "θ", v: "45°" },
  ]
  return (
    <div className="absolute right-4 top-4 rounded-md border border-tech-cyan/40 bg-background/70 px-3 py-2 font-mono text-sm backdrop-blur">
      {rows.map((r) => (
        <div key={r.k} className="flex items-center justify-between gap-4 leading-relaxed">
          <span className="text-tech-cyan">{r.k}:</span>
          <span className="tabular-nums text-foreground">{r.v}</span>
        </div>
      ))}
    </div>
  )
}

function AlarmFloat() {
  return (
    <div className="animate-alarm absolute bottom-4 left-1/2 w-[min(80%,440px)] -translate-x-1/2 rounded-md border-2 bg-tech-red/15 px-4 py-2.5 backdrop-blur">
      <div className="flex items-center gap-3">
        <span className="text-xl text-tech-red">🚨</span>
        <p className="text-sm leading-snug text-foreground">
          <span className="font-bold text-tech-red">大裂隙预警：</span>
          3号闸门左侧区域检测到 0.8mm 物理裂缝，建议立即复核
        </p>
      </div>
    </div>
  )
}

interface MaterialCapsuleProps {
  label: string
  value: number
  detail: string
  from: string
  to: string
  warn?: string
}

function MaterialCapsule({ label, value, detail, from, to, warn }: MaterialCapsuleProps) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-16 w-5 overflow-hidden rounded-full border border-panel-border/60 bg-grid-line">
        <div
          className="absolute bottom-0 left-0 w-full rounded-full"
          style={{
            height: `${value}%`,
            backgroundImage: `linear-gradient(to top, ${from}, ${to})`,
            transition: "height 1s ease",
          }}
        />
      </div>
      <div className="leading-tight">
        <div className="flex items-baseline gap-1.5">
          <span className="text-xs text-foreground">{label}</span>
          <span className="text-sm font-bold tabular-nums text-tech-cyan">{value}%</span>
        </div>
        <div className="text-[11px] text-muted-foreground">{detail}</div>
        {warn && <div className="text-[10px] text-tech-amber">提示：{warn}</div>}
      </div>
    </div>
  )
}

export function CenterPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      {/* 3D twin viewport */}
      <div className="tech-panel relative flex-1 overflow-hidden rounded-md">
        <DamScene />
        <CoordOverlay />
        <AlarmFloat />
      </div>

      {/* material console + remote control */}
      <div className="tech-panel rounded-md p-3">
        <div className="mb-2 flex items-center gap-2">
          <span className="inline-block h-3 w-1 rounded-full bg-tech-cyan tech-glow" />
          <h2 className="text-sm font-semibold tracking-wide text-foreground">物料仓储与远程控制台</h2>
        </div>
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-6">
            <MaterialCapsule
              label="储水量"
              value={78}
              detail="3.2 吨"
              from="oklch(0.55 0.14 235)"
              to="oklch(0.85 0.13 200)"
            />
            <MaterialCapsule
              label="棕刚玉磨料"
              value={45}
              detail="1.1 吨"
              warn="请及时补料"
              from="oklch(0.45 0.12 280)"
              to="oklch(0.78 0.13 230)"
            />
            <MaterialCapsule
              label="防腐漆料"
              value={92}
              detail="450 升"
              from="oklch(0.6 0.2 35)"
              to="oklch(0.85 0.15 80)"
            />
          </div>

          <Link
            href="/remote-control"
            className="group flex shrink-0 items-center gap-2 rounded-md border border-tech-cyan/60 bg-tech-cyan/10 px-4 py-3 text-sm font-semibold text-tech-cyan transition hover:bg-tech-cyan/20 tech-glow"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
              <rect x="7" y="2" width="10" height="20" rx="2" />
              <path d="M11 18h2" />
            </svg>
            远程控制实时监控
          </Link>
        </div>
      </div>
    </div>
  )
}
