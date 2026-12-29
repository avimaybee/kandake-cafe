import { useState } from 'react'
import { Icon, CafeScript } from './Art'
import Wordmark from './Wordmark'
import { café, content, type Language } from './content'
import { visitCopy } from './visitCopy'
import Invitation from './Invitation'
import teleki from './artwork/house-660.webp'
import telekiLarge from './artwork/house-1230.webp'
import poppy from './artwork/poppy.webp'
import tape from './artwork/tape.webp'
import rim from './artwork/rim.webp'
import { mark } from './images'

function AirMail() {
  const route = 'M-48 39C107 17 231 11 389 48S614 67 610 27C607 -9 507 2 536 39S723 99 883 32'
  return (
    <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true" className="airmail">
      <defs>
        <mask id="trail">
          <path
            className="trail-reveal"
            d={route}
            pathLength="1"
            fill="none"
            stroke="white"
            strokeWidth="12"
          />
        </mask>
      </defs>
      <path
        d={route}
        mask="url(#trail)"
        fill="none"
        stroke="currentColor"
        strokeDasharray="6 9"
        strokeLinecap="round"
        strokeWidth="1.6"
      />
      <g className="envelope" style={{ offsetPath: `path("${route}")` }}>
        <g
          className="envelope-paper"
          strokeLinejoin="round"
          fill="var(--color-cream)"
          stroke="currentColor"
          strokeWidth="2.2"
        >
          <path d="M-23-15Q0-16 23-14L22 15Q-1 14-23 16Z" />
          <path fill="none" d="M-23-14Q-14-5 0 4L23-14M-22 15-6 1M22 14 6 0" />
          <path fill="#ce3926" stroke="none" d="M0 9C-17-2-6-10 0-4 7-11 15-1 0 9Z" />
        </g>
      </g>
    </svg>
  )
}

function Stamp() {
  return (
    <div className="postage" aria-hidden="true">
      <div className="stamp">
        <img src={mark} width="52" height="40" alt="" />
        <span>ROMÂNIA</span>
      </div>
      <svg viewBox="0 0 250 120" className="postmark">
        <defs>
          <path id="post-circle" d="M178 60m-40 0a40 40 0 1 1 80 0a40 40 0 1 1-80 0" />
        </defs>
        <g fill="none" stroke="currentColor" strokeWidth="2">
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M5 ${34 + i * 18}q35 -14 66 0t56 0`} />
          ))}
          <circle cx="178" cy="60" r="55" />
          <circle cx="178" cy="60" r="32" />
          <path d="M154 47h48m-48 27h48" />
        </g>
        <text>
          <textPath href="#post-circle" textLength="249">
            TÂRGU MUREȘ • KANDAKE CAFÉ •{' '}
          </textPath>
        </text>
        <text x="178" y="66" textAnchor="middle">
          2024
        </text>
      </svg>
    </div>
  )
}

function LastCup({ lang }: { lang: Language }) {
  return (
    <div className="last-cup relative" data-scene>
      <div className="mug">
        <img src={rim} width="2172" height="724" alt="" loading="lazy" className="glaze" />
        <div className="steam" aria-hidden="true">
          {[1, 2, 3].map((i) => (
            <svg key={i} viewBox="0 0 60 120">
              <path pathLength="1" d="M24 110C-6 70 70 73 34 27Q23 16 29 5" />
            </svg>
          ))}
        </div>
        <div className="contact wrap">
          <a href="#top" className="footer-logo" aria-label={`Kandake Café · ${content[lang].home}`}>
            <Wordmark />
            <CafeScript />
          </a>
          <address className="contact-links flex items-center justify-center not-italic">
            <a href={`tel:${café.phone.replaceAll(' ', '')}`}>{café.phone}</a>
            <a href={`mailto:${café.email}`}>{café.email}</a>
            <a
              href={café.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Icon name="instagram" size={19} />
              @kandakecafe.ms
            </a>
          </address>
          <a className="circle return" href="#top" aria-label={content[lang].home}>
            <Icon name="up" size={24} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default function Visit({ lang }: { lang: Language }) {
  const [open, setOpen] = useState(false)
  const t = visitCopy[lang]
  return (
    <footer id="visit" className="visit relative" data-scene>
      <svg viewBox="0 0 1500 90" className="post-edge" preserveAspectRatio="none" aria-hidden="true">
        <path fill="currentColor" d="M0 51Q100 75 271 33T733 38C1041 110 1150 -33 1500 28V100H0Z" />
        <path
          d="M-5 51Q100 76 271 33T733 38C1041 114 1150 -33 1505 28"
          fill="none"
          stroke="#221e62"
          strokeWidth="2.6"
        />
      </svg>
      <AirMail />
      <section className="mail" aria-labelledby="visit-title">
        <div className="postcard">
          <img className="post-tape" src={tape} alt="" width="290" height="125" loading="lazy" />
          <div className="visit-main">
            <div className="visit-image">
              <img
                src={teleki}
                srcSet={`${teleki} 660w, ${telekiLarge} 1230w`}
                sizes="(max-width:760px) 86vw, 40vw"
                width="1230"
                height="820"
                className="teleki"
                loading="lazy"
                alt={t.alt}
              />
              <p>{t.house}</p>
            </div>
            <div className="visit-copy">
              <div className="post-head">
                <div className="eyebrow">{content[lang].nav.visit}</div>
                <Stamp />
              </div>
              <h2 className="section-heading" id="visit-title">
                {t.headline}
                <span>.</span>
              </h2>
              <address className="not-italic">
                <a href={café.maps} target="_blank" rel="noopener noreferrer">
                  {t.address}, {t.city}
                </a>
              </address>
              <p>{t.hint}</p>
              <div className="visit-actions flex items-center flex-wrap">
                <a
                  className="button"
                  href={café.maps}
                  aria-label={t.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="full-map">{t.maps}</span>
                  <span className="short-map">{t.shortMap}</span>
                  <Icon name="out" />
                </a>
                <button className="ink-link" aria-haspopup="dialog" onClick={() => setOpen(true)}>
                  <svg
                    width="21"
                    height="21"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="4.5" width="20" height="15" rx="1.6" />
                    <path d="M2 6l10 7L22 6" />
                  </svg>
                  <span>{t.invite}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <img className="poppy" alt="" width="365" height="482" src={poppy} loading="lazy" />
      </section>
      <LastCup lang={lang} />
      {open && <Invitation lang={lang} onDismiss={() => setOpen(false)} />}
    </footer>
  )
}
