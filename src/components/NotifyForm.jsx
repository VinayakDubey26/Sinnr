import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function NotifyForm({
  id = 'notify-form',
  className = '',
  compact = false,
  onSuccess,
}) {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }

    setSubmitted(true)
    onSuccess?.(email)
  }

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className={`border border-white/20 bg-white/5 px-6 py-5 ${className}`}
      >
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white">
          You&apos;re on the list.
        </p>
        <p className="mt-2 font-mono text-[11px] text-white/50">
          Drop 001 notification confirmed for {email}.
        </p>
      </motion.div>
    )
  }

  return (
    <form id={id} onSubmit={handleSubmit} className={className}>
      <div className={`flex ${compact ? 'flex-col gap-3 sm:flex-row' : 'flex-col gap-4'}`}>
        <div className="flex-1">
          <label htmlFor={`${id}-email`} className="sr-only">
            Email address
          </label>
          <input
            id={`${id}-email`}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="YOUR@EMAIL.COM"
            className="w-full border border-white/20 bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-wider text-white placeholder:text-white/30 outline-none transition-colors focus:border-white/50"
          />
        </div>
        <button
          type="submit"
          className="cursor-pointer border border-white bg-white px-8 py-3 font-mono text-xs uppercase tracking-[0.2em] text-black transition-all hover:bg-transparent hover:text-white"
        >
          Notify Me
        </button>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 font-mono text-[11px] text-white/60"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
