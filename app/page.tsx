import { HeaderBar } from "@/components/dashboard/header-bar"
import { LeftPanel } from "@/components/dashboard/left-panel"
import { CenterPanel } from "@/components/dashboard/center-panel"
import { RightPanel } from "@/components/dashboard/right-panel"

export default function Page() {
  return (
    <main className="flex h-screen w-full flex-col overflow-hidden bg-background">
      <HeaderBar />

      {/* 三栏布局 2.5 : 5 : 2.5 */}
      <div
        className="grid min-h-0 flex-1 gap-3 p-3"
        style={{ gridTemplateColumns: "2.5fr 5fr 2.5fr" }}
      >
        <div className="min-h-0">
          <LeftPanel />
        </div>
        <div className="min-h-0">
          <CenterPanel />
        </div>
        <div className="min-h-0">
          <RightPanel />
        </div>
      </div>
    </main>
  )
}
