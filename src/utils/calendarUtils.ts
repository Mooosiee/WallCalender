// ─── Constants ───────────────────────────────────────────────────────────────

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export const WEEKDAYS_SHORT = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

/** One hero image per month (Unsplash, free to use) */
export const HERO_IMAGES: { url: string; credit: string }[] = [
  { url: 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=700&q=80', credit: 'Winter Snow' },
  { url: 'https://images.unsplash.com/photo-1491982883790-ead7c97a047e?q=80&w=794&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', credit: 'February Mist' },
  { url: 'https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?w=700&q=80', credit: 'Spring Bloom' },
  { url: 'https://images.unsplash.com/photo-1618057241678-d1e2cf63aa26?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', credit: 'April Flowers' },
  { url: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=700&q=80', credit: 'May Forest' },
  { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=700&q=80', credit: 'June Beach' },
  { url: 'https://images.unsplash.com/photo-1504701954957-2010ec3bcec1?w=700&q=80', credit: 'July Coast' },
  { url: 'https://plus.unsplash.com/premium_photo-1669689974044-cfcc2265dbcf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', credit: 'August Hills' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=700&q=80', credit: 'September Peaks' },
  { url: 'https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?w=700&q=80', credit: 'October Leaves' },
  { url: 'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?w=700&q=80', credit: 'November Fog' },
  { url: 'https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=700&q=80', credit: 'December Frost' },
]

/** Accent color per month — used for selection highlight, dots, tags */
export const ACCENT_COLORS: string[] = [
  '#3b82f6', // Jan  – blue
  '#8b5cf6', // Feb  – violet
  '#10b981', // Mar  – emerald
  '#f59e0b', // Apr  – amber
  '#06b6d4', // May  – cyan
  '#f97316', // Jun  – orange
  '#ef4444', // Jul  – red
  '#84cc16', // Aug  – lime
  '#6366f1', // Sep  – indigo
  '#d97706', // Oct  – amber-dark
  '#64748b', // Nov  – slate
  '#0ea5e9', // Dec  – sky
]

/** Basic holiday markers (month-index → day → label) */
export const HOLIDAYS: Record<string, string> = {
  '0-1':  "New Year's Day",
  '1-14': "Valentine's Day",
  '2-8':  "Women's Day",
  '3-22': 'Earth Day',
  '4-1':  'Labour Day',
  '6-4':  'Independence Day',
  '9-31': 'Halloween',
  '11-25':'Christmas Day',
  '11-31':"New Year's Eve",
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Note {
  id: string
  text: string
  createdAt: number
}

export type NotesStore = Record<string, Note[]>

export type SelectionPhase = 'idle' | 'selecting' | 'complete'

export interface GridCell {
  date: Date
  isCurrentMonth: boolean
}

// ─── Date helpers ─────────────────────────────────────────────────────────────

export function isSameDay(a: Date | null, b: Date | null): boolean {
  if (!a || !b) return false
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth()    === b.getMonth()    &&
    a.getDate()     === b.getDate()
  )
}

export function isStrictlyBetween(d: Date, start: Date, end: Date): boolean {
  const t = d.getTime()
  const s = Math.min(start.getTime(), end.getTime())
  const e = Math.max(start.getTime(), end.getTime())
  return t > s && t < e
}

export function sortedRange(a: Date, b: Date): [Date, Date] {
  return a <= b ? [a, b] : [b, a]
}

export function daysBetween(a: Date, b: Date): number {
  return Math.round(Math.abs(a.getTime() - b.getTime()) / 86_400_000) + 1
}

export function formatShort(d: Date): string {
  return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`
}

export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate()
}

/** Returns 0-based Monday offset for the first day of the month */
export function getMonFirstOffset(year: number, month: number): number {
  return (new Date(year, month, 1).getDay() + 6) % 7
}

// ─── Storage keys ──────────────────────────────────────────────────────────────

export function dateKey(d: Date): string {
  return `day:${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
}

export function monthKey(year: number, month: number): string {
  return `month:${year}-${month}`
}

export function rangeKey(start: Date, end: Date): string {
  const [s, e] = sortedRange(start, end)
  return `range:${dateKey(s)}::${dateKey(e)}`
}

// ─── Misc ─────────────────────────────────────────────────────────────────────

export function uid(): string {
  return Math.random().toString(36).slice(2, 9)
}

/** Build the full grid of cells (Mon-based, 6 weeks max) */
export function buildGridCells(year: number, month: number): GridCell[] {
  const offset      = getMonFirstOffset(year, month)
  const daysInMonth = getDaysInMonth(year, month)
  const prevTotal   = getDaysInMonth(year, month - 1)
  const cells: GridCell[] = []

  for (let i = offset - 1; i >= 0; i--) {
    cells.push({ date: new Date(year, month - 1, prevTotal - i), isCurrentMonth: false })
  }
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ date: new Date(year, month, i), isCurrentMonth: true })
  }
  const fill = (7 - (cells.length % 7)) % 7
  for (let i = 1; i <= fill; i++) {
    cells.push({ date: new Date(year, month + 1, i), isCurrentMonth: false })
  }
  return cells
}
