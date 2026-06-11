// Bundled fallback for the editable site content. The live site loads
// public/content.json (published via the /admin dashboard) and merges it
// over these defaults, then applies any local admin draft on top.
//
// Shape note: fields with { en, es } are bilingual; everything else is shared.

export const defaultContent = {
  contact: {
    // WhatsApp number in international format, DIGITS ONLY.
    whatsappNumber: '15551234567',
    phoneDisplay: '+1 (555) 123-4567',
    email: 'orders.machita@example.com',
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
      quote: { en: 'The perfect crunch and heat.', es: 'El crunch y el picor perfectos.' },
      author: { en: 'Local regular', es: 'Clienta de siempre' },
    },
    {
      quote: { en: 'I put it on everything.', es: 'Se la pongo a todo.' },
      author: { en: 'Repeat customer', es: 'Cliente frecuente' },
    },
    {
      quote: { en: 'Better than regular hot sauce.', es: 'Mejor que cualquier salsa normal.' },
      author: { en: 'New convert', es: 'Nueva fan' },
    },
  ],

  products: [
    {
      id: 'original-4oz',
      name: 'Machita Original',
      size: '4 oz',
      price: 9,
      image: '/products/original-4oz.jpg',
      accent: 'gold',
      badge: { en: 'Fan favorite', es: 'La favorita' },
      description: {
        en: 'Our signature salsa macha — toasted chiles, garlic, peanuts and sesame in golden oil. A perfect first jar.',
        es: 'Nuestra salsa macha clásica — chiles tostados, ajo, cacahuate y ajonjolí en aceite dorado. El frasco perfecto para empezar.',
      },
    },
    {
      id: 'original-8oz',
      name: 'Machita Original',
      size: '8 oz',
      price: 15,
      image: '/products/original-8oz.jpg',
      accent: 'gold',
      badge: { en: 'Best value', es: 'Mejor precio' },
      description: {
        en: 'The big jar for the household that puts it on everything. Same beloved recipe, twice the fire.',
        es: 'El frasco grande para la casa que se la pone a todo. La misma receta querida, el doble de fuego.',
      },
    },
    {
      id: 'extra-fuego-8oz',
      name: 'Machita Extra Fuego',
      size: '8 oz',
      price: 17,
      image: '/products/extra-fuego-8oz.jpg',
      accent: 'chile',
      badge: { en: 'Extra hot', es: 'Pica más' },
      description: {
        en: 'Cranked-up heat for the brave. More árbol, more crunch, the same deep toasted flavor.',
        es: 'Más picor para los valientes. Más chile de árbol, más crunch, el mismo sabor tostado y profundo.',
      },
    },
    {
      id: 'gift-pack',
      name: 'Machita Gift Pack',
      size: 'Set of 3',
      price: 42,
      image: '/products/gift-pack.jpg',
      accent: 'gold',
      badge: { en: 'Gift it', es: 'Para regalar' },
      description: {
        en: 'Original 4 oz, Original 8 oz and Extra Fuego 8 oz wrapped and ready to gift. The whole familia in one box.',
        es: 'Original 4 oz, Original 8 oz y Extra Fuego 8 oz, envueltos y listos para regalar. Toda la familia en una caja.',
      },
    },
  ],
}
