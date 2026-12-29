import { useEffect, type RefObject } from 'react'

// Keep the first view unobstructed. After leaving the hero, a deliberate upward
// gesture brings the same navigation back within reach, including its language switch.
export function useReturnNav(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const header = ref.current!
    const small = matchMedia('(max-width: 999px)')
    let previous = window.scrollY
    let distance = 0
    let frame = 0
    let returning = false
    let jumping = false
    let release = 0

    function clearJump() {
      jumping = false
      clearTimeout(release)
    }
    function followLink(event: Event) {
      if (!(event.target instanceof Element) || !event.target.closest('a[href^="#"]')) return
      jumping = true
      returning = false
      distance = 0
      header.removeAttribute('data-visible')
      clearTimeout(release)
      release = window.setTimeout(clearJump, 1300)
    }
    function update() {
      frame = 0
      const y = Math.max(0, window.scrollY)
      const step = y - previous
      previous = y
      if (!small.matches || y <= 1) {
        returning = false
        distance = 0
        header.removeAttribute('data-away')
        header.removeAttribute('data-returned')
        header.removeAttribute('data-visible')
        return
      }
      if (!header.hasAttribute('data-away')) {
        if (y < Math.max(174, innerHeight * 0.45)) return
        header.setAttribute('data-away', '')
        distance = 0
      }
      if (jumping || document.querySelector('dialog[open]')) return
      if (step * distance < 0) distance = 0
      distance += step
      if (distance < -36) returning = true
      if (distance > 18) returning = false
      if (header.hasAttribute('data-visible') !== returning) {
        if (returning) header.setAttribute('data-returned', '')
        header.toggleAttribute('data-visible', returning)
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    small.addEventListener('change', schedule)
    document.addEventListener('click', followLink)
    document.addEventListener('wheel', clearJump, { passive: true })
    document.addEventListener('touchstart', clearJump, { passive: true })
    document.addEventListener('keydown', clearJump)
    return () => {
      clearJump()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      small.removeEventListener('change', schedule)
      document.removeEventListener('click', followLink)
      document.removeEventListener('wheel', clearJump)
      document.removeEventListener('touchstart', clearJump)
      document.removeEventListener('keydown', clearJump)
    }
  }, [ref])
}
