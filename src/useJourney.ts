import { useLayoutEffect } from 'react'

const clamp = (n: number) => Math.max(0, Math.min(1, n))

/**
 * One clock for the whole street. Read the untransformed scene boxes together,
 * then write progress only to scenes with a changed value. No wheel/touch interception.
 */
export function useJourney() {
  useLayoutEffect(() => {
    // A fresh URL can include a fragment before React has mounted its target.
    // Leave history traversal to the browser and respect any early user scroll.
    const hash = location.hash
    const anchor = document.getElementById(hash.slice(1))
    const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined
    if (!anchor || hash === '#top' || nav?.type === 'back_forward') return

    let cancelled = false
    const align = () => anchor.scrollIntoView({ block: 'start', behavior: 'instant' })
    align()
    const initial = window.scrollY
    document.fonts.ready.then(() => {
      if (!cancelled && location.hash === hash && Math.abs(window.scrollY - initial) < 2) align()
    })
    return () => {
      cancelled = true
    }
  }, [])

  useLayoutEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]'))
    const runner = document.querySelector<SVGTextPathElement>('[data-runner]')
    const sky = document.querySelector<HTMLElement>('.panorama')
    let frame = 0
    let pointerFrame = 0
    let x = 0
    let y = 0

    function set(el: HTMLElement, name: string, value: number) {
      const next = value.toFixed(4)
      if (el.style.getPropertyValue(name) !== next) el.style.setProperty(name, next)
    }

    function update() {
      frame = 0
      const still = motion.matches
      const h = document.documentElement.clientHeight
      const bounds = nodes.map((el) => el.getBoundingClientRect())
      nodes.forEach((el, i) => {
        const { top, height } = bounds[i]
        set(el, '--arrive', still ? 1 : clamp((h - top) / (h * 0.72)))
        set(el, '--leave', still ? 0 : clamp(-top / Math.min(height, h)))
        const progress = still ? 0.5 : clamp((h - top) / (h + height))
        set(el, '--journey', progress)
        if (runner && el.contains(runner)) {
          const x = (1170 - progress * 750).toFixed(1)
          if (runner.getAttribute('startOffset') !== x) runner.setAttribute('startOffset', x)
        }
      })
      if (still && sky) {
        set(sky, '--look-x', 0)
        set(sky, '--look-y', 0)
      }
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function applyPointer() {
      pointerFrame = 0
      if (!sky || motion.matches) return
      set(sky, '--look-x', x)
      set(sky, '--look-y', y)
    }
    function move(event: PointerEvent) {
      if (motion.matches || !fine.matches || scrollY > innerHeight) return
      x = event.clientX / innerWidth - 0.5
      y = event.clientY / innerHeight - 0.5
      if (!pointerFrame) pointerFrame = requestAnimationFrame(applyPointer)
    }

    update()
    const resize = new ResizeObserver(queue)
    nodes.forEach((node) => resize.observe(node))
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('resize', queue)
    window.addEventListener('pageshow', queue)
    motion.addEventListener('change', queue)
    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(pointerFrame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('resize', queue)
      window.removeEventListener('pageshow', queue)
      motion.removeEventListener('change', queue)
      resize.disconnect()
    }
  }, [])
}
