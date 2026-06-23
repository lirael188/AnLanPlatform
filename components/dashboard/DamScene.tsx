"use client"

import React, { useRef } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { useGLTF, OrbitControls, Environment, Float, Center } from "@react-three/drei"

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url)
  const modelRef = useRef<any>()

  // 缓慢自动旋转
  useFrame((state, delta) => {
    if (modelRef.current) modelRef.current.rotation.y += delta * 0.01
  })

  // 遍历模型材质，赋予全息蓝光效果
  scene.traverse((child: any) => {
    if (child.isMesh) {
      child.material.color.set("#00d4ff") // 设置蓝色
      child.material.emissive.set("#0044ff") // 设置发光
      child.material.emissiveIntensity = 2 // 发光强度
      child.material.transparent = true
      child.material.opacity = 0.8
    }
  })

  return (
    <Center position={[6,0,-5]}>
      <primitive ref={modelRef} object={scene} scale={0.5} />
    </Center>
  )
}

export default function DamScene() {
  return (
    <div className="h-full w-full rounded-xl bg-slate-950 overflow-hidden">
      <Canvas camera={{ position: [0, 12, 20], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
        <Environment preset="city" />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          <Model url="/dam.glb" />
        </Float>
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  )
}