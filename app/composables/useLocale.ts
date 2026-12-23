import { computed, onMounted, watch } from 'vue'

export type Locale = 'en' | 'ar'

const STORAGE_KEY = 'teddys-crepes-locale'

const CATEGORY_AR: Record<string, string> = {
  'Hot Coffee': 'قهوة ساخنة',
  'Iced Coffee': 'قهوة مثلجة',
  Matcha: 'ماتشا',
  'Chocolate & Shakes': 'شوكولاتة وميلك شيك',
  Refreshers: 'منعشات',
  Delicacies: 'حلويات'
}

const ITEM_NAME_AR: Record<string, string> = {
  espresso: 'إسبريسو',
  americano: 'أمريكانو ساخن',
  cappuccino: 'كابتشينو',
  latte: 'لاتيه',
  'spanish-latte': 'سبانيش لاتيه',
  'caramel-latte': 'كراميل لاتيه',
  'vanilla-latte': 'فانيلا لاتيه',
  cortado: 'كورتادو',
  'spanish-cortado': 'سبانيش كورتادو',
  'flat-white': 'فلات وايت',
  piccolo: 'بيكولو',
  macchiato: 'ماكياتو',
  v60: 'V60 قهوة مقطرة',
  'v60-tobacco': 'V60 — توباكو',
  'v60-strawberry-passion': 'V60 — فراولة وباشن فروت',
  'v60-strawberry-hibiscus': 'V60 — فراولة وكركديه',
  'iced-americano': 'أمريكانو مثلج',
  'iced-latte': 'لاتيه مثلج',
  'iced-spanish-latte': 'سبانيش لاتيه مثلج',
  'iced-vanilla-latte': 'فانيلا لاتيه مثلج',
  'iced-caramel-latte': 'كراميل لاتيه مثلج',
  'iced-spanish-cortado': 'سبانيش كورتادو مثلج',
  'classic-matcha': 'ماتشا كلاسيك',
  'strawberry-matcha': 'ماتشا فراولة',
  'mango-matcha': 'ماتشا مانجو',
  'passion-fruit-matcha': 'ماتشا باشن فروت',
  'vanilla-matcha': 'ماتشا فانيلا',
  'hot-chocolate': 'هوت شوكليت',
  'lotus-milkshake': 'ميلك شيك لوتس',
  'oreo-milkshake': 'ميلك شيك أوريو',
  'vanilla-milkshake': 'ميلك شيك فانيلا',
  'chocolate-milkshake': 'ميلك شيك شوكولاتة',
  'strawberry-milkshake': 'ميلك شيك فراولة',
  'fresh-fusion': 'فريش فيوجن',
  'galaxy-fizz': 'جالاكسي فيز',
  'strawberry-mint-fizz': 'ستروبيري منت فيز',
  'tropical-passion-fizz': 'تروبيكال باشن فيز',
  'chocolate-chips-cookie': 'كوكيز رقائق الشوكولاتة',
  'kinder-cookie': 'كوكيز كيندر',
  'molten-cookie-vanilla-ice-cream': 'مولتن كوكيز مع آيس كريم فانيلا',
  crepes: 'كريب',
  'mini-pancakes': 'ميني بان كيك',
  'strawberry-chocolate': 'فراولة بالشوكولاتة'
}

const ITEM_DESC_AR: Record<string, string> = {
  v60: 'قهوة مقطرة محضّرة يدوياً.',
  'v60-tobacco': 'قهوة مقطرة محضّرة يدوياً.',
  'v60-strawberry-passion': 'قهوة مقطرة محضّرة يدوياً.',
  'v60-strawberry-hibiscus': 'قهوة مقطرة محضّرة يدوياً.',
  crepes: 'الإضافات: نوتيلا، فستق، كيندر، لوتس، شوكولاتة بيضاء.',
  'mini-pancakes': 'إضافات من اختيارك: نوتيلا، كيندر، فستق، لوتس، شوكولاتة بيضاء.'
}

export const useLocale = () => {
  const locale = useState<Locale>('locale', () => 'en')
  const initialized = useState<boolean>('locale-initialized', () => false)

  const applyDocumentDirection = (loc: Locale) => {
    if (import.meta.client) {
      document.documentElement.dir = loc === 'ar' ? 'rtl' : 'ltr'
      document.documentElement.lang = loc
    }
  }

  onMounted(() => {
    if (!initialized.value) {
      initialized.value = true
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (saved === 'ar' || saved === 'en') {
          locale.value = saved
        }
      } catch {
        // Ignore storage errors
      }
    }
    applyDocumentDirection(locale.value)
  })

  watch(locale, (val) => {
    applyDocumentDirection(val)
    if (import.meta.client) {
      try {
        localStorage.setItem(STORAGE_KEY, val)
      } catch {
        // Ignore storage errors
      }
    }
  })

  const toggleLocale = () => {
    locale.value = locale.value === 'en' ? 'ar' : 'en'
  }

  const isAr = computed(() => locale.value === 'ar')

  const t = (en: string, ar: string) => (locale.value === 'ar' ? ar : en)

  const tCategory = (cat: string) =>
    locale.value === 'ar' ? CATEGORY_AR[cat] || cat : cat

  const tItemName = (id: string, fallback: string) =>
    locale.value === 'ar' ? ITEM_NAME_AR[id] || fallback : fallback

  const tItemDesc = (id: string, fallback?: string) =>
    locale.value === 'ar' ? ITEM_DESC_AR[id] || fallback : fallback

  return {
    locale,
    isAr,
    toggleLocale,
    t,
    tCategory,
    tItemName,
    tItemDesc
  }
}
