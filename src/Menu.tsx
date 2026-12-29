import { useSwipe } from './useSwipe'
import { useState } from 'react'
import Dialog from './Dialog'
import { products, mark } from './images'
import { Icon, Flower } from './Art'
import { languages, type Language } from './content'
import sprig from './artwork/coffeeplant.webp'
import stems from './artwork/daisies.webp'
import { content } from './content'
import { counter, itemNames, drinks, phrases, type Item } from './counter'

function PhraseCard({ item, lang, onDismiss }: { item: Item; lang: Language; onDismiss: () => void }) {
  const [phrase, setPhrase] = useState(0)
  const t = counter[lang]
  const lines = phrases[item]
  const swipe = useSwipe((direction) => setPhrase((phrase + direction + lines.length) % lines.length))
  const order = [lang, ...(Object.keys(languages) as Language[]).filter((code) => code !== lang)]

  return (
    <Dialog
      className="phrase-card text-center"
      lang={lang}
      onDismiss={onDismiss}
      labelledBy="phrase-title"
    >
      <img src={products[item]} alt="" width="104" height="104" />
      <p className="eyebrow justify-center">{t.order}</p>
      <h3 id="phrase-title">{itemNames[item][lang]}</h3>
      <div className="phrases" {...swipe} aria-live="polite" aria-atomic="true">
        {order.map((code) => (
          <div lang={code} key={code}>
            <p>{languages[code]}</p>
            <q>{lines[phrase][code]}</q>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center gap-6">
        <button
          aria-label={t.previous}
          className="circle"
          onClick={() => setPhrase((phrase - 1 + lines.length) % lines.length)}
        >
          <Icon name="left" />
        </button>
        <span className="font-semibold tabular-nums">
          {phrase + 1} / {lines.length}
        </span>
        <button
          aria-label={t.next}
          className="circle"
          onClick={() => setPhrase((phrase + 1) % lines.length)}
        >
          <Icon name="right" />
        </button>
      </div>
    </Dialog>
  )
}

export function Ribbon({ lang }: { lang: Language }) {
  const items = content[lang].ribbon
  const path = 'M-1200 118Q-400 298 0 130C540 -93 875 378 1600 115Q2250 -103 2920 115'
  return (
    <div className="ribbon-join relative" data-scene aria-hidden="true">
      <svg className="ribbon" viewBox="0 0 1600 258" preserveAspectRatio="none">
        <path d={path + ' V270 H-1200Z'} fill="var(--color-ink)" />
        <path id="ribbon-track" d={path} fill="none" stroke="#c73622" strokeWidth="88" />
        <text dy="14" fill="#fff9e5">
          <textPath href="#ribbon-track" startOffset="970" data-runner>
            {Array.from({ length: 3 }, (_, i) =>
              items.map((item) => (
                <tspan key={i + item}>
                  {item}
                  <tspan fill="#ffdc74" dx="43" dy="0">
                    ✳
                  </tspan>
                  <tspan dx="43"> </tspan>
                </tspan>
              )),
            )}
          </textPath>
        </text>
      </svg>
    </div>
  )
}

export default function Menu({ lang }: { lang: Language }) {
  const t = counter[lang]
  const [selected, setSelected] = useState<Item | null>(null)
  const [preview, setPreview] = useState<Item>('coffee')
  const current = selected ?? preview
  const number = drinks.indexOf(current) + 1

  return (
    <section id="menu" className="menu relative" aria-labelledby="menu-title" data-scene>
      <img src={sprig} className="menu-sprig" alt="" width="555" height="553" loading="lazy" />
      <img src={stems} className="menu-petals" alt="" width="510" height="524" loading="lazy" />
      <div className="book-stand">
        <div className="menu-book">
          <div className="leaf printed">
            <div>
              <h2 className="menu-heading flex items-center justify-center" id="menu-title">
                <Flower />
                {t.headline}
                <Flower />
              </h2>
              <p className="menu-guide" id="ordering-guide">
                {t.guide}
              </p>
            </div>
            <div className="products">
              {drinks.map((item, i) => (
                <button
                  className={`product product-${item}`}
                  key={item}
                  data-active={current === item}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') setPreview(item)
                  }}
                  onFocus={() => setPreview(item)}
                  onClick={() => {
                    setPreview(item)
                    setSelected(item)
                  }}
                  aria-haspopup="dialog"
                  aria-describedby="ordering-guide"
                >
                  <span className="item-no" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <img src={products[item]} alt="" loading="lazy" width="56" height="56" />
                  <span>{itemNames[item][lang]}</span>
                  <span className="leader" />
                  <Icon name="out" />
                </button>
              ))}
            </div>
            <p className="counter-note">{t.note}</p>
          </div>

          <div className="leaf illustrated" aria-hidden="true">
            <div className="book-byline flex items-center justify-between">
              <img src={mark} alt="" width="44" height="35" />
              <span>Kandake Café</span>
              <span>
                0{number} / 0{drinks.length}
              </span>
            </div>
            <div className="illustration">
              <svg
                className="garnish"
                viewBox="0 0 400 285"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
              >
                <path d="m46 61-17-29m37 20L59 20M34 78 6 66M354 202l34 2m-40 14 27 18M333 232l11 29" />
              </svg>
              <img
                key={current}
                src={products[current]}
                alt=""
                width="460"
                height="460"
                loading="lazy"
              />
            </div>
            <div className="sample">
              <p>{t.sample}</p>
              <span lang={t.sampleLanguage} key={current}>
                {phrases[current][0][t.sampleLanguage]}
              </span>
            </div>
          </div>
        </div>
      </div>
      {selected && <PhraseCard item={selected} lang={lang} onDismiss={() => setSelected(null)} />}
    </section>
  )
}
