import { motion } from 'framer-motion'
import { HOLIDAYS, ACCENT_COLORS } from '../utils/calendarUtils'

interface Props {
  date: Date
  isCurrentMonth: boolean
  isToday: boolean
  isStart: boolean
  isEnd: boolean
  isInRange: boolean
  isPrevStart: boolean
  isNextEnd: boolean
  hasNote: boolean
  isWeekend: boolean
  viewMonth: number
  onClick: () => void
}

export default function DayCell({
  date, isCurrentMonth, isToday, isStart, isEnd, isInRange,
  isPrevStart, isNextEnd, hasNote, isWeekend, viewMonth, onClick,
}: Props) {
  const accent  = ACCENT_COLORS[viewMonth]
  const holiday = HOLIDAYS[`${date.getMonth()}-${date.getDate()}`]
  const isSingle = isStart && isEnd

  // Border radius — pill ends for range, full pill for single
  let radius = '0.5rem'
  if (!isSingle) {
    if (isStart)           radius = '0.5rem 0 0 0.5rem'
    else if (isEnd)        radius = '0 0.5rem 0.5rem 0'
    else if (isInRange) {
      if (isPrevStart)     radius = '0.5rem 0 0 0.5rem'
      else if (isNextEnd)  radius = '0 0.5rem 0.5rem 0'
      else                 radius = '0'
    }
  }

  const isSelected = isStart || isEnd

  return (
    <motion.button
      whileTap={{ scale: 0.88 }}
      onClick={onClick}
      title={holiday}
      aria-label={`${date.toDateString()}${holiday ? ' – ' + holiday : ''}`}
      className="day-cell"
      style={{
        borderRadius: radius,
        background: isSelected ? accent : isInRange ? `${accent}18` : 'transparent',
        color: isSelected ? '#fff'
          : isToday     ? accent
          : isWeekend && isCurrentMonth ? '#f87171'
          : 'inherit',
        fontWeight: isSelected ? 500 : isToday ? 600 : 400,
        opacity: isCurrentMonth ? 1 : 0.22,
      }}
    >
      <span className={isToday && !isSelected ? 'underline underline-offset-2 decoration-[1.5px]' : ''}>
        {date.getDate()}
      </span>

      {/* Holiday pip — top right */}
      {holiday && isCurrentMonth && (
        <span
          className="absolute top-[3px] right-[4px] text-[5px] leading-none"
          style={{ color: isSelected ? 'rgba(255,255,255,0.7)' : accent }}
        >●</span>
      )}

      {/* Note indicator — bottom center */}
      {hasNote && isCurrentMonth && (
        <span
          className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[3px] h-[3px] rounded-full"
          style={{ background: isSelected ? 'rgba(255,255,255,0.8)' : '#d4a843' }}
        />
      )}
    </motion.button>
  )
}
