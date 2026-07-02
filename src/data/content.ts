// Fonte unica per tutti i testi. Nessun testo hardcodato nei componenti.

export const meta = {
  title: 'Veleno di Lucrezia — Amaro botanico ferrarese',
  description:
    'Veleno di Lucrezia: amaro botanico ferrarese artigianale con aglio nero fermentato, foglie di ulivo ed erbe rinascimentali. 70 cl, 31% vol. Prodotto in piccoli lotti a Ferrara.',
  ogTitle: 'Veleno di Lucrezia — Amaro botanico ferrarese',
  ogDescription:
    'Amaro botanico ferrarese artigianale. Aglio nero fermentato, foglie di ulivo ed erbe rinascimentali. Prodotto a Ferrara in piccoli lotti.',
  canonical: 'https://www.velenodilucrezia.it',
  lang: 'it',
  locale: 'it_IT',
};

export const nav = {
  brand: 'Veleno di Lucrezia',
  brandHref: '/',
  cta: { label: 'Richiedi una degustazione', href: '/contatti' },
  links: [
    { label: 'La leggenda',       href: '#leggenda' },
    { label: 'Le botaniche',      href: '#botaniche' },
    { label: 'Profilo gustativo', href: '#profilo' },
    { label: 'Il rituale',        href: '#rituale' },
    { label: 'La bottiglia',      href: '#bottiglia' },
    { label: 'Contatti',          href: '#contatti' },
  ],
};

export const hero = {
  h1: 'Veleno di Lucrezia',
  subtitle: 'Amaro botanico ferrarese',
  lead: 'Ispirato all\'antica arte della spezieria rinascimentale.',
  botanicals: 'Aglio nero fermentato · Foglie di ulivo · Erbe officinali · Spezie amare',
  cta: { label: 'Entra nella spezieria', href: '#leggenda' },
  scrollCue: 'scorri',
  clock: { city: 'Ferrara', timezone: 'Europe/Rome', locale: 'it-IT' },
  videoAlt: 'Video ambientale della spezieria rinascimentale',
  floatLAlt: 'Il Castello Estense di Ferrara',
  floatRAlt: 'Antica spezieria rinascimentale — Farmacia Navarra',
};

export const leggenda = {
  eyebrow: 'La leggenda',
  h2: 'Tra rimedio e veleno',
  paragraphs: [
    'Veleno di Lucrezia nasce come <em>omaggio</em> all\'immaginario delle antiche <em>spezierie rinascimentali</em> e alla Ferrara della corte estense: un mondo di laboratori in penombra, erbari miniati e ricette custodite con cura.',
    'La figura di Lucrezia Borgia, sospesa per sempre tra leggenda e realtà, è la nostra musa: ispira un amaro dal carattere deciso, elegante e <em>seducente</em>, dove ogni botanica racconta un frammento di quell\'epoca.',
    'Un rimedio moderno, vestito di memoria antica.',
  ],
};

export const botaniche = {
  eyebrow: 'Le botaniche',
  h2: 'Erbe & polveri preziose',
  cards: [
    {
      name: 'Aglio Nero\nFermentato',
      notes: 'Umami · liquirizia · prugna scura',
      body: 'Mesi di lenta fermentazione lo trasformano in una pasta morbida e dolce-amara, che dona all\'amaro un corpo profondo, vellutato, dai ritorni di cacao e tamarindo.',
      accent: true,
      img: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Aglio nero fermentato',
    },
    {
      name: 'Foglie di Ulivo',
      notes: 'Erbaceo · balsamico · luce mediterranea',
      body: 'Raccolte a mano negli uliveti secolari, rilasciano un amaro pulito e verdissimo, con sfumature di mandorla fresca, foglia di tè e brezza salmastra.',
      accent: false,
      img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Foglie di ulivo',
    },
    {
      name: 'Erbe Officinali',
      notes: 'Genziana · assenzio · achillea',
      body: 'Una pergamena segreta di radici e fiori della tradizione padana: amaricanti nobili che costruiscono la spina dorsale del liquore, con note di fieno, camomilla scura e terra umida.',
      accent: false,
      img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Erbe officinali e botaniche',
    },
    {
      name: 'Spezie Amare',
      notes: 'China · cardo · scorze candite',
      body: 'Cortecce, semi e bucce d\'agrume macerati a freddo: chiudono il sorso con un calore speziato, cenni di chiodo di garofano, pepe lungo e arancia amara.',
      accent: false,
      img: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Spezie amare e scorze di agrumi',
    },
  ],
};

export const profilo = {
  eyebrow: 'Profilo gustativo',
  h2: 'Il viaggio in tre atti',
  atti: [
    { numero: 'I',   titolo: 'Apertura',  desc: 'Erbe officinali, cenni di agrumi canditi e una scia di incenso.' },
    { numero: 'II',  titolo: 'Cuore',     desc: 'Aglio nero, radici dolci, foglie di ulivo — profondità balsamica.' },
    { numero: 'III', titolo: 'Finale',    desc: 'Lunghissimo, amaro nobile, ritorni di cuoio, miele scuro e spezia.' },
  ],
};

export const rituale = {
  eyebrow: 'Il rituale',
  h2: 'Tre modi di sedurre',
  cards: [
    {
      badge: '16°C',
      titolo: 'Liscio',
      desc: 'In calice tulipano, per cogliere ogni sfumatura della spezieria.',
      img: 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Calice con amaro liscio a 16°C',
    },
    {
      badge: '8°C',
      titolo: 'Con ghiaccio',
      desc: 'Un cubo grande, scorza d\'arancia, eleganza pura.',
      img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Bicchiere con ghiaccio e scorza d\'arancia',
    },
    {
      badge: 'Cocktail',
      titolo: 'In miscelazione',
      desc: 'Anima audace di Negroni rinascimentali e nuovi rituali d\'autore.',
      img: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80&auto=format&fit=crop',
      imgAlt: 'Cocktail Negroni in miscelazione',
    },
  ],
};

export const bottiglia = {
  eyebrow: 'La bottiglia',
  h2: 'Il manufatto',
  subtitle: '70 cl · 31% vol. · piccoli lotti',
  tasting: 'Un amaro botanico ferrarese dal profilo scuro, vegetale e balsamico. Aglio nero fermentato, foglie di ulivo, erbe officinali e spezie amare costruiscono un sorso profondo, elegante e persistente.',
  specs: [
    { label: 'Tipologia',  value: 'Amaro botanico ferrarese' },
    { label: 'Formato',    value: '70 cl' },
    { label: 'Gradazione', value: '31% vol.' },
    { label: 'Servizio',   value: 'Liscio a 16°C o con ghiaccio' },
    { label: 'Produzione', value: 'Piccoli lotti' },
  ],
  cta:     { label: 'Richiedi una degustazione→', href: '/contatti' },
  caption: 'Edizione limitata · numerata a mano',
  imgAlt:  'Bottiglia Veleno di Lucrezia — Amaro botanico ferrarese 70 cl, 31% vol.',
};

export const contatti = {
  eyebrow: 'Contatti',
  h2: 'Scrivi alla spezieria',
  intro: 'Per ordini, collaborazioni e curiosità d\'altri tempi.',
  email: 'velenodilucrezia@gmail.com',
  form: {
    fields: {
      nome:      { label: 'Nome',      placeholder: 'Il tuo nome',            type: 'text'  },
      email:     { label: 'Email',     placeholder: 'nome@email.it',          type: 'email' },
      messaggio: { label: 'Messaggio', placeholder: 'Raccontaci cosa cerchi…', type: 'textarea' },
    },
    consentText: 'Ho letto e accetto la',
    consentLink: 'Privacy Policy',
    submit:  'Invia',
    success: 'Messaggio inviato. Ti risponderemo presto dalla spezieria.',
    error:   'Qualcosa è andato storto. Riprova o scrivi a velenodilucrezia@gmail.com.',
  },
};

export const footer = {
  wordmark: 'Veleno di Lucrezia',
  tagline: 'Amaro botanico · Ferrara',
  disclaimer: 'Bevi responsabilmente · 18+',
  links: [
    { label: 'Email',         href: 'mailto:velenodilucrezia@gmail.com' },
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Cookie Policy',  href: '/cookie-policy' },
  ],
  monogramAlt: 'Monogramma Veleno di Lucrezia',
};

export const ageGate = {
  question: 'Hai compiuto 18 anni?',
  yes: 'Sì, entra',
  no: 'No',
  disclaimer: 'Bevi responsabilmente. Accedi solo se hai compiuto 18 anni.',
  privacyText: 'Consultando questo sito accetti la nostra',
  privacyLink: 'Privacy Policy',
};

export const jsonLd = {
  product: {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: 'Veleno di Lucrezia',
    description:
      'Amaro botanico ferrarese artigianale ispirato alle spezierie rinascimentali. Aglio nero fermentato, foglie di ulivo, erbe officinali e spezie amare. 70 cl, 31% vol.',
    brand: { '@type': 'Brand', name: 'Veleno di Lucrezia' },
    category: 'Amaro / Liquore botanico',
  },
  organization: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Veleno di Lucrezia',
    url: 'https://www.velenodilucrezia.it',
    email: 'velenodilucrezia@gmail.com',
    address: { '@type': 'PostalAddress', addressLocality: 'Ferrara', addressCountry: 'IT' },
  },
};
