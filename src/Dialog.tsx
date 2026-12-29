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
    return () => element.close()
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
