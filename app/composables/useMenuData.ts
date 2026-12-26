import { computed } from 'vue'
import { MENU_CATEGORIES, MENU_ITEMS, type MenuItem } from '~/data/cafe'

export interface SanityCategory {
  _id: string
  title: string
  titleAr?: string
  imageUrl?: string
  order?: number
}

export interface SanityProduct extends MenuItem {
  nameAr?: string
  descriptionAr?: string
  categoryAr?: string
  imageUrl?: string
}

const MENU_QUERY = groq`{
  "categories": *[_type == "category"] | order(coalesce(order, 99) asc, _createdAt asc) {
    _id,
    title,
    titleAr,
    "imageUrl": image.asset->url,
    order
  },
  "products": *[_type == "product"] {
    "id": _id,
    name,
    nameAr,
    description,
    descriptionAr,
    price,
    tag,
    featured,
    "category": category->title,
    "categoryAr": category->titleAr,
    "imageUrl": image.asset->url
  }
}`

export const useMenuData = () => {
  const { data } = useSanityQuery<{
    categories: SanityCategory[]
    products: SanityProduct[]
  }>(MENU_QUERY)

  const categories = computed(() => {
    if (data.value?.categories?.length) {
      return data.value.categories
        .map((c) => c.title)
        .filter((title) => title && title.toLowerCase() !== 'all')
    }
    return [...MENU_CATEGORIES]
  })

  const products = computed<SanityProduct[]>(() => {
    if (data.value?.products?.length) {
      return data.value.products
    }
    return MENU_ITEMS
  })

  const categoryImages = computed<Record<string, string>>(() => {
    const map: Record<string, string> = {}
    if (data.value?.categories) {
      for (const c of data.value.categories) {
        if (c.imageUrl) map[c.title] = c.imageUrl
      }
    }
    return map
  })

  return {
    categories,
    products,
    categoryImages
  }
}
