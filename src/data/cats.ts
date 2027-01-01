interface CatPhoto {
  photo: string;
  alt: string;
}

export interface CatListing extends CatPhoto {
  id: string;
  name?: string;
  secondPhoto?: CatPhoto;
  paragraphs?: string[];
  inquiry?: {
    href: string;
    label: string;
    icon: 'envelope-simple' | 'whatsapp-logo' | 'phone';
  };
}

export const cats: CatListing[] = [
  {
    id: 'juli-kaetzchen',
    photo: 'juli-kaetzchen-1-vermittlung',
    alt: 'Grau getigertes Kätzchen mit weißer Brust und weißen Pfoten auf einem Teppich',
    secondPhoto: {
      photo: 'juli-kaetzchen-2-vermittlung',
      alt: 'Grau getigertes Kätzchen mit erhobenem Schwanz am Teppichrand',
    },
    paragraphs: [
      'Wir suchen ein neues Zuhause. Wir sind im Juli geboren, sind zahm und zutraulich. Meldet euch direkt bei 0172-6943641',
    ],
    inquiry: {
      href: 'tel:+491726943641',
      label: 'Anrufen',
      icon: 'phone',
    },
  },
  {
    id: 'lola',
    name: 'Lola',
    photo: 'lola-vermittlung',
    alt: 'Lola, schwarz-weiße Katze, auf einer mit Teppich belegten Holztreppe',
    paragraphs: [
      'Lola weiblich ist 2 Jahre alt, kastriert, - sie liebt die Ruhe, ist pflegeleicht und gerne im Freien. Mit ihr ist man nicht alleine und man kann ein harmonisches Miteinander entwickeln.',
    ],
  },
  {
    id: 'max-und-napoleon',
    name: 'Max und Napoleon',
    photo: 'max-napoleon-vermittlung',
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
