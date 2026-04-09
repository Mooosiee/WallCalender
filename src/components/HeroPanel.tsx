import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { HERO_IMAGES, MONTHS, ACCENT_COLORS } from '../utils/calendarUtils'

interface Props {
  year: number
  month: number
  direction: number
  onPrev: () => void
  onNext: () => void
}

const imgVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
  center: {
    x: 0, opacity: 1,
    transition: { x: { type: 'tween', duration: 0.38, ease: [0.25, 0.46, 0.45, 0.94] }, opacity: { duration: 0.28 } },
  },
  exit: (dir: number) => ({
    x: dir > 0 ? '-35%' : '35%', opacity: 0,
    transition: { x: { type: 'tween', duration: 0.28, ease: [0.55, 0, 1, 0.45] }, opacity: { duration: 0.22 } },
  }),
}

export default function HeroPanel({ year, month, direction, onPrev, onNext }: Props) {
  const hero   = HERO_IMAGES[month]
  const accent = ACCENT_COLORS[month]
  const [locked, setLocked] = useState(false)

  const safePrev = useCallback(() => { if (!locked) { setLocked(true); onPrev() } }, [locked, onPrev])
  const safeNext = useCallback(() => { if (!locked) { setLocked(true); onNext() } }, [locked, onNext])

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.repeat) return
      if (e.key === 'ArrowLeft')  safePrev()
      if (e.key === 'ArrowRight') safeNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [safePrev, safeNext])

  return (
    <div className="relative w-full overflow-hidden" style={{ height: 272, background: '#0d0c0b' }}>
      {/* Hero image */}
      <AnimatePresence mode="wait" custom={direction} onExitComplete={() => setLocked(false)}>
        <motion.img
          key={`${year}-${month}`}
          src={hero.url}
          alt={hero.credit}
          custom={direction}
          variants={imgVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="hero-img"
          style={{ objectPosition: 'center 35%', opacity: 0.88 }}
        />
      </AnimatePresence>

      {/* Gradient layers */}
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.22) 60%, rgba(0,0,0,0.55) 100%)' }} />
      <div className="absolute inset-0 pointer-events-none z-[1]"
        style={{ background: 'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, transparent 50%)' }} />

      {/* Nav buttons */}
      <div className="absolute top-4 left-4 flex gap-2 z-10">
        {[{ fn: safePrev, icon: '←' }, { fn: safeNext, icon: '→' }].map(({ fn, icon }) => (
          <button
            key={icon}
            onClick={fn}
            disabled={locked}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm
                       transition-all duration-200 disabled:opacity-40"
            style={{
              border: '1px solid rgba(255,255,255,0.3)',
              background: 'rgba(255,255,255,0.1)',
              backdropFilter: 'blur(10px)',
            }}
            onMouseEnter={e => { if (!locked) e.currentTarget.style.background = 'rgba(255,255,255,0.22)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.1)' }}
          >
            {icon}
          </button>
        ))}
      </div>

      {/* Month label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`lbl-${year}-${month}`}
          className="absolute bottom-5 right-6 text-right z-10"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.32, delay: 0.1, ease: 'easeOut' } }}
          exit={{ opacity: 0, y: -5, transition: { duration: 0.18 } }}
        >
          <p className="text-white/60 text-[10px] font-light tracking-[4px] uppercase mb-0.5">{year}</p>
          <p className="font-playfair text-white text-[38px] font-semibold leading-none tracking-tight"
            style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}>
            {MONTHS[month]}
          </p>
          <div className="mt-2 h-[2px] rounded-full ml-auto" style={{ width: 36, background: accent }} />
        </motion.div>
      </AnimatePresence>

      {/* Keyboard hint */}
      <p className="absolute bottom-2 right-6 z-10 text-white/20 text-[9px] tracking-widest">← → keys</p>

      {/* Photo credit */}
      <p className="absolute bottom-2 left-4 z-10 text-white/18 text-[9px] tracking-wider uppercase"
        style={{ color: 'rgba(255,255,255,0.18)' }}>
        {hero.credit} · Unsplash
      </p>
    </div>
  )
}
