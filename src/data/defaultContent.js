// Bundled fallback for the editable site content. The live site loads
// public/content.json (published via the /admin dashboard) and merges it
// over these defaults, then applies any local admin draft on top.
//
// Shape note: fields with { en, es } are bilingual; everything else is shared.

export const defaultContent = {
  contact: {
    // WhatsApp number in international format, DIGITS ONLY.
    whatsappNumber: '19566244141',
    phoneDisplay: '+1 (956) 624-4141',
    email: 'lapotosina1970@yahoo.com',
    owner: 'Imelda Mendez',
    instagramUrl: 'https://instagram.com/machita.salsa',
    instagramHandle: '@machita.salsa',
  },

  hero: {
    description: {
      en: 'Handcrafted salsa macha made with toasted chiles, garlic, nuts, seeds, and bold local flavor.',
      es: 'Salsa macha artesanal hecha con chiles tostados, ajo, nueces, semillas y mucho sabor local.',
    },
  },

  story: {
    p1: {
      en: 'Machita started the way the best things do — at a family table. A small, local, homemade salsa macha brand inspired by the women who raised us, the traditions they carried, and the fire they cooked with.',
      es: 'Machita empezó como empiezan las mejores cosas — en la mesa de la familia. Una marca local y casera de salsa macha, inspirada en las mujeres que nos criaron, las tradiciones que cargaron y el fuego con el que cocinaban.',
    },
    p2: {
      en: 'Every batch is toasted slowly and made by hand in small quantities, using chiles, garlic, nuts and seeds. No factory, no shortcuts — just real flavor, the way our familia has always made it.',
      es: 'Cada lote se tuesta despacio y se hace a mano en pequeñas cantidades, con chiles, ajo, nueces y semillas. Sin fábrica, sin atajos — puro sabor de verdad, como siempre lo ha hecho nuestra familia.',
    },
  },

  testimonials: [
    {
      enabled: true,
      quote: { en: 'The perfect crunch and heat.', es: 'El crunch y el picor perfectos.' },
      author: { en: 'Local regular', es: 'Clienta de siempre' },
    },
    {
      enabled: true,
      quote: { en: 'I put it on everything.', es: 'Se la pongo a todo.' },
      author: { en: 'Repeat customer', es: 'Cliente frecuente' },
    },
    {
      enabled: true,
      quote: { en: 'Better than regular hot sauce.', es: 'Mejor que cualquier salsa normal.' },
      author: { en: 'New convert', es: 'Nueva fan' },
    },
  ],

  // Two options only: a single 8 oz jar, and a 4-pack at a better price.
  // Adding 4 single jars to the cart auto-upgrades to the 4-pack
  // (see CartContext — SINGLE_ID / PACK_ID / PACK_SIZE must match these ids).
  products: [
    {
      id: 'single-8oz',
      enabled: true,
      name: 'Machita',
      size: '8 oz',
      price: 10,
      image: '/products/original-8oz.jpg',
      accent: 'gold',
      badge: { en: 'Single jar', es: 'Frasco individual' },
      description: {
        en: 'One 8 oz jar of our signature salsa macha — toasted chiles, garlic, peanuts and sesame in golden oil.',
        es: 'Un frasco de 8 oz de nuestra salsa macha clásica — chiles tostados, ajo, cacahuate y ajonjolí en aceite dorado.',
      },
    },
    {
      id: 'pack-4',
      enabled: true,
      name: 'Machita Gift Pack',
      size: '4 × 8 oz',
      price: 35,
      image: '/products/gift-pack.jpg',
      accent: 'gold',
      badge: { en: 'Pack of 4 · Save $5', es: 'Paquete de 4 · Ahorra $5' },
      description: {
        en: 'Four full 8 oz jars at a better price — perfect to share or gift. The whole familia in one box.',
        es: 'Cuatro frascos de 8 oz a mejor precio — perfecto para compartir o regalar. Toda la familia en una caja.',
      },
    },
  ],
}
