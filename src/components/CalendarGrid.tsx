import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import DayCell from './DayCell'
import { WEEKDAYS_SHORT, buildGridCells, isSameDay, isStrictlyBetween, sortedRange } from '../utils/calendarUtils'

interface Props {
  viewYear: number
  viewMonth: number
  today: Date
  rangeStart: Date | null
  rangeEnd: Date | null
  direction: number
  onDayClick: (d: Date) => void
  dayHasNote: (d: Date) => boolean
}

export default function CalendarGrid({
  viewYear, viewMonth, today, rangeStart, rangeEnd, direction, onDayClick, dayHasNote,
}: Props) {
  const cells = useMemo(() => buildGridCells(viewYear, viewMonth), [viewYear, viewMonth])

  const [selStart, selEnd] = useMemo(
    () => rangeStart && rangeEnd ? sortedRange(rangeStart, rangeEnd) : [rangeStart, null],
    [rangeStart, rangeEnd]
  )

  return (
    <div className="px-5 pt-5 pb-3">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-1">
        {WEEKDAYS_SHORT.map((d, i) => (
          <div key={d} className="weekday-label" style={{ color: i >= 5 ? '#f87171' : undefined }}>
            {d}
          </div>
        ))}
      </div>

      {/* Animated day grid */}
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={`grid-${viewYear}-${viewMonth}`}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.22, ease: 'easeOut' } }}
          exit={{ opacity: 0, x: direction > 0 ? -16 : 16, transition: { duration: 0.16, ease: 'easeIn' } }}
          className="days-grid"
        >
          {cells.map(({ date, isCurrentMonth }, idx) => {
            const dow         = date.getDay()
            const isStart     = isSameDay(date, selStart)
            const isEnd       = !!selEnd && isSameDay(date, selEnd)
            const inRange     = !!(selStart && selEnd && isStrictlyBetween(date, selStart, selEnd))
            const prevDate    = cells[idx - 1]?.date
            const nextDate    = cells[idx + 1]?.date
            const isPrevStart = inRange && !!prevDate && isSameDay(prevDate, selStart)
            const isNextEnd   = inRange && !!nextDate && !!selEnd && isSameDay(nextDate, selEnd)

            return (
              <DayCell
                key={date.toISOString()}
                date={date}
                isCurrentMonth={isCurrentMonth}
                isToday={isSameDay(date, today)}
                isStart={isStart}
                isEnd={isEnd}
                isInRange={inRange}
                isPrevStart={isPrevStart}
                isNextEnd={isNextEnd}
                hasNote={dayHasNote(date)}
                isWeekend={dow === 0 || dow === 6}
                viewMonth={viewMonth}
                onClick={() => onDayClick(date)}
              />
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
