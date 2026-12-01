export const CURRENCY = 'XAF'
export const fmt = (n: number) => new Intl.NumberFormat('fr-FR').format(Math.round(n)).replace(/\u202f|\u00a0/g, ' ') + ' ' + CURRENCY