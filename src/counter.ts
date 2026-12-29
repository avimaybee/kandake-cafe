import type { Language } from './content'

type Translation = Record<Language, string>
export const drinks = [
  'black',
  'coffee',
  'tea',
  'green',
  'fruit',
  'chocolate',
  'cold',
  'pastry',
] as const
export type Item = (typeof drinks)[number]

export const itemNames: Record<Item, Translation> = {
  black: { en: 'Black coffee', ro: 'Cafea neagră', hu: 'Feketekávé' },
  coffee: { en: 'Coffee with milk', ro: 'Cafea cu lapte', hu: 'Tejeskávé' },
  tea: { en: 'Black tea', ro: 'Ceai negru', hu: 'Fekete tea' },
  green: { en: 'Green tea', ro: 'Ceai verde', hu: 'Zöld tea' },
  fruit: { en: 'Fruit tea', ro: 'Ceai de fructe', hu: 'Gyümölcstea' },
  chocolate: { en: 'Hot chocolate', ro: 'Ciocolată caldă', hu: 'Forró csoki' },
  cold: { en: 'Cold drinks', ro: 'Băuturi reci', hu: 'Hideg italok' },
  pastry: { en: 'Pastries', ro: 'Produse de patiserie', hu: 'Sütemények' },
}
export const phrases: Record<Item, [Translation, Translation]> = {
  black: [
    { en: 'A black coffee, please.', ro: 'O cafea neagră, vă rog.', hu: 'Egy feketekávét kérek.' },
    { en: 'No sugar, thank you.', ro: 'Fără zahăr, mulțumesc.', hu: 'Cukor nélkül, köszönöm.' },
  ],
  coffee: [
    { en: 'A coffee with milk, please.', ro: 'O cafea cu lapte, vă rog.', hu: 'Egy tejeskávét kérek.' },
    { en: 'Do you have plant milk?', ro: 'Aveți lapte vegetal?', hu: 'Van növényi tejük?' },
  ],
  tea: [
    { en: 'A black tea, please.', ro: 'Un ceai negru, vă rog.', hu: 'Egy fekete teát kérek.' },
    {
      en: 'Could I have some lemon?',
      ro: 'Îmi puteți aduce niște lămâie?',
      hu: 'Kaphatnék hozzá citromot?',
    },
  ],
  green: [
    { en: 'A green tea, please.', ro: 'Un ceai verde, vă rog.', hu: 'Egy zöld teát kérek.' },
    { en: 'How long should it steep?', ro: 'Cât timp îl las la infuzat?', hu: 'Meddig hagyjam ázni?' },
  ],
  fruit: [
    { en: 'A fruit tea, please.', ro: 'Un ceai de fructe, vă rog.', hu: 'Egy gyümölcsteát kérek.' },
    { en: 'Which flavours do you have?', ro: 'Ce arome aveți?', hu: 'Milyen ízekből választhatok?' },
  ],
  chocolate: [
    { en: 'A hot chocolate, please.', ro: 'O ciocolată caldă, vă rog.', hu: 'Egy forró csokit kérek.' },
    {
      en: 'Could you make it less hot?',
      ro: 'Se poate să nu fie prea fierbinte?',
      hu: 'Kérhetem kevésbé forrón?',
    },
  ],
  cold: [
    {
      en: 'What cold drinks do you have?',
      ro: 'Ce băuturi reci aveți?',
      hu: 'Milyen hideg italok vannak?',
    },
    { en: 'Without ice, please.', ro: 'Fără gheață, vă rog.', hu: 'Jég nélkül kérem.' },
  ],
  pastry: [
    {
      en: 'What pastries do you have today?',
      ro: 'Ce produse de patiserie aveți astăzi?',
      hu: 'Milyen sütemények vannak ma?',
    },
    { en: 'Two of those, please.', ro: 'Două din acelea, vă rog.', hu: 'Abból kérek kettőt.' },
  ],
}
export const counter = {
  en: {
    headline: 'The menu',
    guide: 'Pick an item to see how to order in three languages.',
    note: 'Ask at the counter for today’s selection and prices.',
    order: 'At the counter',
    close: 'Close',
    previous: 'Previous phrase',
    next: 'Next phrase',
    sample: 'Say it in Romanian',
    sampleLanguage: 'ro',
  },
  ro: {
    headline: 'Meniul',
    guide: 'Alege ceva și vezi cum poți comanda în trei limbi.',
    note: 'Întreabă la bar ce avem astăzi și cât costă.',
    order: 'La bar',
    close: 'Închide',
    previous: 'Expresia anterioară',
    next: 'Expresia următoare',
    sample: 'Spune în maghiară',
    sampleLanguage: 'hu',
  },
  hu: {
    headline: 'Kínálatunk',
    guide: 'Válassz, és nézd meg, hogyan kérheted három nyelven.',
    note: 'Az aznapi kínálatról és az árakról érdeklődj a pultnál.',
    order: 'A pultnál',
    close: 'Bezárás',
    previous: 'Előző kifejezés',
    next: 'Következő kifejezés',
    sample: 'Mondd románul',
    sampleLanguage: 'ro',
  },
} as const
