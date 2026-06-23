import { Panel } from "./panel"
import { WaterBall } from "./water-ball"
import { FlipStat } from "./flip-stat"

function WeatherCard({ label, value, unit }: { label: string; value: string; unit: string }) {
  return (
    <div className="flex flex-col items-center rounded-md border border-panel-border/50 bg-panel px-2 py-2 text-center">
      <div className="text-[11px] text-muted-foreground">{label}</div>
      <div className="mt-0.5 flex items-baseline gap-1">
        <span className="text-lg font-bold tabular-nums text-tech-cyan">{value}</span>
        <span className="text-[10px] text-muted-foreground">{unit}</span>
      </div>
    </div>
  )
}

function BatteryBar({ value }: { value: number }) {
  const cells = 10
  const active = Math.round((value / 100) * cells)
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-6 items-center gap-[3px] rounded border border-panel-border/70 bg-panel px-1">
        {Array.from({ length: cells }).map((_, i) => {
          const on = i < active
          const color =
            i < 3 ? "var(--tech-red)" : i < 6 ? "var(--tech-amber)" : "var(--tech-green)"
          return (
            <span
              key={i}
              className="h-3.5 w-1.5 rounded-[1px]"
              style={{ backgroundColor: on ? color : "var(--grid-line)" }}
            />
          )
        })}
        <span className="ml-0.5 h-2 w-1 rounded-sm bg-panel-border" />
      </div>
      <span className="text-sm font-bold tabular-nums text-tech-green">{value}%</span>
    </div>
  )
}

function HealthBar({ value }: { value: number }) {
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-grid-line">
      <div
        className="h-full rounded-full bg-gradient-to-r from-tech-green to-tech-cyan"
        style={{ width: `${value}%`, transition: "width 1s ease" }}
      />
    </div>
  )
}

export function RightPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <Panel title="环境气象监测看板" bodyClassName="flex flex-col items-center gap-3">
        {/* 水位线动态球体置顶 */}
        <WaterBall level={62.4} warning={65.0} size={150} />
        {/* 气压 / 温度 / 粉尘浓度 置于其下方 */}
        <div className="grid w-full grid-cols-3 gap-2">
          <WeatherCard label="气压" value="1011" unit="hPa" />
          <WeatherCard label="温度" value="26.8" unit="℃" />
          <WeatherCard label="粉尘浓度" value="45" unit="mg/m³" />
        </div>
      </Panel>

      <Panel title="—" bodyClassName="flex flex-col gap-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-xs" style={{ color: 'rgb(201, 195, 202)' }}>无人机电量</span>
            <span className="text-[11px] text-muted-foreground">预计续航 22 min</span>
          </div>
          <BatteryBar value={82} />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-xs" style={{ color: 'rgb(201, 195, 202)' }}>喷嘴状态</span>
            <span className="font-bold text-tech-green">剩余寿命：91%</span>
          </div>
          <HealthBar value={91} />
          <div className="mt-1 text-[10px] text-muted-foreground">累计作业时长：12 h</div>
        </div>
      </Panel>

      <Panel title="作业运维统计看板" className="flex-1" bodyClassName="flex flex-col justify-center gap-4">
        <FlipStat label="历史检查" value={142} />
        <FlipStat label="自动化养护" value={28} />
      </Panel>
    </div>
  )
}
