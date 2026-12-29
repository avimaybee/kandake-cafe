import cloudEast from './artwork/cloud-e.webp'
import cloudWest from './artwork/cloud-w.webp'
import town from './artwork/town.webp'
import smallTown from './artwork/town-small.webp'
import type { Language } from './content'

const labels = {
  en: ['See the courtyard at dusk', 'See the courtyard by day'],
  ro: ['Vezi curtea la apus', 'Vezi curtea ziua'],
  hu: ['Az udvar alkonyatkor', 'Az udvar nappal'],
}

function Swallow({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 100 60" aria-hidden="true" className={`swallow ${className}`} fill="currentColor">
      <path d="M0 24c8-4 28-6 46 9 5 3 4 8 9 8c6-11 18-28 43-31C80 18 72 25 65 36l5-1-6 5c-10 9-17 9-28 15l6-9-17-1 17-4C33 31 18 24 0 24Z" />
    </svg>
  )
}

export function Panorama() {
  return (
    <div className="panorama absolute inset-0 pointer-events-none" aria-hidden="true">
      <div className="clouds" />
      <div className="evening" />
      <div className="cloudbanks">
        <img src={cloudWest} className="formation west" alt="" />
        <img src={cloudEast} className="formation east" alt="" />
        <img src={cloudEast} className="formation horizon" alt="" />
      </div>
      <svg
        viewBox="0 0 1280 720"
        preserveAspectRatio="xMidYMin slice"
        className="starlight"
        fill="currentColor"
      >
        <defs>
          <path id="spark" d="M0-12C1-3 3-1 9 0 2 1 1 2 0 12-1 2-2 1-9 0-3-1-1-3 0-12Z" />
        </defs>
        {[
          [130, 125],
          [290, 250],
          [412, 107],
          [87, 329],
          [898, 154],
          [1080, 282],
          [703, 67],
          [946, 368],
          [1177, 120],
          [382, 406],
          [528, 340],
          [321, 160],
          [733, 274],
        ].map(([x, y], i) => (
          <use
            key={i}
            href="#spark"
            transform={`translate(${x} ${y}) scale(${i % 3 === 0 ? 0.95 : 0.58})`}
          />
        ))}
        {Array.from({ length: 60 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 537.4 + 12) % 1280}
            cy={(i ** 2 * 133.37) % 480}
            r={i % 4 === 0 ? 1.8 : 1}
          />
        ))}
      </svg>
      <div className="flock">
        <Swallow className="one" />
        <Swallow className="two" />
        <Swallow className="three" />
      </div>
      <div className="town">
        <img
          src={town}
          srcSet={`${smallTown} 1056w, ${town} 2172w`}
          sizes="(max-width: 640px) 140vw, 100vw"
          width="2172"
          height="724"
          alt=""
          fetchPriority="high"
        />
      </div>
    </div>
  )
}

export function Sun({
  lang,
  evening,
  toggle,
}: {
  lang: Language
  evening: boolean
  toggle: () => void
}) {
  const label = labels[lang][evening ? 1 : 0]
  return (
    <div className="weather">
      <button className="sun" aria-label={label} title={label} onClick={toggle}>
        <svg viewBox="0 0 172 172" aria-hidden="true">
          <g className="rays" stroke="currentColor" strokeWidth="3.6" fill="none" strokeLinecap="round">
            {Array.from({ length: 23 }, (_, i) => (
              <path
                key={i}
                transform={`rotate(${(i * 360) / 23} 86 86)`}
                d={`M86 27q${(i % 3) - 1} -6 ${(i % 4) - 2} ${-12 - 4 * (i % 3)}`}
              />
            ))}
          </g>
          <path
            className="sun-shape"
            d="M135 89c-3 27-24 48-52 48-31 0-49-25-49-53 0-26 24-51 53-49 34 2 50 24 48 54Z"
          />
          <path
            className="moon-shape"
            fill="#ffefad"
            d="M134 103c-20 58-108 33-94-29 5-25 30-42 54-39-34 36-7 81 40 68Z"
          />
          <g className="face" fill="#241d56">
            <ellipse cx="63" cy="81" rx="3.4" ry="5.4" />
            <ellipse cx="91" cy="79" rx="3" ry="5.6" />
            <path
              d="M61 98c12 11 29 9 37-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.1"
              strokeLinecap="round"
            />
          </g>
          <g className="crescent-star" fill="#ffefad">
            <path d="M115 48c1 14 5 18 15 20-10 1-14 6-16 21-1-14-5-19-15-20 11-4 14-8 16-21Z" />
          </g>
        </svg>
      </button>
    </div>
  )
}
