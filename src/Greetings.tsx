import { guestLeft, guestRight } from './images'
import { languages, type LanguageProps, type Language } from './content'

// Little words in the margins of the drawing. The breve is part of the
// Romanian greeting, so keep it with the letter even at narrow widths.
function Buna() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 76"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 14c-2 9-6 30-9 43M7 22C19 5 46 2 47 13c2 10-17 20-28 22 8-3 21-6 24 2 6 13-23 26-34 22-4-2-4-5 0-8" />
      <path d="M55 34c-3 6-7 21-3 22 5 2 15-17 18-22-4 13-5 23-1 20l4-4m7-16-5 21c4-6 14-24 18-21 4 2-3 17 1 20 2 2 5-2 6-4m21-13c-3-9-21 4-18 16 2 8 15-11 18-17-4 11-5 22 0 20l5-4M110 19q4 13 15-1M143 19l-7 24m-4 13 1-2" />
      <path strokeWidth="2.8" d="M14 69q29-8 78-4" />
    </svg>
  )
}

function Szia() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 140 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M39 21c14-15 2-21-20-8C-11 32 45 32 39 48 35 58 9 65 5 55q-2-6 7-11" />
      <path d="M50 35q9-4 21-5L47 55q10-6 15-2t8-1M79 33c-4 9-9 28 1 20l5-5m-3-28 2-4m23 19c-5-9-24 11-20 20 4 6 17-12 20-22-3 9-5 28 2 23l4-4M133 13c-4 7-11 23-12 28m-4 16 1-4" />
      <path strokeWidth="2.8" d="M34 70q39-9 88-2" />
    </svg>
  )
}

function Hello() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 150 78"
      fill="none"
      stroke="currentColor"
      strokeWidth="3.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 13Q16 28 6 58M46 9 30 60M6 37q15-4 39-4M43 46c18 0 26-16 17-16-8 0-23 24-9 25 16 0 39-45 32-47-7-3-26 59-8 46C87 47 108 5 101 6 93 7 76 73 95 53l9-13" />
      <path d="M116 34c-13-10-24 26-9 22 11-3 14-25 6-24-4 1-4 11 10 9m18-30-13 31m-2 14 1-4" />
      <path strokeWidth="2.8" d="M12 69q55-9 112-3" />
    </svg>
  )
}

const greetings = {
  en: { text: 'Hello!', Sketch: Hello },
  ro: { text: 'Bună!', Sketch: Buna },
  hu: { text: 'Szia!', Sketch: Szia },
}

export default function Guests({ lang, onLanguageChange }: LanguageProps) {
  function greeting(target: Language) {
    const { text, Sketch } = greetings[target]
    return (
      <button
        className="hello"
        lang={target}
        title={languages[target]}
        aria-label={`${text} · ${languages[target]}`}
        onClick={() => onLanguageChange(target)}
      >
        <Sketch />
      </button>
    )
  }

  return (
    <div className="guests pointer-events-none">
      <div className="guest guest-left">
        <svg className="cut-paper" viewBox="0 0 552 690" aria-hidden="true">
          <path d="M72 308Q60 248 98 249C126 243 139 268 156 275Q177 289 201 292L205 276Q173 273 162 237L121 207 94 213 80 188 88 159 61 143 73 117 95 107Q101 63 136 76L166 56Q202 10 259 43L259 70 277 67 300 97Q306 121 280 126L310 155Q339 141 343 176L338 221 361 239Q376 262 334 265L331 303 372 297Q413 296 403 342L406 395 421 443 469 435 497 457 465 544 474 568 439 637 306 647 274 649 272 664 236 668 226 649 99 656 42 646 22 629 25 601 5 574 7 537 34 476 40 417Z" />
        </svg>
        <img src={guestLeft} width="552" height="690" alt="" fetchPriority="high" />
        {greeting(lang === 'ro' ? 'en' : 'ro')}
      </div>
      <div className="guest guest-right">
        <svg className="cut-paper" viewBox="0 0 581 690" aria-hidden="true">
          <path d="M61 586 79 552C61 532 98 482 136 464L142 360Q144 318 188 309L193 292 211 270Q178 270 188 251L164 233 201 200Q201 140 246 134 325 77 354 108L352 85Q367 41 393 26L428 27Q468 46 469 90L501 98 498 136 470 154 430 148 445 203 442 255 415 276 362 289 352 306 375 331Q386 290 430 286L466 290 453 307 421 326 440 340Q488 322 502 358L551 490 581 583 542 646 478 643 398 641 338 651 301 649 259 652 231 642 213 630 153 634 92 626Q44 615 61 586Z" />
        </svg>
        <img src={guestRight} width="581" height="690" alt="" fetchPriority="high" />
        {greeting(lang === 'hu' ? 'en' : 'hu')}
      </div>
    </div>
  )
}
