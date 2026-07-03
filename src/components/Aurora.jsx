// Animated aurora glow layered over the 3D canvas. Its hue is driven by the
// global --hue variable (set per section in App), and because --hue is a
// registered <angle> custom property, the color shift animates smoothly.
export default function Aurora() {
  return (
    <div className="aurora" aria-hidden>
      <span className="aurora-blob a" />
      <span className="aurora-blob b" />
      <span className="aurora-blob c" />
    </div>
  )
}
