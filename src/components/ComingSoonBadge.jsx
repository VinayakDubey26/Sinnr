export default function ComingSoonBadge({ className = '' }) {
  return (
    <span
      className={`inline-block border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-white/70 ${className}`}
    >
      Coming Soon
    </span>
  )
}
