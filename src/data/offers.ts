// Dette er en mockup af tilbud bare for at vise hvordan det vil se ud på appen

export const OFFERS = [
  {
    // Unikt id til tilbuddet
    id: '1',

    // Navn på udbyderen
    business: 'Nails Gallery',

    // Kategori
    category: 'Negle',

    // Selve behandlingen
    treatment: 'Gel manicure',

    // Tidspunkt for tilbuddet
    time: 'I dag 16.30',

    // Førpris
    oldPrice: '399 kr.',

    // Tilbudspris
    price: '249 kr.',

    // Rating, antal anmeldelser og afstand
    rating: 4.8,
    reviews: 124,
    distance: '0,8 km',

    // Billede til tilbuddet
    image: require('../../assets/images/nails.png'),

    // Bruges til placering på forsiden
    section: 'top',

    // Kort beskrivelse af behandlingen
    description:
      'Få flotte og holdbare negle med en gel manicure, der giver et glansfuldt og velplejet resultat.',
  },

  {
    id: '2',
    business: 'Beauty Studio',
    category: 'Negle',
    treatment: 'Shellac',
    time: 'I dag 17.15',
    oldPrice: '349 kr.',
    price: '199 kr.',
    rating: 4.6,
    reviews: 89,
    distance: '1,2 km',
    image: require('../../assets/images/negle1.png'),
    section: 'top',

    description:
      'Få en flot Shellac-behandling med farve og glans, der holder længere end almindelig neglelak.',
  },

  {
    id: '3',
    business: 'Nordic Hair',
    category: 'Frisør',
    treatment: 'Dameklip',
    time: 'I dag 18.00',
    oldPrice: '499 kr.',
    price: '299 kr.',
    rating: 4.9,
    reviews: 203,
    distance: '1,5 km',
    image: require('../../assets/images/hair.png'),
    section: 'top',

    description:
      'Få frisket håret op med en professionel klipning tilpasset dit hår og din stil.',
  },

  {
    id: '4',
    business: 'City Hair',
    category: 'Frisør',
    treatment: 'Herreklip',
    time: 'Om 45 min.',
    oldPrice: '325 kr.',
    price: '199 kr.',
    rating: 4.5,
    reviews: 76,
    distance: '0,6 km',
    image: require('../../assets/images/hair1.png'),
    section: 'soon',

    description:
      'Få en skarp og professionel herreklipning tilpasset din stil og dit hår.',
  },

  {
    id: '5',
    business: 'Calm Studio',
    category: 'Massage',
    treatment: '30 min. massage',
    time: 'Om 1 time',
    oldPrice: '450 kr.',
    price: '275 kr.',
    rating: 4.9,
    reviews: 157,
    distance: '1,0 km',
    image: require('../../assets/images/massage.png'),
    section: 'soon',

    description:
      'Kom og få en afslappende 30 minutters massage med fokus på ro, velvære og afspænding.',
  },

  {
    id: '6',
    business: 'The Nail Studio',
    category: 'Negle',
    treatment: 'Manicure',
    time: 'Om 1 t. 30 min.',
    oldPrice: '299 kr.',
    price: '179 kr.',
    rating: 4.7,
    reviews: 64,
    distance: '2,1 km',
    image: require('../../assets/images/negle2.png'),
    section: 'soon',

    description:
      'Forkæl dine hænder med en klassisk manicure, hvor neglene formes og får et flot og velplejet udtryk.',
  },

  {
    id: '7',
    business: 'Hair Room',
    category: 'Frisør',
    treatment: 'Vask og styling',
    time: 'I morgen 10.30',
    oldPrice: '399 kr.',
    price: '249 kr.',
    rating: 4.8,
    reviews: 112,
    distance: '1,7 km',
    image: require('../../assets/images/hair2.png'),
    section: 'new',

    description:
      'Få vasket og stylet håret professionelt, så det føles friskt og ser velplejet ud.',
  },

  {
    id: '8',
    business: 'Balance Massage',
    category: 'Massage',
    treatment: '45 min. massage',
    time: 'I morgen 13.00',
    oldPrice: '550 kr.',
    price: '349 kr.',
    rating: 4.9,
    reviews: 186,
    distance: '2,4 km',
    image: require('../../assets/images/massage1.png'),
    section: 'new',

    description:
      'Nyd 45 minutters afslappende massage med fokus på spændinger, ro og en behagelig pause fra hverdagen.',
  },

  {
    id: '9',
    business: 'Studio Hair',
    category: 'Frisør',
    treatment: 'Dameklip',
    time: 'I morgen 15.30',
    oldPrice: '525 kr.',
    price: '325 kr.',
    rating: 4.6,
    reviews: 98,
    distance: '1,9 km',
    image: require('../../assets/images/hair3.png'),
    section: 'new',

    description:
      'Få en professionel dameklipning med fokus på form, længde og et resultat der passer til din stil.',
  },
];