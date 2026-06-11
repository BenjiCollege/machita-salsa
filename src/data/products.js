// Product catalog for Machita.
// `image` points to a file in /public/products — drop real photography there
// using these filenames and the cards will pick them up automatically. Until
// then, ProductCard renders a styled placeholder label.
//
// `stripePriceId` — create a Price in your Stripe dashboard for each product
// and paste its id (price_...) here to enable online checkout.

export const products = [
  {
    id: 'original-4oz',
    name: 'Machita Original',
    size: '4 oz',
    price: 9,
    stripePriceId: 'price_REPLACE_ORIGINAL_4OZ',
    image: '/products/original-4oz.jpg',
    badge: 'Fan favorite',
    accent: 'gold',
    description:
      'Our signature salsa macha — toasted chiles, garlic, peanuts and sesame in golden oil. A perfect first jar.',
  },
  {
    id: 'original-8oz',
    name: 'Machita Original',
    size: '8 oz',
    price: 15,
    stripePriceId: 'price_REPLACE_ORIGINAL_8OZ',
    image: '/products/original-8oz.jpg',
    badge: 'Best value',
    accent: 'gold',
    description:
      'The big jar for the household that puts it on everything. Same beloved recipe, twice the fire.',
  },
  {
    id: 'extra-fuego-8oz',
    name: 'Machita Extra Fuego',
    size: '8 oz',
    price: 17,
    stripePriceId: 'price_REPLACE_EXTRA_FUEGO_8OZ',
    image: '/products/extra-fuego-8oz.jpg',
    badge: 'Extra hot',
    accent: 'chile',
    description:
      'Cranked-up heat for the brave. More árbol, more chile de árbol crunch, the same deep toasted flavor.',
  },
  {
    id: 'gift-pack',
    name: 'Machita Gift Pack',
    size: 'Set of 3',
    price: 42,
    stripePriceId: 'price_REPLACE_GIFT_PACK',
    image: '/products/gift-pack.jpg',
    badge: 'Gift it',
    accent: 'gold',
    description:
      'Original 4 oz, Original 8 oz and Extra Fuego 8 oz wrapped and ready to gift. The whole familia in one box.',
  },
]
