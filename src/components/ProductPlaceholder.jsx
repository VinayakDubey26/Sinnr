export default function ProductPlaceholder({ title, className = '' }) {
  return (
    <div
      className={`relative overflow-hidden bg-[#111] ${className}`}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] via-transparent to-white/[0.02]" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 h-px w-full bg-white/10" />
        <div className="absolute top-2/4 left-0 h-px w-full bg-white/5" />
        <div className="absolute top-3/4 left-0 h-px w-full bg-white/10" />
        <div className="absolute top-0 left-1/4 h-full w-px bg-white/10" />
        <div className="absolute top-0 left-2/4 h-full w-px bg-white/5" />
        <div className="absolute top-0 left-3/4 h-full w-px bg-white/10" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/20">
          {title ? title.split(' ').slice(-2).join(' ') : 'SINNR'}
        </span>
      </div>
      <div className="absolute right-0 bottom-0 left-0 h-1/3 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  )
}
