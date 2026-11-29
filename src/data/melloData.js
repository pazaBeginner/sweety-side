export const PRODUCTS = [
  {
    id: 'milk-melt',
    name: 'MILK MELT',
    displayName: 'Milk Melt',
    ctaLabel: 'MEET MILK MELT',
    tagline: 'Your classic happy place.',
    description:
      'Smooth milk chocolate with a creamy finish. Familiar in the best possible way.',
    price: 4.5,
    weight: '85g (3 oz)',
    cocoa: '38% Milk Cocoa',
    category: 'Milk',
    accentColor: '#FFE265',
    badgeText: 'SMOOTH MILK CHOCOLATE',
    image: '/assets/mello/milk-melt.png',
    notes: ['Velvety Dairy Cream', 'Roasted Cocoa Butter', 'Warm Vanilla'],
    ingredients:
      'Fair-trade cane sugar, cocoa butter, whole milk powder, cacao beans, sunflower lecithin, Madagascar vanilla bean.',
    allergens: 'Contains milk. Crafted in a facility that also handles tree nuts.',
  },
  {
    id: 'caramel-crunch',
    name: 'CARAMEL CRUNCH',
    displayName: 'Caramel Crunch',
    ctaLabel: 'MEET CARAMEL CRUNCH',
    tagline: 'A little crunch goes a long way.',
    description:
      'Milk chocolate, golden caramel pieces, and crispy rice. A sweet little interruption to your usual routine.',
    price: 4.75,
    weight: '85g (3 oz)',
    cocoa: '38% Milk Cocoa',
    category: 'Milk',
    accentColor: '#FF9257',
    badgeText: 'CARAMEL + CRISPY RICE',
    image: '/assets/mello/caramel-crunch.png',
    notes: ['Salted Butter Caramel', 'Toasted Crispy Rice', 'Creamy Milk Base'],
    ingredients:
      'Fair-trade cane sugar, cocoa butter, whole milk powder, cacao beans, golden caramel pearls (sugar, butter, sea salt), puffed crispy rice, sunflower lecithin.',
    allergens: 'Contains milk. May contain traces of soy and tree nuts.',
  },
  {
    id: 'berry-bliss',
    name: 'BERRY BLISS',
    displayName: 'Berry Bliss',
    ctaLabel: 'MEET BERRY BLISS',
    tagline: 'Dark chocolate. Bright personality.',
    description:
      'Rich dark chocolate meets tangy strawberry pieces for a fruity twist on your chocolate break.',
    price: 4.75,
    weight: '85g (3 oz)',
    cocoa: '64% Dark Cocoa',
    category: 'Dark',
    accentColor: '#FF87AB',
    badgeText: 'DARK + STRAWBERRY',
    image: '/assets/mello/berry-bliss.png',
    notes: ['Freeze-Dried Strawberry', 'Bright Berry Zest', 'Fudgy Dark Cacao'],
    ingredients:
      'Cacao beans, fair-trade cane sugar, cocoa butter, freeze-dried strawberries, sunflower lecithin, natural vanilla.',
    allergens: 'Dairy-free recipe. Crafted on shared equipment with milk and tree nuts.',
  },
  {
    id: 'midnight-salt',
    name: 'MIDNIGHT SALT',
    displayName: 'Midnight Salt',
    ctaLabel: 'MEET MIDNIGHT SALT',
    tagline: 'For your darker chocolate days.',
    description:
      'Deep cocoa flavor with a sprinkle of sea salt. Bold, balanced, and ready for your evening unwind.',
    price: 4.75,
    weight: '85g (3 oz)',
    cocoa: '72% Dark Cocoa',
    category: 'Dark',
    accentColor: '#C9BCFF',
    badgeText: 'DARK + SEA SALT',
    image: '/assets/mello/midnight-salt.png',
    notes: ['Flaky Sea Salt', 'Deep Roasted Espresso', 'Velvet Dark Finish'],
    ingredients:
      'Cacao beans, fair-trade cane sugar, cocoa butter, flaky Atlantic sea salt, sunflower lecithin.',
    allergens: 'Dairy-free recipe. Crafted on shared equipment with milk and tree nuts.',
  },
];

export const MELLO_MIX_PRODUCT = {
  id: 'mello-mix',
  name: 'MELLO MIX',
  displayName: 'Mello Mix — 4 Flavors',
  ctaLabel: 'SHOP THE MELLO MIX',
  tagline: 'Four flavors. One happy box.',
  description:
    'Bring home the complete Mello collection: Milk Melt, Caramel Crunch, Berry Bliss, and Midnight Salt packed together for sharing or taste-testing.',
  price: 16.0,
  compareAtPrice: 18.75,
  weight: '340g (4 × 85g)',
  cocoa: '38% – 72% Assorted',
  category: 'Bundles',
  accentColor: '#FFE265',
  badgeText: '4 FULL-SIZE BARS',
  image: '/assets/mello/mello-mix-lavender.png',
  darkImage: '/assets/mello/mello-mix-dark.png',
  notes: ['Milk Melt', 'Caramel Crunch', 'Berry Bliss', 'Midnight Salt'],
  ingredients:
    'Includes one full-size bar each of Milk Melt, Caramel Crunch, Berry Bliss, and Midnight Salt.',
  allergens: 'Contains milk. Crafted in a facility that handles tree nuts.',
};

export const ALL_CATALOG_ITEMS = [...PRODUCTS, MELLO_MIX_PRODUCT];

export const FAQS = [
  {
    id: 'first-flavor',
    question: 'Which flavor should I try first?',
    answer:
      'Start with Milk Melt for something classic, Caramel Crunch for texture, Berry Bliss for a fruity twist, or Midnight Salt for a deeper cocoa flavor.',
    defaultOpen: true,
  },
  {
    id: 'all-four',
    question: 'Can I try all four flavors?',
    answer:
      'The variety pack brings the full collection together so you can find your favorite.',
    defaultOpen: true,
  },
  {
    id: 'allergens',
    question: 'Where can I check ingredients and allergens?',
    answer:
      'Every bar lists its full cacao percentage, ingredients, and allergen notes on the back of the wrapper—and inside each flavor card right here on the site. Milk Melt and Caramel Crunch contain dairy; Berry Bliss and Midnight Salt are crafted with dark chocolate on shared equipment.',
    defaultOpen: false,
  },
  {
    id: 'storage',
    question: 'How should I store my chocolate?',
    answer:
      'Keep your Mello bars in a cool, dry pantry or desk drawer around 60–68°F (15–20°C) away from direct sunlight. Avoid the fridge if you can so the chocolate keeps its glossy snap and velvety melt.',
    defaultOpen: false,
  },
];

export const MOMENTS = [
  {
    id: 'moment-1',
    image: '/assets/mello/moment-1.png',
    caption: 'Desk-drawer discoveries',
    productId: 'caramel-crunch',
  },
  {
    id: 'moment-2',
    image: '/assets/mello/moment-2.png',
    caption: 'Picnic-table favorites',
    productId: 'berry-bliss',
  },
  {
    id: 'moment-3',
    image: '/assets/mello/moment-3.png',
    caption: 'One more square before the credits',
    productId: 'midnight-salt',
  },
  {
    id: 'moment-4',
    image: '/assets/mello/moment-4.png',
    caption: 'The after-dinner square',
    productId: 'milk-melt',
  },
];
