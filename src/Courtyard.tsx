import Wordmark from './Wordmark'
import { CafeScript, Flower, Icon } from './Art'
import Guests from './Greetings'
import { Panorama, Sun } from './Sky'
import { content, type LanguageProps } from './content'
import pastry from './artwork/cornetto.webp'
import daisies from './artwork/daisies.webp'
import bean from './artwork/bean.webp'

interface HeroProps extends LanguageProps {
  evening: boolean
  toggle: () => void
}

export default function Courtyard({ lang, onLanguageChange, evening, toggle }: HeroProps) {
  const t = content[lang]
  return (
    <section data-scene className="courtyard relative text-center" aria-labelledby="title">
      <Panorama />
      <Sun lang={lang} evening={evening} toggle={toggle} />
      <div className="hero-copy absolute flex flex-col items-center">
        <a className="location-label inline-flex items-center gap-2" href="#visit">
          <Flower />
          {t.location}
          <Flower />
        </a>
        <h1 id="title" className="hero-title" aria-label="Kandake Café">
          <Wordmark />
          <span className="sr-only">Kandake Café</span>
          <CafeScript />
        </h1>
        <p className="intro">{t.intro}</p>
        <a className="button hero-cta" href="#menu">
          {t.explore}
          <Icon name="down" size={20} />
        </a>
      </div>
      <svg className="clip-shapes" aria-hidden="true" width="0" height="0">
        <defs>
          <clipPath id="courtyard-edge" clipPathUnits="objectBoundingBox">
            <path d="M0 0H1V.851Q.5 .717 0 .862Z" />
          </clipPath>
          <clipPath id="small-courtyard-edge" clipPathUnits="objectBoundingBox">
            <path d="M0 0H1V.882Q.5 .797 0 .889Z" />
          </clipPath>
        </defs>
      </svg>
      <Guests lang={lang} onLanguageChange={onLanguageChange} />
      <div className="still-life" aria-hidden="true">
        <img className="hero-croissant" alt="" width="560" height="539" src={pastry} />
        <img className="hero-flowers" alt="" width="510" height="524" src={daisies} />
        {[1, 2, 3].map((id) => (
          <img alt="" key={id} src={bean} className={`hero-bean bean-${id}`} />
        ))}
      </div>
      <a className="scroll-cue" href="#story" aria-label={t.nav.story}>
        <svg
          viewBox="0 0 64 80"
          aria-hidden="true"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path pathLength="1" d="M22 4c22 8 36 32 17 36-12 2-22-12-9-13 22-1 13 31 1 43" />
          <path d="M23 50c0 8 5 23 5 24l22-12" />
        </svg>
      </a>
    </section>
  )
}
