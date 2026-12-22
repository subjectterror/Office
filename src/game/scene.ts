import { PALETTE } from './palette'
import { HUD_HEIGHT, ROOM_HEIGHT, ROOM_SCALE, ROOM_WIDTH, VIEW_HEIGHT, VIEW_WIDTH } from './constants'
import { drawRoom } from './tiles'
import { drawHud } from './hud'

type Ctx = CanvasRenderingContext2D

export class RoomScene {
  private buffer: HTMLCanvasElement
  private bufferCtx: Ctx
  private lastTime = -1
  private fps = 0
  private frameCount = 0
  private fpsAccum = 0

  constructor(private ctx: Ctx) {
    ctx.imageSmoothingEnabled = false

    this.buffer = document.createElement('canvas')
    this.buffer.width = ROOM_WIDTH
    this.buffer.height = ROOM_HEIGHT
    this.bufferCtx = this.buffer.getContext('2d')!
    this.bufferCtx.imageSmoothingEnabled = false
  }

  update(_dt: number) {
    // Этап 1: сцена статична — обновлять состояние нечего.
  }

  render() {
    drawRoom(this.bufferCtx)

    this.ctx.fillStyle = PALETTE.black
    this.ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT)

    this.ctx.imageSmoothingEnabled = false
    this.ctx.drawImage(
      this.buffer,
      0,
      0,
      ROOM_WIDTH,
      ROOM_HEIGHT,
      0,
      HUD_HEIGHT,
      ROOM_WIDTH * ROOM_SCALE,
      ROOM_HEIGHT * ROOM_SCALE
    )

    drawHud(this.ctx, this.fps)
  }

  tick(timestamp: number) {
    if (this.lastTime < 0) this.lastTime = timestamp
    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1)
    this.lastTime = timestamp

    this.update(dt)
    this.render()

    this.frameCount++
    this.fpsAccum += dt
    if (this.fpsAccum >= 0.5) {
      this.fps = Math.round(this.frameCount / this.fpsAccum)
      this.frameCount = 0
      this.fpsAccum = 0
    }
  }
}