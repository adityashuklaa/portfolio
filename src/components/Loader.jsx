import { useEffect, useState } from 'react'

export default function Loader() {
  const [pct, setPct] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let v = 0
    const id = setInterval(() => {
      v += Math.random() * 12 + 4
      if (v >= 100) {
        v = 100
        clearInterval(id)
        setTimeout(() => setDone(true), 500)
      }
      setPct(Math.floor(v))
    }, 120)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`loader ${done ? 'hide' : ''}`}>
      <div className="num">{pct}%</div>
      <div className="bar">
        <i style={{ width: `${pct}%` }} />
      </div>
      <div className="label">Spinning up the galaxy</div>
    </div>
  )
}
