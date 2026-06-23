"use client"

import type { ReactNode } from "react"

interface SceneMountProps {
  /**
   * === 3D 接入接口 ===
   * 后续直接把 <Canvas> ...（@react-three/fiber）作为 children 传入即可，
   * 例如：
   *
   *   <SceneMount>
   *     <Canvas camera={{ position: [0, 2, 8] }}>
   *       <GateModel />
   *       <DroneTrajectory />
   *     </Canvas>
   *   </SceneMount>
   *
   * 传入 children 后下方的占位网格会自动隐藏。
   */
  children?: ReactNode
}

export function SceneMount({ children }: SceneMountProps) {
  if (children) {
    return <div className="absolute inset-0">{children}</div>
  }

  // Default placeholder shown until the 3D Canvas is mounted.
  return (
    <div className="grid-bg absolute inset-0 flex items-center justify-center">
      {/* radial floor glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 70%, oklch(0.5 0.12 235 / 18%), transparent 70%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-dashed border-tech-cyan/50 bg-panel">
          <svg viewBox="0 0 24 24" className="h-9 w-9 text-tech-cyan" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 2 3 7v10l9 5 9-5V7l-9-5Z" strokeLinejoin="round" />
            <path d="M3 7l9 5 9-5M12 12v10" strokeLinejoin="round" />
          </svg>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-foreground">3D 闸门智能孪生模型</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Three.js / @react-three/fiber 接入区（已预留 &lt;SceneMount&gt; 接口）
          </p>
        </div>
      </div>
    </div>
  )
}
