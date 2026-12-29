import type { Language } from './content'

export const events = [
  { art: 'barista', title: 'Kandake Műhely', date: '2026-11' },
  { art: 'concert', title: 'Filoméla', date: '2026-10-20' },
  { art: 'weaving', title: 'Szövőműhely', date: '2025-04-24' },
] as const

type Programme = {
  headline: string
  archive: string
  previous: string
  next: string
  calendar: string
  stories: Record<(typeof events)[number]['art'], { title: string; text: string }>
}

export const programme: Record<Language, Programme> = {
  en: {
    headline: 'Life at Kandake',
    archive: 'Past events',
    previous: 'Previous event',
    next: 'Next event',
    calendar: 'Upcoming events on Instagram',
    stories: {
      barista: {
        title: 'Behind the coffee bar',
        text: 'Could you recognise a barista’s tools by touch? At Kandake Műhely, we tried just that. Then everyone got a turn at the machine, some brewing their very first coffee.',
      },
      concert: {
        title: 'An evening with Filoméla',
        text: 'A voice, a guitar and a piano. Local duo Johanna Bertóti and Gábor Ila brought their acoustic show, Hangulathullámvasút, to the café.',
      },
      weaving: {
        title: 'Weaving at the café',
        text: 'The cups made room for yarn at our weaving workshop. The long word on the poster, “szövőműhely”, is how you say it in Hungarian.',
      },
    },
  },
  ro: {
    headline: 'Viața la Kandake',
    archive: 'Evenimente trecute',
    previous: 'Evenimentul anterior',
    next: 'Evenimentul următor',
    calendar: 'Următoarele evenimente pe Instagram',
    stories: {
      barista: {
        title: 'În spatele barului',
        text: 'Ai recunoaște ustensilele unui barista doar prin atingere? La Kandake Műhely am încercat și noi. Apoi fiecare a trecut la espressor. Pentru unii a fost prima cafea pregătită chiar de ei.',
      },
      concert: {
        title: 'O seară cu Filoméla',
        text: 'O voce, o chitară și un pian. Johanna Bertóti și Gábor Ila, cei doi muzicieni din Târgu Mureș, au adus la cafenea concertul acustic Hangulathullámvasút.',
      },
      weaving: {
        title: 'Atelier de țesut',
        text: 'La atelierul nostru de țesut, printre cești și-au făcut loc fire de lână. Cuvântul lung de pe afiș, „szövőműhely”, înseamnă „atelier de țesut” în maghiară.',
      },
    },
  },
  hu: {
    headline: 'Élet a Kandakéban',
    archive: 'Korábbi események',
    previous: 'Előző esemény',
    next: 'Következő esemény',
    calendar: 'Közelgő események az Instagramon',
    stories: {
      barista: {
        title: 'A kávépult mögött',
        text: 'Felismernéd a barista eszközeit pusztán tapintás alapján? A Kandake Műhelyben kipróbáltuk. Aztán mindenki sorra került a kávégépnél. Volt, aki élete első kávéját főzte le.',
      },
      concert: {
        title: 'Egy este a Filomélával',
        text: 'Ének, gitár és zongora. A marosvásárhelyi duó, Bertóti Johanna és Ila Gábor a Hangulathullámvasút című akusztikus koncertjét hozta el a kávézóba.',
      },
      weaving: {
        title: 'Szövőműhely a kávézóban',
        text: 'A kávéscsészék mellett ezúttal a fonalaknak is jutott hely. Áprilisban egy délutánra szövőműhellyé alakult a kávézónk.',
      },
    },
  },
}

export function eventDate(date: string, lang: Language) {
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, {
    timeZone: 'UTC',
    day: date.length === 10 ? 'numeric' : undefined,
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}
