import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// Custom cursor: an instant dot + a lagging ring that grows over interactive
// elements. Disabled on touch devices (no fine pointer).
export default function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const scale = useMotionValue(1)

  const ringX = useSpring(x, { stiffness: 280, damping: 30, mass: 0.5 })
  const ringY = useSpring(y, { stiffness: 280, damping: 30, mass: 0.5 })
  const ringScale = useSpring(scale, { stiffness: 300, damping: 22 })

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!fine) return
    document.body.classList.add('has-custom-cursor')

    const move = (e) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const isInteractive = (t) =>
      t && t.closest && t.closest('a, button, .card, .chip, [data-cursor], input, textarea')
    const over = (e) => { if (isInteractive(e.target)) scale.set(2.6) }
    const out = (e) => { if (isInteractive(e.target)) scale.set(1) }
    const down = () => scale.set(0.7)
    const up = (e) => scale.set(isInteractive(e.target) ? 2.6 : 1)

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    window.addEventListener('mouseout', out)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
      window.removeEventListener('mouseout', out)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
    }
  }, [x, y, scale])

  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} />
      <motion.div className="cursor-ring" style={{ x: ringX, y: ringY, scale: ringScale }} />
    </>
  )
}
