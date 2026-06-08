const items = ['SINNR', 'DROP 001', 'COMING SOON', 'NO RESTOCK', 'LIMITED RELEASE']

export default function Marquee({ className = '' }) {
  const track = [...items, ...items, ...items, ...items]

  return (
    <div
      className={`overflow-hidden border-y border-white/10 bg-black py-3 ${className}`}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max items-center gap-12 whitespace-nowrap">
        {track.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="font-display text-sm tracking-[0.4em] text-white/80 md:text-base"
          >
            {item}
            <span className="mx-12 text-white/20">/</span>
          </span>
        ))}
      </div>
    </div>
  )
}
