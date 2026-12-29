import { useRef, type MouseEvent, type PointerEvent } from 'react'

// Recognise horizontal intent while native vertical panning and pinch zoom stay available.
export function useSwipe(step: (increment: number) => void) {
  const press = useRef<{ x: number; y: number; id: number } | null>(null)
  const swiped = useRef(false)
  return {
    onPointerDown(e: PointerEvent) {
      swiped.current = false
      press.current =
        e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY, id: e.pointerId } : null
    },
    onPointerUp(e: PointerEvent) {
      if (press.current?.id !== e.pointerId) return
      const dx = e.clientX - press.current.x
      const dy = e.clientY - press.current.y
      press.current = null
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) {
        swiped.current = true
        step(dx < 0 ? 1 : -1)
      }
    },
    onPointerCancel() {
      press.current = null
    },
    onClickCapture(e: MouseEvent) {
      if (swiped.current && e.detail) {
        e.preventDefault()
        e.stopPropagation()
      }
    },
  }
}
