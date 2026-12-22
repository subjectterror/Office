import { PALETTE } from './palette'
import { ROOM_WIDTH } from './constants'

type Ctx = CanvasRenderingContext2D

function rect(ctx: Ctx, color: string, x: number, y: number, w: number, h: number) {
  ctx.fillStyle = color
  ctx.fillRect(x, y, w, h)
}

function drawCeiling(ctx: Ctx) {
  // потолок Армстронг: панели 32×16, одна полоса 16px
  rect(ctx, PALETTE.offWhite, 0, 0, ROOM_WIDTH, 16)

  ctx.fillStyle = PALETTE.gray
  for (let x = 32; x < ROOM_WIDTH; x += 32) {
    ctx.fillRect(x, 0, 1, 16)
  }

  ctx.fillStyle = PALETTE.silver
  ctx.fillRect(0, 15, ROOM_WIDTH, 1)
}

function drawWall(ctx: Ctx) {
  // верхняя часть стены — светлые обои
  rect(ctx, PALETTE.wallpaperLight, 0, 16, ROOM_WIDTH, 32)

  // молдинг под потолком
  ctx.fillStyle = PALETTE.beigeShadow
  ctx.fillRect(0, 16, ROOM_WIDTH, 1)

  // декоративная полоска (chair rail)
  rect(ctx, PALETTE.ochreDark, 0, 48, ROOM_WIDTH, 4)

  // нижняя панель — обои темнее
  rect(ctx, PALETTE.wallpaper, 0, 52, ROOM_WIDTH, 10)

  // плинтус
  rect(ctx, PALETTE.woodDark, 0, 62, ROOM_WIDTH, 2)
}

function drawFloor(ctx: Ctx) {
  rect(ctx, PALETTE.linoleum, 0, 64, ROOM_WIDTH, 16)

  // контактная тень у стены
  ctx.fillStyle = PALETTE.linoleumDark
  ctx.fillRect(0, 64, ROOM_WIDTH, 1)

  // вертикальные швы плиток
  ctx.fillStyle = PALETTE.linoleumDark
  for (let x = 16; x < ROOM_WIDTH; x += 16) {
    ctx.fillRect(x, 64, 1, 16)
  }

  // лёгкие блики
  ctx.fillStyle = PALETTE.bone
  for (let x = 8; x < ROOM_WIDTH; x += 16) {
    ctx.fillRect(x, 70, 2, 1)
    ctx.fillRect(x + 4, 75, 1, 1)
  }
}

function drawDoor(ctx: Ctx) {
  const x = 10
  const y = 16
  const w = 24
  const h = 48

  rect(ctx, PALETTE.woodDark, x, y, w, h)
  rect(ctx, PALETTE.steelBlue, x + 2, y + 2, w - 4, h - 4)
  rect(ctx, PALETTE.navyDark, x + 5, y + 4, w - 10, 8)
  ctx.fillStyle = PALETTE.steelBlue
  ctx.fillRect(x + 6, y + 5, 4, 1)
  rect(ctx, PALETTE.ochre, x + w - 6, y + 26, 2, 2)
}

function drawWindow(ctx: Ctx) {
  const x = 72
  const y = 20
  const w = 44
  const h = 24

  rect(ctx, PALETTE.silver, x, y, w, h)
  rect(ctx, PALETTE.navyDark, x + 2, y + 2, w - 4, h - 4)

  ctx.fillStyle = PALETTE.bone
  for (let sy = y + 3; sy < y + h - 2; sy += 4) {
    ctx.fillRect(x + 3, sy, w - 6, 2)
  }

  rect(ctx, PALETTE.wood, x - 1, y + h, w + 2, 2)
  ctx.fillStyle = PALETTE.beigeShadow
  ctx.fillRect(x + w - 4, y + h + 2, 1, 6)
  ctx.fillStyle = PALETTE.ochre
  ctx.fillRect(x + w - 4, y + h + 8, 1, 1)
}

export function drawRoom(ctx: Ctx) {
  drawCeiling(ctx)
  drawWall(ctx)
  drawFloor(ctx)
  drawDoor(ctx)
  drawWindow(ctx)
}