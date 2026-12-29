import { Flower, Icon } from './Art'
import cup from './artwork/service.webp'
import cupSmall from './artwork/service-small.webp'
import beans from './artwork/beans.webp'
import { content, type Language } from './content'

const stories = {
  en: {
    headline: 'A seat at|the table',
    first:
      'In 2024, we opened the doors of Kandake in the courtyard of Teleki House. Here, young adults with disabilities work as baristas and servers.',
    second:
      'A coffee here supports paid work and greater independence. Stay a little longer and you might find a new exhibition on the walls or a musician tuning up by your table.',
    label: 'Why the name Kandake?',
    explanation:
      'In the Book of Acts, Kandake is the title of an Ethiopian queen. Her treasurer meets Philip on the road and invites him to sit beside him. The two talk as they travel, and the treasurer goes home full of joy.',
    alt: 'Coffee with a tulip in the foam, served in a blue cup on a floral saucer.',
  },
  ro: {
    headline: 'Un loc|la masă',
    first:
      'În 2024 am deschis porțile cafenelei Kandake în curtea Casei Teleki. Aici, tineri cu dizabilități lucrează ca barista și ospătari.',
    second:
      'Cu fiecare cafea susții munca plătită și o viață mai independentă. Dacă mai zăbovești, s-ar putea să descoperi o nouă expoziție pe pereți sau un muzician care își acordă instrumentul lângă masa ta.',
    label: 'De unde vine numele Kandake?',
    explanation:
      'În Faptele Apostolilor, Kandake este titlul unei regine a Etiopiei. Pe drum, vistiernicul ei îl întâlnește pe Filip și îl invită să se așeze lângă el. Cei doi stau de vorbă, iar vistiernicul își continuă călătoria spre casă plin de bucurie.',
    alt: 'O ceașcă albastră de cafea, cu o lalea desenată în spuma de lapte.',
  },
  hu: {
    headline: 'Van hely|az asztalnál',
    first:
      'A Kandake 2024-ben nyitotta meg kapuit a Teleki-ház udvarán. Kávézónkban fogyatékossággal élő fiatal felnőttek dolgoznak baristaként és felszolgálóként.',
    second:
      'Minden csésze kávéval fizetett munkát és önállóbb életet támogatsz. Ha még egy kicsit maradsz, talán épp egy új kiállítást fedezel fel, vagy melletted hangol egy zenész.',
    label: 'Miért éppen Kandake?',
    explanation:
      'Az Apostolok cselekedeteiben a Kandake az etióp királynő címe. A kincstárnoka útközben találkozik Fülöppel, és megkéri, üljön mellé. A beszélgetésük után a kincstárnok örömmel folytatja útját hazafelé.',
    alt: 'Kék kávéscsésze virágos csészealjon, a tejhabban tulipán.',
  },
}

export default function Story({ lang }: { lang: Language }) {
  const story = stories[lang]
  const lines = story.headline.split('|')
  return (
    <section className="story" id="story" aria-labelledby="story-title" data-scene>
      <div className="place-setting wrap grid items-center">
        <div className="crockery">
          <div className="coffee-print" aria-hidden="true" />
          <img
            className="saucer"
            alt={story.alt}
            src={cupSmall}
            srcSet={`${cupSmall} 570w, ${cup} 1040w`}
            sizes="(max-width: 720px) 76vw, 42vw"
            width="1040"
            height="1040"
            loading="lazy"
          />
          <img className="scattered-beans" src={beans} alt="" width="350" height="357" loading="lazy" />
          <svg
            className="cup-lines"
            viewBox="0 0 112 92"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="6"
          >
            <path d="M89 61Q76 21 80 9M63 66 21 27m32 54Q25 71 5 73" />
          </svg>
        </div>
        <div className="slip-shadow">
          <div className="story-copy paper">
            <div className="stub-header flex items-center justify-between">
              <span className="eyebrow">{content[lang].nav.story}</span>
              <span className="bill-number">N° 2024</span>
            </div>
            <h2 className="section-heading" id="story-title">
              {lines[0]}{' '}
              <span>
                {lines[1]}.
                <svg viewBox="0 0 402 32" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength="1" d="M6 21C118-4 298 1 395 18 292 9 209 12 155 25" />
                </svg>
              </span>
            </h2>
            <p>{story.first}</p>
            <p>{story.second}</p>
            <details>
              <summary className="flex items-center justify-between gap-3">
                {story.label}
                <Icon name="plus" size={23} />
              </summary>
              <p>{story.explanation}</p>
            </details>
            <div className="stub-end" aria-hidden="true">
              <Flower />
              Kandake Café
              <Flower />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
