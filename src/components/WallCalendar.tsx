import { useCalendar } from '../hooks/useCalendar'
import SpiralRings  from './SpiralRings'
import HeroPanel    from './HeroPanel'
import CalendarGrid from './CalendarGrid'
import RangeLabel   from './RangeLabel'
import NotesPanel   from './NotesPanel'

export default function WallCalendar() {
  const {
    today, viewYear, viewMonth, rangeStart, rangeEnd,
    phase, direction, activeKey,
    prevMonth, nextMonth, handleDayClick,
    getNotes, addNote, updateNote, deleteNote, dayHasNote,
  } = useCalendar()

  return (
    <div className="page-bg flex items-center justify-center p-6 md:p-10">
      <div className="calendar-card w-full max-w-[820px]">
        <SpiralRings />

        {/* Hero — full width */}
        <HeroPanel
          year={viewYear}
          month={viewMonth}
          direction={direction}
          onPrev={prevMonth}
          onNext={nextMonth}
        />

        {/* Notes | Grid */}
        <div className="calendar-bottom">
          <div className="notes-col">
            <NotesPanel
              viewYear={viewYear}
              viewMonth={viewMonth}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              phase={phase}
              notesKey={activeKey}
              notes={getNotes(activeKey)}
              onAdd={addNote}
              onUpdate={updateNote}
              onDelete={deleteNote}
            />
          </div>

          <div className="grid-col">
            <CalendarGrid
              viewYear={viewYear}
              viewMonth={viewMonth}
              today={today}
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              direction={direction}
              onDayClick={handleDayClick}
              dayHasNote={dayHasNote}
            />
            <RangeLabel
              rangeStart={rangeStart}
              rangeEnd={rangeEnd}
              phase={phase}
              viewMonth={viewMonth}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
