import { useEffect, useRef, useState } from 'react'

// Counts from 0 → value when scrolled into view. Respects reduced-motion.
export default function Counter({ value, suffix = '', prefix = '', duration = 1800, decimals = 0 }) {
  const ref = useRef(null)
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value)
      return
    }
    let raf
    let started = false
    const run = (start) => (now) => {
      const p = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - p, 3)
      setDisplay(value * eased)
      if (p < 1) raf = requestAnimationFrame(run(start))
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true
          raf = requestAnimationFrame((t) => run(t)(t))
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => { obs.disconnect(); cancelAnimationFrame(raf) }
  }, [value, duration])

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString(undefined, { maximumFractionDigits: decimals, minimumFractionDigits: decimals })}
      {suffix}
    </span>
  )
}
