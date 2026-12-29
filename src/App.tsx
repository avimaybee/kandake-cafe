import { useEffect, useState } from 'react'
import Header from './Header'
import Story from './Story'
import Menu, { Ribbon } from './Menu'
import Events from './Events'
import Reviews from './Reviews'
import Visit from './Visit'
import Courtyard from './Courtyard'
import { useJourney } from './useJourney'
import { content, type Language } from './content'

function initialLanguage(): Language {
  const lang = new URLSearchParams(window.location.search).get('lang')
  return lang === 'ro' || lang === 'hu' ? lang : 'en'
}

export default function App() {
  const [lang, setLang] = useState<Language>(initialLanguage)
  const t = content[lang]
  const [evening, setEvening] = useState(false)
  useJourney()

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.title
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', `${t.intro} ${t.location}.`)
    if (window.location.protocol === 'file:') return
    const url = new URL(window.location.href)
    if (lang === 'en') url.searchParams.delete('lang')
    else url.searchParams.set('lang', lang)
    window.history.replaceState(null, '', url)
  }, [lang, t])

  return (
    <div id="top" data-evening={evening}>
      <a className="skip-link" href="#main">
        {t.skip}
      </a>
      <Header lang={lang} onLanguageChange={setLang} />
      <main id="main">
        <div className="arrival linen">
          <Courtyard
            lang={lang}
            onLanguageChange={setLang}
            evening={evening}
            toggle={() => setEvening(!evening)}
          />
          <Story lang={lang} />
          <Ribbon lang={lang} />
        </div>
        <Menu lang={lang} />
        <Events lang={lang} />
        <Reviews lang={lang} />
      </main>
      <Visit lang={lang} />
    </div>
  )
}
