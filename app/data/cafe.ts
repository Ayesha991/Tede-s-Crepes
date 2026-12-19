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

export const MENU_CATEGORIES: MenuCategory[] = [
  'Hot Coffee',
  'Iced Coffee',
  'Matcha',
  'Chocolate & Shakes'
]

export const MILK_OPTIONS =
  'Choice of milk: Whole milk, oat, almond, coconut or lactose-free.'

export const MENU_ITEMS: MenuItem[] = [
  // Hot Coffee
  { id: 'espresso', name: 'Espresso', price: 13, category: 'Hot Coffee' },
  { id: 'americano', name: 'Americano', price: 15, category: 'Hot Coffee' },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    price: 20,
    category: 'Hot Coffee',
    featured: true
  },
  { id: 'latte', name: 'Latte', price: 20, category: 'Hot Coffee' },
  {
    id: 'spanish-latte',
    name: 'Spanish latte',
    price: 22,
    category: 'Hot Coffee',
    tag: 'Signature',
    featured: true
  },
  { id: 'cortado', name: 'Cortado', price: 20, category: 'Hot Coffee' },
  {
    id: 'spanish-cortado',
    name: 'Spanish cortado',
    price: 22,
    category: 'Hot Coffee'
  },
  { id: 'flat-white', name: 'Flat white', price: 20, category: 'Hot Coffee' },
  { id: 'macchiato', name: 'Macchiato', price: 15, category: 'Hot Coffee' },
  {
    id: 'v60',
    name: 'V60',
    description: 'Hand-poured filter coffee.',
    price: 32,
    category: 'Hot Coffee',
    tag: 'Signature',
    featured: true
  },

  // Iced Coffee
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    price: 15,
    category: 'Iced Coffee'
  },
  { id: 'iced-latte', name: 'Iced latte', price: 20, category: 'Iced Coffee' },
  {
    id: 'iced-spanish-latte',
    name: 'Iced Spanish latte',
    price: 22,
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
    price: 27,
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
  }
]

export const CAFE_INFO = {
  name: "Tede's Crepes",
  tagline: 'Specialty Coffee, Matcha & Crepes',
  address: '[Street Address Placeholder]',
  city: '[City, Country Placeholder]',
  phone: '[+00 000 000 0000]',
  whatsappUrl: 'https://wa.me/0000000000',
  mapsUrl: 'https://maps.google.com/?q=Tedes+Crepes',
  email: '[hello@tedescrepes.com]',
  hours: [
    { days: 'Monday – Friday', time: '[00:00 AM – 00:00 PM]' },
    { days: 'Saturday – Sunday', time: '[00:00 AM – 00:00 PM]' }
  ]
}
