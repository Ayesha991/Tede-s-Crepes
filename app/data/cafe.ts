export interface MenuItem {
  id: string
  name: string
  description?: string
  price: number
  category: MenuCategory
  tag?: 'Signature' | 'Iced' | 'Hot'
  featured?: boolean
}

export type MenuCategory =
  | 'Hot Coffee'
  | 'Iced Coffee'
  | 'Matcha'
  | 'Chocolate & Shakes'
  | 'Refreshers'
  | 'Delicacies'

export const MENU_CATEGORIES: MenuCategory[] = [
  'Hot Coffee',
  'Iced Coffee',
  'Matcha',
  'Chocolate & Shakes',
  'Refreshers',
  'Delicacies'
]

export const MILK_OPTIONS =
  'Choice of milk: Whole milk, oat, almond, coconut or lactose-free.'

export const MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  { id: 'espresso', name: 'Espresso', price: 15, category: 'Hot Coffee' },
  { id: 'americano', name: 'Hot americano', price: 18, category: 'Hot Coffee' },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    price: 20,
    category: 'Hot Coffee',
    featured: true
  },
  { id: 'latte', name: 'Latte', price: 22, category: 'Hot Coffee' },
  {
    id: 'spanish-latte',
    name: 'Spanish latte',
    price: 24,
    category: 'Hot Coffee',
    tag: 'Signature',
    featured: true
  },
  { id: 'caramel-latte', name: 'Caramel latte', price: 24, category: 'Hot Coffee' },
  { id: 'vanilla-latte', name: 'Vanilla latte', price: 24, category: 'Hot Coffee' },
  { id: 'cortado', name: 'Cortado', price: 20, category: 'Hot Coffee' },
  {
    id: 'spanish-cortado',
    name: 'Spanish cortado',
    price: 22,
    category: 'Hot Coffee'
  },
  { id: 'flat-white', name: 'Flat white', price: 20, category: 'Hot Coffee' },
  { id: 'piccolo', name: 'Piccolo', price: 20, category: 'Hot Coffee' },
  { id: 'macchiato', name: 'Macchiato', price: 18, category: 'Hot Coffee' },
  {
    id: 'v60',
    name: 'V60',
    description: 'Hand-poured filter coffee.',
    price: 32,
    category: 'Hot Coffee',
    tag: 'Signature',
    featured: true
  },
  {
    id: 'v60-tobacco',
    name: 'V60 — Tobacco',
    description: 'Hand-poured filter coffee.',
    price: 32,
    category: 'Hot Coffee'
  },
  {
    id: 'v60-strawberry-passion',
    name: 'V60 — Strawberry & Passion Fruit',
    description: 'Hand-poured filter coffee.',
    price: 32,
    category: 'Hot Coffee'
  },
  {
    id: 'v60-strawberry-hibiscus',
    name: 'V60 — Strawberry & Hibiscus',
    description: 'Hand-poured filter coffee.',
    price: 32,
    category: 'Hot Coffee'
  },

  // Iced Coffee
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    price: 15,
    category: 'Iced Coffee'
  },
  { id: 'iced-latte', name: 'Iced latte', price: 22, category: 'Iced Coffee' },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish latte',
    price: 24,
    category: 'Iced Coffee',
    tag: 'Signature',
    featured: true
  },
  {
    id: 'iced-vanilla-latte',
    name: 'Iced vanilla latte',
    price: 24,
    category: 'Iced Coffee'
  },
  {
    id: 'iced-caramel-latte',
    name: 'Iced caramel latte',
    price: 24,
    category: 'Iced Coffee'
  },
  {
    id: 'iced-spanish-cortado',
    name: 'Iced Spanish cortado',
    price: 22,
    category: 'Iced Coffee'
  },

  // Matcha
  {
    id: 'classic-matcha',
    name: 'Classic matcha',
    price: 29,
    category: 'Matcha'
  },
  {
    id: 'strawberry-matcha',
    name: 'Strawberry matcha',
    price: 29,
    category: 'Matcha',
    tag: 'Signature',
    featured: true
  },
  { id: 'mango-matcha', name: 'Mango matcha', price: 29, category: 'Matcha' },
  {
    id: 'passion-fruit-matcha',
    name: 'Passion fruit matcha',
    price: 29,
    category: 'Matcha'
  },
  {
    id: 'vanilla-matcha',
    name: 'Vanilla matcha',
    price: 29,
    category: 'Matcha'
  },

  // Chocolate & Shakes
  {
    id: 'hot-chocolate',
    name: 'Hot chocolate',
    price: 25,
    category: 'Chocolate & Shakes',
    tag: 'Hot'
  },
  {
    id: 'lotus-milkshake',
    name: 'Lotus milkshake',
    price: 22,
    category: 'Chocolate & Shakes'
  },
  {
    id: 'oreo-milkshake',
    name: 'Oreo milkshake',
    price: 22,
    category: 'Chocolate & Shakes'
  },
  {
    id: 'vanilla-milkshake',
    name: 'Vanilla milkshake',
    price: 22,
    category: 'Chocolate & Shakes'
  },
  {
    id: 'chocolate-milkshake',
    name: 'Chocolate milkshake',
    price: 22,
    category: 'Chocolate & Shakes',
    featured: true
  },
  {
    id: 'strawberry-milkshake',
    name: 'Strawberry milkshake',
    price: 22,
    category: 'Chocolate & Shakes'
  },

  // Refreshers
  {
    id: 'fresh-fusion',
    name: 'Fresh Fusion',
    price: 25,
    category: 'Refreshers'
  },
  {
    id: 'galaxy-fizz',
    name: 'Galaxy Fizz',
    price: 25,
    category: 'Refreshers'
  },
  {
    id: 'strawberry-mint-fizz',
    name: 'Strawberry Mint Fizz',
    price: 25,
    category: 'Refreshers'
  },
  {
    id: 'tropical-passion-fizz',
    name: 'Tropical Passion Fizz',
    price: 25,
    category: 'Refreshers'
  },

  // Delicacies
  {
    id: 'chocolate-chips-cookie',
    name: 'Chocolate chips cookie',
    price: 13,
    category: 'Delicacies'
  },
  {
    id: 'kinder-cookie',
    name: 'Kinder cookie',
    price: 13,
    category: 'Delicacies'
  },
  {
    id: 'molten-cookie-vanilla-ice-cream',
    name: 'Molten cookie and vanilla ice cream',
    price: 25,
    category: 'Delicacies'
  },
  {
    id: 'crepes',
    name: 'Crepes',
    description: 'Toppings: Nutella, pistachio, kinder, lotus, white chocolate.',
    price: 25,
    category: 'Delicacies'
  },
  {
    id: 'mini-pancakes',
    name: 'Mini pancakes',
    description:
      'Toppings of your choice: Nutella, kinder, pistachio, lotus, white chocolate.',
    price: 25,
    category: 'Delicacies'
  },
  {
    id: 'strawberry-chocolate',
    name: 'Strawberry chocolate',
    price: 30,
    category: 'Delicacies'
  }
]

export const CAFE_INFO = {
  name: "Teddy’s Crepes",
  tagline: 'Specialty Coffee, Matcha & Crepes',
  address: 'Nad al Sheba 1',
  city: 'Dubai, UAE',
  phone: '+971 55 255 5740',
  whatsappUrl: 'https://wa.me/971552555740',
  instagramUrl:
    'https://www.instagram.com/teddyscrepes?hvrq=MW1wMmo5cmM0cGh6cg%3D%3D&utm_source=qr',
  mapsUrl: 'https://maps.app.goo.gl/eZckYRA5QJtikh7M9?g_st=ipc',
  email: '[hello@teddyscrepes.com]',
  hours: [
    { days: 'Monday – Friday', time: '12:00 PM – 11:00 PM' },
    { days: 'Saturday – Sunday', time: '12:00 PM – 11:00 PM' }
  ]
}
