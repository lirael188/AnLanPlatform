import { Panel } from "./panel"
import { RustNeedleGauge } from "./rust-gauge"
import { CorrosionRadar } from "./corrosion-radar"
import { LiveLog } from "./live-log"

function AccuracyBar({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-muted-foreground">处理准确率</span>
        <span className="font-bold tabular-nums text-tech-green">{value}%</span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-grid-line">
        <div
          className="h-full rounded-full bg-gradient-to-r from-tech-blue via-tech-cyan to-tech-green tech-glow"
          style={{ width: `${value}%`, transition: "width 1s ease" }}
        />
      </div>
    </div>
  )
}

export function LeftPanel() {
  return (
    <div className="flex h-full flex-col gap-3">
      <Panel title="除锈效果评估看板" className="flex-1" bodyClassName="flex flex-col gap-4">
        {/* 锈迹比例圆圈（左） + 锈迹比例数值（右） */}
        <div className="flex items-center justify-between gap-3">
          <RustNeedleGauge value={14.2} max={30} />
          <div className="text-right leading-tight">
            <div className="text-sm text-muted-foreground">锈迹比例</div>
            <div className="text-3xl font-bold tabular-nums text-tech-green">14.2%</div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">安全门槛 &lt;15%</div>
          </div>
        </div>

        {/* 处理准确率（下） */}
        <AccuracyBar value={98.5} />

        <div>
          <div className="mb-1 text-xs text-muted-foreground">腐蚀度动态评级</div>
          <CorrosionRadar />
        </div>
      </Panel>

      <Panel title="实时动态日志" className="h-[34%]" bodyClassName="h-[calc(100%-2.5rem)]">
        <LiveLog />
      </Panel>
    </div>
  )
}
