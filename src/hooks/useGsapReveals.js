import { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Wires scroll-triggered animations across the page:
 *  - [data-reveal]        → blur + rise-in as it enters the viewport (batched)
 *  - [data-reveal-stagger] children → staggered rise-in
 *  - [data-parallax]      → subtle scrubbed parallax (speed via data-parallax)
 *
 * Call once, after the DOM content has mounted.
 */
export function useGsapReveals(depsReady = true) {
  useEffect(() => {
    if (!depsReady) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    const ctx = gsap.context(() => {
      // Blur + rise reveals (batched so many elements share triggers)
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 88%',
        onEnter: (batch) =>
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 1,
            ease: 'power3.out',
            stagger: 0.09,
            overwrite: true,
          }),
      })
      gsap.set('[data-reveal]', { opacity: 0, y: 44, filter: 'blur(8px)' })

      // Staggered groups
      gsap.utils.toArray('[data-reveal-stagger]').forEach((group) => {
        const kids = group.children
        gsap.set(kids, { opacity: 0, y: 40, filter: 'blur(6px)' })
        ScrollTrigger.create({
          trigger: group,
          start: 'top 85%',
          onEnter: () =>
            gsap.to(kids, {
              opacity: 1, y: 0, filter: 'blur(0px)',
              duration: 0.9, ease: 'power3.out', stagger: 0.08, overwrite: true,
            }),
        })
      })

      // Parallax
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.2
        gsap.to(el, {
          yPercent: -speed * 100,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        })
      })
    })

    // ensure triggers measure correctly after images/fonts settle
    const t = setTimeout(() => ScrollTrigger.refresh(), 400)
    return () => { clearTimeout(t); ctx.revert() }
  }, [depsReady])
}
