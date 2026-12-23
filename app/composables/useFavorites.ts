import { computed, onMounted } from 'vue'
import { MENU_ITEMS } from '~/data/cafe'

const STORAGE_KEY = 'teddys-crepes-favourites'

export const useFavorites = () => {
  const favorites = useState<string[]>('favorites', () => [])
  const initialized = useState<boolean>('favorites-initialized', () => false)

  onMounted(() => {
    if (initialized.value) return
    initialized.value = true
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) {
          favorites.value = parsed.filter((id): id is string => typeof id === 'string')
        }
      }
    } catch {
      // Ignore storage errors
    }
  })

  const persist = () => {
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
      } catch {
        // Ignore storage errors
      }
    }
  }

  const isFavorite = (id: string) => favorites.value.includes(id)

  const toggleFavorite = (id: string) => {
    if (favorites.value.includes(id)) {
      favorites.value = favorites.value.filter((item) => item !== id)
    } else {
      favorites.value = [...favorites.value, id]
    }
    persist()
  }

  const favoriteCount = computed(() => favorites.value.length)

  const favoriteItems = computed(() =>
    MENU_ITEMS.filter((item) => favorites.value.includes(item.id))
  )

  return {
    favorites,
    favoriteCount,
    favoriteItems,
    isFavorite,
    toggleFavorite
  }
}
