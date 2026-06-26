// Shared, smoothed scroll progress (0..1) read by the 3D scene.
export const scroll = { target: 0, value: 0 }

// Shared normalized mouse position (-1..1), tracked globally so the 3D layer can
// stay pointer-events:none (keeping the HTML content fully clickable).
export const mouse = { x: 0, y: 0 }

if (typeof window !== 'undefined') {
  window.addEventListener(
    'mousemove',
    (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true }
  )
}

function update() {
  const doc = document.documentElement
  const max = Math.max(doc.scrollHeight, document.body.scrollHeight) - window.innerHeight
  scroll.target = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
}
