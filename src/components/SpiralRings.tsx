export default function SpiralRings() {
  return (
    <div className="rings-bar flex items-center justify-center gap-[13px] py-[9px] px-6">
      {Array.from({ length: 22 }).map((_, i) => (
        <div
          key={i}
          className="relative flex-shrink-0"
          style={{
            width: 13, height: 17,
            borderRadius: '50% 50% 38% 38%',
            border: '1.5px solid var(--ring-border)',
            background: 'var(--card-bg)',
          }}
        >
          <div
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              bottom: -3, width: 1.5, height: 4,
              background: 'var(--ring-border)',
              borderRadius: '0 0 1px 1px',
            }}
          />
        </div>
      ))}
    </div>
  )
}
