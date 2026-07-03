import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

// A layer of soft glowing orbs that parallax with the cursor at different
// depths — the "objects that move as I move my mouse" effect. Themed via the
// global --hue variable so they shift color with each section.
const ORBS = [
  { size: 320, top: '12%', left: '8%', depth: 40, color: 'var(--accent3)' },
  { size: 240, top: '62%', left: '18%', depth: 70, color: 'var(--accent2)' },
  { size: 400, top: '30%', left: '72%', depth: 30, color: 'var(--accent)' },
  { size: 180, top: '78%', left: '82%', depth: 90, color: 'var(--accent3)' },
  { size: 260, top: '8%', left: '52%', depth: 55, color: 'var(--accent2)' },
]

function Orb({ mx, my, size, top, left, depth, color }) {
  const x = useTransform(mx, (v) => v * (depth / 100))
  const y = useTransform(my, (v) => v * (depth / 100))
  return (
    <motion.div
      className="orb"
      style={{ x, y, width: size, height: size, top, left, background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
    />
  )
}

export default function FloatingOrbs() {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 20 })
  const my = useSpring(rawY, { stiffness: 60, damping: 20 })

  useEffect(() => {
    const move = (e) => {
      rawX.set(e.clientX - window.innerWidth / 2)
      rawY.set(e.clientY - window.innerHeight / 2)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [rawX, rawY])

  return (
    <div className="orbs">
      {ORBS.map((o, i) => (
        <Orb key={i} mx={mx} my={my} {...o} />
      ))}
    </div>
  )
}
