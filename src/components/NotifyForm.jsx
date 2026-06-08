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
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white">
          YOU&apos;RE ON THE LIST.
        </p>
        <p className="mt-2 font-mono text-[11px] text-white/50">
          Drop 001 notification confirmed for {email}.
        </p>
      </motion.div>
    )
  }

  return (
    <form id={id} onSubmit={handleSubmit} className={className}>
      <div className={`flex ${compact ? 'flex-col gap-4 sm:flex-row' : 'flex-col gap-4 sm:flex-row'}`}>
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
            className="w-full border border-white/20 bg-transparent px-5 py-4 font-mono text-sm uppercase tracking-[0.22em] text-white placeholder:text-white/30 outline-none transition-colors duration-200 focus:border-white/50"
          />
        </div>
        <button
          type="submit"
          className="w-full cursor-pointer border border-white/20 bg-white/5 px-8 py-4 font-mono text-sm uppercase tracking-[0.2em] text-white transition-all duration-200 hover:-translate-x-0.5 hover:bg-white hover:text-black sm:w-auto"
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
            className="mt-3 font-mono text-[12px] text-white/60"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </form>
  )
}
