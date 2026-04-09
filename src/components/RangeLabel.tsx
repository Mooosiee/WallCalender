import { AnimatePresence, motion } from 'framer-motion'
import { ACCENT_COLORS, SelectionPhase, sortedRange, formatShort, daysBetween } from '../utils/calendarUtils'

interface Props {
  rangeStart: Date | null
  rangeEnd: Date | null
  phase: SelectionPhase
  viewMonth: number
}

export default function RangeLabel({ rangeStart, rangeEnd, phase, viewMonth }: Props) {
  const accent = ACCENT_COLORS[viewMonth]

  let content: React.ReactNode = (
    <span className="text-[var(--text-muted)]">Click any date to select</span>
  )

  if (phase === 'selecting' && rangeStart) {
    content = (
      <>
        <span className="font-medium" style={{ color: accent }}>{formatShort(rangeStart)}</span>
        <span className="text-[var(--text-muted)] ml-1.5">— pick an end date</span>
      </>
    )
  }

  if (phase === 'complete' && rangeStart && rangeEnd) {
    const [s, e] = sortedRange(rangeStart, rangeEnd)
    const days   = daysBetween(s, e)
    content = (
      <>
        <span className="font-medium" style={{ color: accent }}>{formatShort(s)}</span>
        <span className="text-[var(--text-muted)] mx-1.5">→</span>
        <span className="font-medium" style={{ color: accent }}>{formatShort(e)}</span>
        <span className="text-[var(--text-muted)] ml-2 text-[10px]">{days} day{days !== 1 ? 's' : ''}</span>
      </>
    )
  }

  return (
    <div className="px-5 pb-3 min-h-[22px]">
      <AnimatePresence mode="wait">
        <motion.p
          key={`${phase}-${rangeStart?.toDateString()}-${rangeEnd?.toDateString()}`}
          initial={{ opacity: 0, y: 3 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="text-[11px] m-0 tracking-wide"
        >
          {content}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}
