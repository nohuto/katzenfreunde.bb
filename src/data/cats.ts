export interface CatListing {
  id: string;
  name: string;
  photo: string;
  alt: string;
  paragraphs?: string[];
  inquiry?: {
    href: string;
    label: string;
    icon: 'envelope-simple' | 'whatsapp-logo';
  };
}

export const cats: CatListing[] = [
  {
    id: 'lola',
    name: 'Lola',
    photo: 'lola',
    alt: 'Lola, schwarz-weiße Katze, auf einer mit Teppich belegten Holztreppe',
    paragraphs: [
      'Lola weiblich ist 2 Jahre alt, kastriert, - sie liebt die Ruhe, ist pflegeleicht und gerne im Freien. Mit ihr ist man nicht alleine und man kann ein harmonisches Miteinander entwickeln.',
    ],
  },
  {
    id: 'mutz',
    name: 'Mutz',
    photo: 'mutz',
    alt: 'Mutz, grauer Britisch-Kurzhaar-Kater, sitzt auf einem Teppich',
    paragraphs: [
      'Liebe Katzenfreunde,',
      "Leider ist Mutz' Bezugsperson, mein Schwiegervater, von uns gegangen und nun suchen wir dringend ein neues Zuhause. Mutz ist ca. 5 Jahre alt und ein britischer Kurzhaarkater, der bisher nur in der Wohnung gelebt hat. Da er nur eine Bezugsperson bisher hatte, ist er anderen Menschen gegenüber sehr ängstlich und zurückhaltend. Deshalb sollte er in ein neues Zuhause, in dem ihm von einer neuen Katzenerfahrenen Bezugsperson Geduld und ein Ort zum Zurückziehen geschenkt wird. Weitere Infos müssen wir erst noch in Erfahrung bringen. Mutz bringt seinen eigenen Kratzbaum mit, das ein Einleben erleichtern sollte.",
    ],
  },
  {
    id: 'max-und-napoleon',
    name: 'Max und Napoleon',
    photo: 'max-napoleon',
    alt: 'Max und Napoleon, zwei Heilige-Birma-Kater mit hellem Fell und blauen Augen',
    paragraphs: [
      'PRIVATVERMITTLUNG: Wir suchen für unsere beiden Heilige Birma Kater ein neues liebevolles Zuhause, wegen einer schweren Katzenallergie eines Familienmitgliedes.',
      'MAX: Heilige Birma Kater | Farbe: Lilac-Point | 08.02.2022 geboren | kastriert & geimpft',
      'Charakter: zu Beginn etwas schüchtern, ansonsten kuschlig, verspielt, ruhig und ausgeglichen, kinderfreundlich',
      'NAPOLEON: Heilige Birma Kater | Farbe: Chocolate-Point |12.05.2021 geboren | kastriert & geimpft',
      'Charakter: sehr menschenbezogen und kommuniziert gern, kuschelig, neugierig, kinderfreundlich',
      'Haltung: reine Wohnungshaltung mit Balkon. Die Kater sollen zusammen in ein neues Zuhause umziehen.',
      'Über ernst gemeinte, seriöse Interessenten würden wir uns sehr freuen. Kontakt gerne per Whats App unter der 0173-3121540. Von reinen Preisanfragen bitten wir abzusehen.',
    ],
    inquiry: {
      href: 'https://wa.me/491733121540',
      label: 'Per WhatsApp anfragen',
      icon: 'whatsapp-logo',
    },
  },
  {
    id: 'zwei-geschwister',
    name: 'Zwei Geschwister',
    photo: 'geschwister-vermittlung',
    alt: 'Vermittlungsplakat: Zwei Britisch-Kurzhaar-Geschwister (Silver Tabby), 2,5 Jahre alt, grau-weiß, eine Katze und ein Kater, beide kastriert. Sie fressen ausschließlich Trockenfutter und suchen gemeinsam ein dauerhaftes Zuhause mit Garten und Freigang.',
  },
];
