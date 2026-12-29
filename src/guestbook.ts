import type { Language } from './content'
import talk from './artwork/talk.webp'
import read from './artwork/read.webp'
import quiz from './artwork/quiz.webp'

export const reviews = [
  {
    name: 'Anita Hegyi',
    credit: 'Google via Restaurant Guru',
    url: 'https://de.restaurantguru.com/Kandake-Targu-Mures',
    art: talk,
    quote: {
      en: 'Finally a place where you can hear each other and enjoy your drinks.',
      ro: 'În sfârșit, un loc unde vă puteți auzi unul pe altul și vă puteți savura băuturile.',
      hu: 'Végre egy hely, ahol halljuk egymást, és nyugodtan élvezhetjük az italunkat.',
    },
  },
  {
    name: 'Norbert D',
    credit: 'Tripadvisor',
    url: 'https://www.tripadvisor.com/Restaurant_Review-g298477-d33227653-Reviews-Kandake_Cafe_Targu_Mures-Targu_Mures_Mures_County_Central_Romania_Transylvania.html',
    art: read,
    quote: {
      en: 'Ideal for reading a book for example.',
      ro: 'De exemplu, e locul ideal pentru a citi o carte.',
      hu: 'Például könyvolvasáshoz ideális.',
    },
  },
  {
    name: 'Sunyi M',
    credit: 'Google via Wanderlog',
    url: 'https://wanderlog.com/place/details/16124839/kandake',
    art: quiz,
    quote: {
      en: 'Very chill place, we had a lot of fun, because it was a quiz night.',
      ro: 'Un loc foarte relaxat. Ne-am distrat foarte bine, pentru că era o seară de quiz.',
      hu: 'Nagyon laza hely, remekül szórakoztunk, mert éppen kvízest volt.',
    },
  },
] as const

export const reviewLabels: Record<
  Language,
  { title: string; prev: string; next: string; jump: string; lang: string }
> = {
  en: {
    title: 'Guest reviews',
    prev: 'Previous review',
    next: 'Next review',
    jump: 'Read review by',
    lang: '',
  },
  ro: {
    title: 'Ce spun oaspeții',
    prev: 'Recenzia anterioară',
    next: 'Recenzia următoare',
    jump: 'Citește recenzia de la',
    lang: 'Traducere din engleză',
  },
  hu: {
    title: 'Vendégeink írták',
    prev: 'Előző vélemény',
    next: 'Következő vélemény',
    jump: 'Vendégvélemény',
    lang: 'Fordítás angolból',
  },
}
