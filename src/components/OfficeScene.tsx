import { useEffect, useRef } from 'react'
import { RoomScene } from '../game/scene'

export default function OfficeScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const scene = new RoomScene(ctx)

    let raf = 0
    const loop = (timestamp: number) => {
      scene.tick(timestamp)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="office-scene"
      width={320}
      height={180}
      aria-label="Пиксель-арт сцена офиса"
    />
  )
}