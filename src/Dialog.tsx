import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { Icon } from './Art'
import type { Language } from './content'
import { counter } from './counter'

interface DialogProps {
  lang: Language
  onDismiss: () => void
  labelledBy: string
  className: string
  children: ReactNode
}

export default function Dialog({ lang, onDismiss, labelledBy, className, children }: DialogProps) {
  const modal = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const element = modal.current!
    element.showModal()
    const viewport = window.visualViewport
    function fit() {
      if (!viewport) return
      // On iOS the software keyboard can shrink only the visible region.
      // Leave pinch zoom free to move over the page.
      const zoomed = Math.abs(viewport.scale - 1) > 0.01
      const top = zoomed ? 0 : Math.max(0, viewport.offsetTop)
      const height = zoomed ? innerHeight : viewport.height
      element.style.setProperty('--visible-height', height + 'px')
      element.style.setProperty('--visible-top', top + 'px')
      element.toggleAttribute('data-short', height < 510)
    }
    fit()
    viewport?.addEventListener('resize', fit)
    viewport?.addEventListener('scroll', fit)
    return () => {
      viewport?.removeEventListener('resize', fit)
      viewport?.removeEventListener('scroll', fit)
      element.close()
    }
  }, [])

  return (
    <dialog
      className={`dialog ${className}`}
      ref={modal}
      aria-labelledby={labelledBy}
      onCancel={onDismiss}
      onClick={(e) => {
        if (e.target === e.currentTarget) onDismiss()
      }}
    >
      <div className="dialog-inner relative">
        <button className="circle close" aria-label={counter[lang].close} onClick={onDismiss}>
          <Icon name="close" />
        </button>
        {children}
      </div>
    </dialog>
  )
}
