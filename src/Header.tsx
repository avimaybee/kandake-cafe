import { useReturnNav } from './useReturnNav'
import Wordmark from './Wordmark'
import { useEffect, useRef, useState } from 'react'
import { content, languages, type Language, type LanguageProps } from './content'
import { Icon } from './Art'
import { mark } from './images'

export function Brand({ label }: { label: string }) {
  return (
    <a
      className="brand inline-flex items-center gap-2"
      href="#top"
      aria-label={`Kandake Café — ${label}`}
    >
      <img width="52" height="40" alt="" src={mark} />
      <Wordmark />
    </a>
  )
}

export default function Header({ lang, onLanguageChange }: LanguageProps) {
  const t = content[lang]
  const [panel, setPanel] = useState<'language' | 'navigation' | null>(null)
  const header = useRef<HTMLElement>(null)
  useReturnNav(header)
  const languageButton = useRef<HTMLButtonElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!panel) return
    const dismiss = (e: Event) => {
      if (!(e.target instanceof Node)) return
      if (panel === 'language' && !languageButton.current?.parentElement?.contains(e.target))
        setPanel(null)
      if (
        panel === 'navigation' &&
        !menuButton.current?.contains(e.target) &&
        !header.current?.querySelector('#mobile-navigation')?.contains(e.target)
      )
        setPanel(null)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setPanel(null)
      const trigger = panel === 'language' ? languageButton : menuButton
      trigger.current?.focus()
    }
    const reset = () => setPanel(null)
    const desktop = window.matchMedia('(min-width: 1000px)')
    desktop.addEventListener('change', reset)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      desktop.removeEventListener('change', reset)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [panel])

  return (
    <header
      ref={header}
      className="header flex items-center justify-between"
      onClick={(e) => {
        if (e.target instanceof Element && e.target.closest('a')) setPanel(null)
      }}
    >
      <Brand label={t.home} />
      <nav className="desktop-links" aria-label={t.navigate}>
        {Object.entries(t.nav)
          .filter(([id]) => id !== 'visit')
          .map(([id, label]) => (
            <a key={id} className="nav-link" href={`#${id}`}>
              {label}
            </a>
          ))}
      </nav>
      <div className="header-actions flex items-center">
        <div className="relative">
          <button
            ref={languageButton}
            aria-expanded={panel === 'language'}
            aria-controls="language-list"
            aria-label={`${lang.toUpperCase()} · ${t.language} · ${languages[lang]}`}
            onClick={() => setPanel(panel === 'language' ? null : 'language')}
            className="language-toggle flex items-center gap-1.5 uppercase"
          >
            <Icon name="globe" size={18} />
            {lang}
            <Icon name="more" size={14} />
          </button>
          <ul
            id="language-list"
            className="dropdown language-list absolute"
            hidden={panel !== 'language'}
          >
            {Object.entries(languages).map(([code, name]) => (
              <li key={code}>
                <button
                  lang={code}
                  aria-pressed={lang === code}
                  className="flex w-full items-center justify-between gap-5"
                  onClick={() => {
                    onLanguageChange(code as Language)
                    setPanel(null)
                    languageButton.current?.focus()
                  }}
                >
                  {name}
                  {code === lang && <Icon name="check" size={16} />}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <a href="#visit" className="button header-visit">
          <Icon name="pin" size={18} />
          {t.nav.visit}
        </a>
        <button
          className="mobile-trigger"
          ref={menuButton}
          aria-expanded={panel === 'navigation'}
          aria-controls="mobile-navigation"
          aria-label={t.navigate}
          onClick={() => setPanel(panel === 'navigation' ? null : 'navigation')}
        >
          <Icon name={panel === 'navigation' ? 'close' : 'hamburger'} size={25} />
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="dropdown mobile-links"
        aria-label={t.navigate}
        hidden={panel !== 'navigation'}
      >
        {Object.entries(t.nav).map(([id, label]) => (
          <a key={id} className="flex items-center justify-between" href={`#${id}`}>
            {label}
            <Icon name="down" size={22} />
          </a>
        ))}
      </nav>
    </header>
  )
}
