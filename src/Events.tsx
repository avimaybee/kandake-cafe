import { useLayoutEffect, useRef, useState, type PointerEvent, type CSSProperties } from 'react'
import { café, type Language } from './content'
import { Flower, Icon } from './Art'
import { mark, posters } from './images'
import { events, programme, eventDate } from './programme'
import peg from './artwork/peg.webp'
import light from './artwork/festoon.webp'
import cloud from './artwork/cloud-w.webp'
import rooftops from './artwork/town-small.webp'

const directions = {
  en: ['Turn a poster over', 'Show poster', 'Read the story'],
  ro: ['Întoarce un afiș', 'Vezi afișul', 'Citește povestea'],
  hu: ['Fordíts meg egy plakátot', 'Mutasd a plakátot', 'Olvasd el a történetet'],
}

function Lights() {
  return (
    <div className="festoons" data-scene aria-hidden="true">
      <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
        <path
          d="M-2 0Q500 199 1002 0"
          stroke="#0f0b2e"
          fill="none"
          strokeWidth="4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: 15 }, (_, index) => {
        const x = (index + 0.5) / 15
        return (
          <div
            className="bulb"
            key={index}
            style={
              {
                left: x * 100 + '%',
                top: 4 * x * (1 - x) * 100 - 5 + '%',
                '--phase': Math.abs(7 - index) * 0.066,
                '--slant': ((index * 7) % 19) - 9 + 'deg',
              } as CSSProperties
            }
          >
            <img src={light} alt="" width="95" height="178" loading="lazy" />
          </div>
        )
      })}
    </div>
  )
}

export default function Events({ lang }: { lang: Language }) {
  const t = programme[lang]
  const labels = directions[lang]
  const [current, setCurrent] = useState(0)
  const [turned, setTurned] = useState(false)
  const press = useRef<{ x: number; y: number } | null>(null)
  const swipe = useRef(false)
  const event = events[current]
  const rail = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const focused = document.activeElement
    if (focused?.classList.contains('poster') && rail.current?.contains(focused)) {
      rail.current.querySelector<HTMLButtonElement>('.at-middle button')?.focus({ preventScroll: true })
    }
  }, [current])
  function go(index: number) {
    setTurned(false)
    setCurrent((index + events.length) % events.length)
  }
  function begin(e: PointerEvent<HTMLDivElement>) {
    swipe.current = false
    press.current = e.isPrimary && e.button === 0 ? { x: e.clientX, y: e.clientY } : null
  }
  function end(e: PointerEvent<HTMLDivElement>) {
    if (!press.current) return
    const dx = e.clientX - press.current.x
    const dy = e.clientY - press.current.y
    if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) {
      swipe.current = true
      go(current + (dx < 0 ? 1 : -1))
    }
    press.current = null
  }
  return (
    <section
      id="events"
      className="events text-center relative"
      aria-labelledby="events-title"
      data-scene
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault()
          go(current + 1)
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          go(current - 1)
        }
        if (e.key === 'Escape') setTurned(false)
      }}
    >
      <div className="evening-street" aria-hidden="true">
        <img src={cloud} alt="" className="evening-haze" loading="lazy" />
        <img src={rooftops} alt="" className="evening-roofs" width="1056" height="352" loading="lazy" />
        <span className="waxing" />
        <svg viewBox="0 0 1200 580" preserveAspectRatio="xMidYMin slice">
          <defs>
            <path id="shimmer" d="M0-14Q2-1 11 0Q1 1 0 13Q-2 1-10 0Q-1-1 0-14Z" />
          </defs>
          {Array.from({ length: 53 }, (_, i) => (
            <circle
              key={i}
              cx={(i * 323 + 11) % 1200}
              cy={(37 * i * i + 129) % 550}
              r={1 + (i % 3) * 0.43}
            />
          ))}
          {[
            [54, 211],
            [170, 139],
            [255, 174],
            [926, 247],
            [1010, 103],
            [1150, 340],
            [47, 505],
            [1075, 422],
          ].map(([x, y], i) => (
            <use
              key={i}
              href="#shimmer"
              transform={`translate(${x} ${y}) scale(${i % 2 === 0 ? 1.18 : 0.75})`}
            />
          ))}
        </svg>
      </div>
      <Lights />
      <div className="event-heading wrap">
        <h2 id="events-title" className="section-heading">
          {t.headline}
          <span>.</span>
        </h2>
        <p>
          <span>{t.archive}</span>
          <Flower />
          {labels[0]}
        </p>
      </div>
      <div
        ref={rail}
        className="posters"
        onPointerDown={begin}
        onPointerUp={end}
        onPointerCancel={() => (press.current = null)}
        data-scene
      >
        <svg className="wire" aria-hidden="true" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <path
            d="M0 0 Q500 200 1000 0"
            fill="none"
            stroke="#281c33"
            strokeWidth="3.2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        {events.map(({ art, title, date }, i) => {
          const active = current === i
          const flipped = active && turned
          const place = active ? 'middle' : (current + 1) % events.length === i ? 'next' : 'previous'
          return (
            <div key={art} className={`placement at-${place}`}>
              <button
                type="button"
                className={`poster poster-${art}`}
                data-flipped={flipped}
                aria-expanded={flipped}
                tabIndex={active ? 0 : -1}
                onClick={(e) => {
                  if (swipe.current && e.detail) return
                  if (!active) {
                    go(i)
                    return
                  }
                  setTurned(!turned)
                }}
              >
                <span className="paper-fold">
                  <span className="poster-front" aria-hidden={flipped}>
                    <span className="poster-credit">
                      <img src={mark} alt="" width="36" height="26" />
                      Kandake Café
                    </span>
                    <span className="poster-title" lang="hu">
                      {title}
                    </span>
                    <img
                      src={posters[art]}
                      alt=""
                      className="poster-graphic"
                      width="724"
                      height="724"
                      draggable="false"
                      loading="lazy"
                    />
                    <span className="poster-foot">
                      <Flower />
                      {eventDate(date, lang)}
                      <Flower />
                    </span>
                    <span className="sr-only">{labels[2]}</span>
                    <span className="turn-tab" aria-hidden="true" />
                  </span>
                  <span className="poster-back" aria-hidden={!flipped}>
                    <time dateTime={date}>{eventDate(date, lang)}</time>
                    <strong>{t.stories[art].title}</strong>
                    <span>{t.stories[art].text}</span>
                    <span className="turn-back">
                      <Icon name="left" size={16} />
                      {labels[1]}
                    </span>
                  </span>
                </span>
                <img
                  className="peg"
                  src={peg}
                  alt=""
                  loading="lazy"
                  width="85"
                  height="252"
                  draggable="false"
                />
              </button>
            </div>
          )
        })}
      </div>
      <div className="poster-controls flex items-center justify-center gap-5">
        <button className="circle" aria-label={t.previous} onClick={() => go(current - 1)}>
          <Icon name="left" />
        </button>
        <span className="tabular-nums font-semibold">
          0{current + 1} / 0{events.length}
        </span>
        <button className="circle" aria-label={t.next} onClick={() => go(current + 1)}>
          <Icon name="right" />
        </button>
      </div>
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        <span>{eventDate(event.date, lang)}</span>
        <h3>{t.stories[event.art].title}</h3>
        <p>{t.stories[event.art].text}</p>
      </div>
      <a href={café.instagram} target="_blank" rel="noopener noreferrer" className="ink-link calendar">
        <Icon name="instagram" />
        <span>{t.calendar}</span>
        <Icon name="out" size={17} />
      </a>
    </section>
  )
}
