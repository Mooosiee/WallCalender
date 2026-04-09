import { useState, useCallback, useEffect, useMemo } from 'react'
import {
  Note, NotesStore, SelectionPhase,
  dateKey, monthKey, rangeKey, sortedRange, uid,
} from '../utils/calendarUtils'

const LS_KEY = 'wall_calendar_v1_notes'

function loadNotes(): NotesStore {
  try {
    const raw = localStorage.getItem(LS_KEY)
    return raw ? (JSON.parse(raw) as NotesStore) : {}
  } catch {
    return {}
  }
}

function persistNotes(notes: NotesStore) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(notes))
  } catch { /* quota exceeded – silently fail */ }
}

export function useCalendar() {
  const today = useMemo(() => new Date(), [])

  const [viewYear,  setViewYear]  = useState(today.getFullYear())
  const [viewMonth, setViewMonth] = useState(today.getMonth())
  const [rangeStart, setRangeStart] = useState<Date | null>(null)
  const [rangeEnd,   setRangeEnd]   = useState<Date | null>(null)
  const [phase, setPhase] = useState<SelectionPhase>('idle')
  const [notes, setNotes] = useState<NotesStore>({})
  const [direction, setDirection] = useState(0) // -1 prev / +1 next, for animation

  // Hydrate from localStorage once
  useEffect(() => { setNotes(loadNotes()) }, [])

  // ── Navigation ──────────────────────────────────────────────────────────────

  const prevMonth = useCallback(() => {
    setDirection(-1)
    setViewMonth(m => {
      if (m === 0) { setViewYear(y => y - 1); return 11 }
      return m - 1
    })
    setRangeStart(null); setRangeEnd(null); setPhase('idle')
  }, [])

  const nextMonth = useCallback(() => {
    setDirection(1)
    setViewMonth(m => {
      if (m === 11) { setViewYear(y => y + 1); return 0 }
      return m + 1
    })
    setRangeStart(null); setRangeEnd(null); setPhase('idle')
  }, [])

  // ── Selection ───────────────────────────────────────────────────────────────

  const handleDayClick = useCallback((d: Date) => {
    if (phase === 'idle' || phase === 'complete') {
      setRangeStart(new Date(d))
      setRangeEnd(null)
      setPhase('selecting')
    } else {
      // phase === 'selecting'
      if (rangeStart && d.toDateString() === rangeStart.toDateString()) {
        // tap same day → clear
        setRangeStart(null); setRangeEnd(null); setPhase('idle')
      } else {
        setRangeEnd(new Date(d))
        setPhase('complete')
      }
    }
  }, [phase, rangeStart])

  // ── Derived selection helpers ────────────────────────────────────────────────

  const selStart = useMemo(
    () => (rangeStart && rangeEnd ? sortedRange(rangeStart, rangeEnd)[0] : rangeStart),
    [rangeStart, rangeEnd]
  )
  const selEnd = useMemo(
    () => (rangeStart && rangeEnd ? sortedRange(rangeStart, rangeEnd)[1] : null),
    [rangeStart, rangeEnd]
  )

  // ── Active notes key ────────────────────────────────────────────────────────

  const activeKey = useMemo((): string => {
    if (rangeStart && rangeEnd) return rangeKey(rangeStart, rangeEnd)
    if (rangeStart)             return dateKey(rangeStart)
    return monthKey(viewYear, viewMonth)
  }, [rangeStart, rangeEnd, viewYear, viewMonth])

  // ── Notes CRUD ───────────────────────────────────────────────────────────────

  const updateStore = useCallback((updated: NotesStore) => {
    setNotes(updated)
    persistNotes(updated)
  }, [])

  const getNotes = useCallback(
    (key: string): Note[] => notes[key] ?? [],
    [notes]
  )

  const addNote = useCallback((key: string) => {
    const prev = notes[key] ?? []
    updateStore({ ...notes, [key]: [...prev, { id: uid(), text: '', createdAt: Date.now() }] })
  }, [notes, updateStore])

  const updateNote = useCallback((key: string, id: string, text: string) => {
    const prev = notes[key] ?? []
    updateStore({ ...notes, [key]: prev.map(n => n.id === id ? { ...n, text } : n) })
  }, [notes, updateStore])

  const deleteNote = useCallback((key: string, id: string) => {
    const prev = notes[key] ?? []
    updateStore({ ...notes, [key]: prev.filter(n => n.id !== id) })
  }, [notes, updateStore])

  const dayHasNote = useCallback(
    (d: Date) => (notes[dateKey(d)] ?? []).some(n => n.text.trim() !== ''),
    [notes]
  )

  return {
    today, viewYear, viewMonth, rangeStart: selStart, rangeEnd: selEnd,
    phase, direction, activeKey,
    prevMonth, nextMonth, handleDayClick,
    getNotes, addNote, updateNote, deleteNote, dayHasNote,
  }
}
