import { PALETTE } from './palette'
import { HUD_HEIGHT, VIEW_WIDTH } from './constants'

type Ctx = CanvasRenderingContext2D

const GLYPHS: Record<string, string[]> = {
  '0': ['111', '101', '101', '101', '111'],
  '1': ['010', '110', '010', '010', '111'],
  '2': ['111', '001', '111', '100', '111'],
  '3': ['111', '001', '111', '001', '111'],
  '4': ['101', '101', '111', '001', '001'],
  '5': ['111', '100', '111', '001', '111'],
  '6': ['111', '100', '111', '101', '111'],
  '7': ['111', '001', '010', '010', '010'],
  '8': ['111', '101', '111', '101', '111'],
  '9': ['111', '101', '111', '001', '111'],
  F: ['111', '100', '111', '100', '100'],
  P: ['111', '101', '111', '100', '100'],
  S: ['111', '100', '111', '001', '111'],
  O: ['111', '101', '101', '101', '111'],
  I: ['111', '010', '010', '010', '111'],
  C: ['111', '100', '100', '100', '111'],
  E: ['111', '100', '111', '100', '111'],
  ' ': ['000', '000', '000', '000', '000']
}

function drawGlyph(ctx: Ctx, ch: string, x: number, y: number, color: string) {
  const rows = GLYPHS[ch]
  if (!rows) return
  ctx.fillStyle = color
  for (let ry = 0; ry < 5; ry++) {
    const row = rows[ry]
    for (let rx = 0; rx < 3; rx++) {
      if (row[rx] === '1') ctx.fillRect(x + rx, y + ry, 1, 1)
    }
  }
}

function drawText(ctx: Ctx, text: string, x: number, y: number, color: string) {
  let cx = x
  for (const ch of text) {
    drawGlyph(ctx, ch, cx, y, color)
    cx += 4
  }
}

export function drawHud(ctx: Ctx, fps: number) {
  ctx.fillStyle = PALETTE.ink
  ctx.fillRect(0, 0, VIEW_WIDTH, HUD_HEIGHT)

  ctx.fillStyle = PALETTE.charcoal
  ctx.fillRect(0, HUD_HEIGHT - 1, VIEW_WIDTH, 1)

  drawText(ctx, 'FPS', 4, 6, PALETTE.crtGreen)
  drawText(ctx, String(fps).padStart(3, ' '), 20, 6, PALETTE.offWhite)

  const title = 'OFFICE 2000'
  const tx = VIEW_WIDTH - 4 - title.length * 4
  drawText(ctx, title, tx, 6, PALETTE.silver)
}