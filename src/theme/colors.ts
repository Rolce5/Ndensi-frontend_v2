
export const colors = {
  leaf: '#1f7a4d',
  leafDeep: '#0f3d2a',
  leafSoft: '#e4f2ea',

  aqua: '#0e6ba8',
  aquaDeep: '#084468',
  aquaSoft: '#e1f0fa',

  gold: '#d9a21b',
  goldSoft: '#fbf1d4',

  ink: '#12261c',
  mute: '#5b6b62',
  line: '#e2e8e3',
  paper: '#f6f8f5',

  ok: '#1b7a43',
  warn: '#a96a05',
  warnSoft: '#fdf0d8',

  bad: '#b83227',
  badSoft: '#fbe6e3',

  white: '#ffffff',
  black: '#000000',
} as const;

export type ColorToken = keyof typeof colors;
