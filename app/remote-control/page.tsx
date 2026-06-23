import { HeaderBar } from "@/components/dashboard/header-bar"
import { DeviceControlPanel } from "@/components/dashboard/DeviceControlPanel"

export default function RemoteControlPage() {
  return (
    <main className="flex h-screen w-full flex-col overflow-hidden bg-background">
      <HeaderBar />
      
      <div className="flex-1 flex items-center justify-center p-4">
        <div 
          className="h-full w-full max-h-[900px] max-w-[1600px]"
          style={{ aspectRatio: '16/9' }}
        >
          <DeviceControlPanel className="h-full" />
        </div>
      </div>
    </main>
  )
}