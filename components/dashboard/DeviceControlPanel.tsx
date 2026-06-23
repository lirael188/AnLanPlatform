"use client"

import { useState } from "react"
import { Maximize2, ExternalLink, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface DeviceControlPanelProps {
  className?: string
}

export function DeviceControlPanel({ className }: DeviceControlPanelProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [iframeRef, setIframeRef] = useState<HTMLIFrameElement | null>(null)

  const handleIframeLoad = () => {
    setIsLoading(false)
  }

  const handleFullscreen = () => {
    if (iframeRef) {
      if (iframeRef.requestFullscreen) {
        iframeRef.requestFullscreen()
      } else if ((iframeRef as any).webkitRequestFullscreen) {
        ;(iframeRef as any).webkitRequestFullscreen()
      } else if ((iframeRef as any).mozRequestFullScreen) {
        ;(iframeRef as any).mozRequestFullScreen()
      }
    }
  }

  const handleOpenInNewWindow = () => {
    window.open("http://192.168.43.166:5000/", "_blank")
  }

  return (
    <div className={cn("relative flex flex-col h-full", className)}>
      <header className="flex items-center justify-between gap-3 border-b border-panel-border/60 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-1 rounded-full bg-tech-cyan tech-glow" />
          <h2 className="text-base font-semibold tracking-wide text-foreground">实时远程控制台</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleFullscreen}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-panel-border/60 bg-panel/50 text-muted-foreground transition-all hover:bg-tech-cyan/20 hover:border-tech-cyan/50 hover:text-tech-cyan"
            title="全屏"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <button
            onClick={handleOpenInNewWindow}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-panel-border/60 bg-panel/50 text-muted-foreground transition-all hover:bg-tech-cyan/20 hover:border-tech-cyan/50 hover:text-tech-cyan"
            title="新窗口打开"
          >
            <ExternalLink className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="flex-1 relative rounded-md border border-panel-border/60 bg-panel overflow-hidden">
        <span className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-tech-cyan/70" />
        <span className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-tech-cyan/70" />
        <span className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-tech-cyan/70" />
        <span className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-tech-cyan/70" />

        {isLoading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-panel/80 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="h-8 w-8 text-tech-cyan animate-spin" />
              <p className="text-sm text-muted-foreground tracking-wide">正在连接控制台...</p>
            </div>
          </div>
        )}

        <iframe
          ref={setIframeRef}
          src="http://192.168.43.166:5000/"
          className="h-full w-full border-none"
          allow="camera; microphone; autoplay; encrypted-media; fullscreen"
          sandbox="allow-same-origin allow-scripts allow-forms"
          onLoad={handleIframeLoad}
          title="控制台"
        />
      </div>
    </div>
  )
}