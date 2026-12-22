// Палитра «Офис 2000х» — 24 цвета.
// Тёплые серые, бежевые, CRT-зелёный, охра и тёмно-синий.

export const PALETTE = {
  // нейтральные / тёплые серые
  black: '#0b0c0a',
  ink: '#12140f',
  charcoal: '#23251f',
  stone: '#3b3d35',
  gray: '#6b6b5f',
  silver: '#a3a393',
  bone: '#d3d1c2',
  offWhite: '#ecead9',

  // бежевые / обои
  beigeShadow: '#7f7052',
  beige: '#ab9a72',
  wallpaper: '#c4b48a',
  wallpaperLight: '#ded1a9',

  // охра / дерево
  ochre: '#c08b3e',
  ochreDark: '#8a5f28',
  wood: '#a06a34',
  woodDark: '#6b4522',

  // CRT-зелёный
  crtGreen: '#54d56e',
  crtGreenDark: '#2c8c42',
  crtGreenSoft: '#86e596',

  // тёмно-синий
  navy: '#1d2c4a',
  navyDark: '#131b30',
  steelBlue: '#3d4f66',

  // линолеум / пол
  linoleum: '#8a7f6a',
  linoleumDark: '#655c4b'
} as const

export type PaletteColor = keyof typeof PALETTE