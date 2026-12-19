import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'

// Pipeline stages: commit -> build -> test (fan-out) -> report
const STAGES: [number, number, number][] = [
  [-3.2, 0, 0],
  [-1.6, 0.4, 0.3],
  [0, 1.2, -0.2],
  [0, 0, 0.2],
  [0, -1.2, -0.3],
  [1.8, 0.2, 0.2],
  [3.3, 0, 0],
]
const EDGES: [number, number][] = [[0, 1], [1, 2], [1, 3], [1, 4], [2, 5], [3, 5], [4, 5], [5, 6]]

function readColor(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  try { return new THREE.Color(v || fallback) } catch { return new THREE.Color(fallback) }
}

function Graph({ active }: { active: boolean }) {
  const group = useRef<THREE.Group>(null)
  const meshes = useRef<(THREE.Mesh | null)[]>([])
  const color = useMemo(() => readColor('--primary', '#64ffda'), [])
  const lines = useMemo(() => EDGES.map(([a, b]) => [STAGES[a], STAGES[b]] as [number[], number[]]), [])

  useFrame((state, dt) => {
    if (!active || !group.current) return
    const t = state.clock.elapsedTime
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.5, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.3, 0.05)
    meshes.current.forEach((m, i) => {
      if (!m) return
      m.position.y = STAGES[i][1] + Math.sin(t * 0.8 + i) * 0.12
      const s = 1 + 0.15 * Math.sin(t * 2 - i * 0.9)
      m.scale.setScalar(s)
    })
    void dt
  })

  return (
    <group ref={group}>
      {STAGES.map((p, i) => (
        <mesh key={i} position={p} ref={(el) => { meshes.current[i] = el }}>
          <icosahedronGeometry args={[0.18, 1]} />
          <meshBasicMaterial color={color} wireframe />
        </mesh>
      ))}
      {lines.map((pts, i) => (
        <Line key={i} points={pts as unknown as [number, number, number][]} color={color} transparent opacity={0.35} lineWidth={1} />
      ))}
    </group>
  )
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null)
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [tabVisible, setTabVisible] = useState(true)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = matchMedia('(pointer: coarse)').matches
    setEnabled(!reduce && !coarse && window.innerWidth >= 768)
    const onVis = () => setTabVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onVis)
    return () => document.removeEventListener('visibilitychange', onVis)
  }, [])

  useEffect(() => {
    if (!enabled || !wrap.current) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting))
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [enabled])

  if (!enabled) return null
  const active = visible && tabVisible
  return (
    <div ref={wrap} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={active ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 10], fov: 50 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
        eventSource={document.body}
        eventPrefix="client"
      >
        <Graph active={active} />
      </Canvas>
    </div>
  )
}
