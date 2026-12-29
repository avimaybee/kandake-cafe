export const café = {
  address: 'Piața Bernády György 3',
  city: 'Târgu Mureș',
  email: 'kandakems@gmail.com',
  phone: '+40 751 700 467',
  instagram: 'https://www.instagram.com/kandakecafe.ms/',
  maps: 'https://maps.app.goo.gl/riY6R1Mm9ofuYF6K7?g_st=iw',
}

export const languages = { en: 'English', ro: 'Română', hu: 'Magyar' }
export type Language = keyof typeof languages
export interface LanguageProps {
  lang: Language
  onLanguageChange: (to: Language) => void
}

export const content = {
  en: {
    title: 'Kandake Café — Social café in Târgu Mureș',
    skip: 'Skip to content',
    navigate: 'Navigation',
    language: 'Language',
    home: 'Back to top',
    nav: { story: 'Our story', menu: 'Menu', events: 'Events', reviews: 'Reviews', visit: 'Visit us' },
    location: 'Târgu Mureș, Romania',
    intro: 'A social café where good coffee, local art and people come together.',
    explore: 'Explore our menu',
    ribbon: ['Coffee', 'Pastries', 'Live music', 'Workshops', 'Art exhibitions', 'Community'],
  },
  ro: {
    title: 'Kandake Café — Cafenea socială în Târgu Mureș',
    skip: 'Sari la conținut',
    navigate: 'Navigare',
    language: 'Limba',
    home: 'Sus pe pagină',
    nav: {
      story: 'Povestea noastră',
      menu: 'Meniu',
      events: 'Evenimente',
      reviews: 'Recenzii',
      visit: 'Unde suntem',
    },
    location: 'Târgu Mureș, România',
    intro: 'O cafenea socială unde cafeaua bună și arta locală aduc oamenii împreună.',
    explore: 'Vezi meniul',
    ribbon: ['Cafea', 'Patiserie', 'Muzică live', 'Ateliere', 'Expoziții', 'Comunitate'],
  },
  hu: {
    title: 'Kandake Café — Szociális kávézó Marosvásárhelyen',
    skip: 'Ugrás a tartalomra',
    navigate: 'Navigáció',
    language: 'Nyelv',
    home: 'Az oldal tetejére',
    nav: {
      story: 'Rólunk',
      menu: 'Étlap és itallap',
      events: 'Programok',
      reviews: 'Vélemények',
      visit: 'Itt találsz',
    },
    location: 'Marosvásárhely, Románia',
    intro: 'Egy szociális kávézó, ahol a jó kávé és a helyi művészet összehozza az embereket.',
    explore: 'Nézd meg a kínálatot',
    ribbon: ['Kávé', 'Sütemények', 'Élőzene', 'Műhelyek', 'Kiállítások', 'Közösség'],
  },
}
