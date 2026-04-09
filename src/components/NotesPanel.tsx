import { useRef, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Note, MONTHS, ACCENT_COLORS,
  SelectionPhase, sortedRange, formatShort, daysBetween,
} from '../utils/calendarUtils'

interface NoteRowProps {
  note: Note
  accent: string
  autoFocus: boolean
  onUpdate: (text: string) => void
  onDelete: () => void
  onEnter: () => void
}

function NoteRow({ note, autoFocus, onUpdate, onDelete, onEnter }: NoteRowProps) {
  const ref = useRef<HTMLInputElement>(null)
  useEffect(() => { if (autoFocus) ref.current?.focus() }, [autoFocus])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.14 }}
      className="note-line group flex items-center gap-2 py-1.5"
    >
      <input
        ref={ref}
        type="text"
        value={note.text}
        onChange={e => onUpdate(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' && note.text.trim()) { e.preventDefault(); onEnter() }
        }}
        placeholder="·"
        className="flex-1 bg-transparent border-none outline-none text-[12px] font-light
                   placeholder-[var(--text-muted)] text-[var(--text-primary)]"
        style={{ padding: '1px 0' }}
      />
      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-60 hover:!opacity-100 transition-opacity
                   bg-transparent border-none text-[var(--text-muted)] text-[10px] flex-shrink-0"
      >
        ✕
      </button>
    </motion.div>
  )
}

interface Props {
  viewYear: number
  viewMonth: number
  rangeStart: Date | null
  rangeEnd: Date | null
  phase: SelectionPhase
  notesKey: string
  notes: Note[]
  onAdd: (key: string) => void
  onUpdate: (key: string, id: string, text: string) => void
  onDelete: (key: string, id: string) => void
}

export default function NotesPanel({
  viewYear, viewMonth, rangeStart, rangeEnd, phase,
  notesKey, notes, onAdd, onUpdate, onDelete,
}: Props) {
  const accent = ACCENT_COLORS[viewMonth]

  let contextLabel = `${MONTHS[viewMonth]} ${viewYear}`
  let tagLabel = 'Month'
  if (phase === 'complete' && rangeStart && rangeEnd) {
    const [s, e] = sortedRange(rangeStart, rangeEnd)
    contextLabel  = `${formatShort(s)} – ${formatShort(e)}`
    tagLabel      = `${daysBetween(s, e)}d`
  } else if (phase === 'selecting' && rangeStart) {
    contextLabel = formatShort(rangeStart)
    tagLabel     = 'Day'
  }

  return (
    <div className="flex flex-col h-full p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-[9px] font-semibold tracking-[2px] uppercase text-[var(--text-muted)]">
          Notes
        </span>
        <AnimatePresence mode="wait">
          <motion.span
            key={notesKey}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.14 }}
            className="glass-chip text-[9px] font-semibold px-2.5 py-0.5 tracking-wide"
            style={{ color: accent }}
          >
            {tagLabel}
          </motion.span>
        </AnimatePresence>
      </div>

      {/* Context */}
      <AnimatePresence mode="wait">
        <motion.p
          key={contextLabel}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.14 }}
          className="text-[10px] italic mb-4 font-light"
          style={{ color: 'var(--text-muted)' }}
        >
          {contextLabel}
        </motion.p>
      </AnimatePresence>

      {/* Note lines */}
      <div className="notes-scroll flex-1 flex flex-col overflow-y-auto">
        <AnimatePresence>
          {Array.from({ length: Math.max(8, notes.length) }).map((_, i) => {
            const note = notes[i]
            return note ? (
              <NoteRow
                key={note.id}
                note={note}
                accent={accent}
                autoFocus={i === notes.length - 1 && note.text === ''}
                onUpdate={t => onUpdate(notesKey, note.id, t)}
                onDelete={() => onDelete(notesKey, note.id)}
                onEnter={() => onAdd(notesKey)}
              />
            ) : (
              <div
                key={`b-${i}`}
                className="note-line cursor-text"
                style={{ height: 30 }}
                onClick={() => onAdd(notesKey)}
              />
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
