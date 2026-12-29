import { useSwipe } from './useSwipe'
import { useEffect, useRef, useState } from 'react'
import { Icon, Flower } from './Art'
import { reviews, reviewLabels } from './guestbook'
import type { Language } from './content'

function Marginalia({ index }: { index: number }) {
  const drawings = [
    // Listening, a book, and quiz night
    'M64 62C52 55 23 34 39 21c11-8 20 3 24 12 6-31 33-31 27-8C88 37 73 53 65 64 M27 20 16 11M19 34 6 32M25 47l-11 5m89-35 10-10m-8 22 15-3m-17 16 14 5',
    'M63 64C54 52 35 48 19 51L22 16Q49 15 65 29Q83 12 108 13L106 49Q81 48 63 64ZM65 29 63 60M32 25Q43 25 53 33M31 34Q39 34 49 39M75 32 95 24M41 10 37 4M65 15 63 4M83 9 89 4',
    'M47 18C50 2 75 1 78 18 82 37 59 26 60 45M60 60l-.2 2M19 25c-3-9 13-12 14-1 2 9-9 8-3 19M33 53l1 1M93 24c8-17 24-4 18 5-3 6-16 2-17 16M91 56l-1 1',
  ]
  return (
    <svg
      aria-hidden="true"
      className="review-doodle"
      viewBox="0 0 128 72"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="5"
      fill="none"
    >
      <path key={index} pathLength="1" d={drawings[index]} />
    </svg>
  )
}

function TornPaper() {
  // Two different lengths of tear give the sheet a fibrous edge at both phone and poster sizes.
  let seed = 134
  const noise = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647 - 0.5
  }
  const points = Array.from({ length: 641 }, (_, i) => {
    const x = i * 3
    const y =
      55 +
      24 * Math.sin(i * 0.017) -
      17 * Math.cos(i * 0.028) +
      4 * Math.sin(i * 0.132) +
      noise() * 9 +
      noise() * 3
    return x + ',' + y.toFixed(1)
  }).join(' ')
  return (
    <svg className="paper-tear" aria-hidden="true" viewBox="0 0 1920 125" preserveAspectRatio="none">
      <polygon points={`0,150 ${points} 1920,150`} transform="translate(0 -7)" fill="#fffaf0" />
      <polygon points={`0,150 ${points} 1920,150`} fill="currentColor" />
    </svg>
  )
}

function useTable() {
  const [current, setCurrent] = useState(0)
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const scene = section.current!
    const contents = stage.current!
    let frame = 0,
      last = -1
    function readScroll() {
      frame = 0
      const offset = scene.getBoundingClientRect()
      const length = offset.height - contents.offsetHeight
      if (length < 10) return
      // Direct choices are kept until the reader crosses another chapter.
      const position = Math.min(1, Math.max(0, -offset.top / length))
      const index = Math.min(reviews.length - 1, Math.floor(position * reviews.length))
      if (index !== last) {
        last = index
        setCurrent(index)
      }
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(readScroll)
    }
    const observer = new ResizeObserver(schedule)
    observer.observe(scene)
    readScroll()
    window.addEventListener('scroll', schedule, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
    }
  }, [])
  return {
    current,
    section,
    stage,
    show: (i: number) => setCurrent((i + reviews.length) % reviews.length),
  }
}

export default function Reviews({ lang }: { lang: Language }) {
  const { current, section, stage, show } = useTable()
  const t = reviewLabels[lang]
  const review = reviews[current]
  const swipe = useSwipe((direction) => show(current + direction))
  return (
    <section
      id="reviews"
      className="reviews relative"
      ref={section}
      aria-labelledby="reviews-title"
      data-scene
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') show(current - 1)
        if (e.key === 'ArrowRight') show(current + 1)
      }}
    >
      <TornPaper />
      <div className="reviews-stage" ref={stage} data-voice={current} {...swipe}>
        <h2 id="reviews-title" className="flex items-center justify-center">
          <Flower />
          {t.title}
          <Flower />
        </h2>
        <div className="talk-layout">
          <button className="circle review-prev" aria-label={t.prev} onClick={() => show(current - 1)}>
            <Icon name="left" size={24} />
          </button>
          <div className="speech" aria-live="polite" aria-atomic="true">
            <svg
              viewBox="0 0 720 70"
              preserveAspectRatio="none"
              className="speech-tail"
              aria-hidden="true"
            >
              <path d="M303 0Q338 61 244 65Q356 74 403 0Z" fill="currentColor" />
            </svg>
            <Marginalia index={current} />
            <figure key={current}>
              <blockquote>
                <q>{review.quote[lang]}</q>
              </blockquote>
              <figcaption>
                <span>{review.name}</span>
                <a href={review.url} target="_blank" rel="noopener noreferrer">
                  {review.credit} <Icon name="out" size={15} />
                </a>
                {t.lang && <small>{t.lang}</small>}
              </figcaption>
            </figure>
          </div>
          <button className="circle review-next" aria-label={t.next} onClick={() => show(current + 1)}>
            <Icon name="right" size={24} />
          </button>
          <div className="review-dots" aria-hidden="true">
            {reviews.map((v, i) => (
              <span key={v.name} data-lit={i === current} />
            ))}
          </div>
        </div>
        <div className="voices">
          {reviews.map((v, i) => (
            <button
              key={v.name}
              className="voice"
              aria-label={`${t.jump} ${v.name}`}
              aria-pressed={i === current}
              onClick={() => show(i)}
            >
              <img src={v.art} width="580" height="580" loading="lazy" alt="" />
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
