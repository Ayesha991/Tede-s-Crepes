<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MENU_CATEGORIES, MILK_OPTIONS, type MenuCategory, type MenuItem } from '~/data/cafe'
import { useFavorites } from '~/composables/useFavorites'
import { useLocale } from '~/composables/useLocale'
import { useMenuData } from '~/composables/useMenuData'
import { usePageSeo } from '~/composables/usePageSeo'

const { isFavorite, toggleFavorite } = useFavorites()
const { t, tCategory, tItemName, tItemDesc } = useLocale()
const { categories: sanityCategories, products: sanityProducts } = useMenuData()

usePageSeo({
  title: 'Menu — Teddy’s Crepes | Coffee, Matcha, Shakes & Sweets',
  description:
    'Explore the full menu at Teddy’s Crepes in Dubai: hot & iced specialty coffee, ceremonial matcha, milkshakes, refreshers, cookies, mini pancakes, and crepes.',
  path: '/menu',
  image: '/images/menu-hero.jpeg',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' }
  ],
  extraJsonLd: {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: 'Teddy’s Crepes Menu',
    url: 'https://www.teddyscrepes.ae/menu'
  }
})
const selectedItem = ref<(MenuItem & { imageUrl?: string }) | null>(null)

const route = useRoute()
const router = useRouter()

const activeCategory = ref<'All' | MenuCategory>('All')

const syncFromQuery = () => {
  const q = route.query.category
  if (typeof q === 'string' && MENU_CATEGORIES.includes(q as MenuCategory)) {
    activeCategory.value = q as MenuCategory
  } else {
    activeCategory.value = 'All'
  }
}

syncFromQuery()
watch(() => route.query.category, syncFromQuery)

const selectCategory = (cat: 'All' | MenuCategory) => {
  activeCategory.value = cat
  if (cat === 'All') {
    router.replace({ query: {} })
  } else {
    router.replace({ query: { category: cat } })
  }
}

const visibleCategories = computed(() => {
  if (activeCategory.value === 'All') {
    return sanityCategories.value
  }
  return [activeCategory.value]
})

const productImages: Record<string, string> = {
  espresso: '/images/coffees/espresso.jpeg',
  americano: '/images/coffees/Hot americano.jpeg',
  cappuccino: '/images/coffees/Cappuccino.jpeg',
  latte: '/images/hot chocolate/hot chocolate.jpeg',
  'spanish-latte': '/images/hot chocolate/hot chocolate.jpeg',
  'caramel-latte': '/images/hot chocolate/hot chocolate.jpeg',
  'vanilla-latte': '/images/hot chocolate/hot chocolate.jpeg',
  cortado: '/images/cortado/cortado.jpeg',
  'spanish-cortado': '/images/cortado/cortado.jpeg',
  'flat-white': '/images/coffees/flat white.jpg',
  piccolo: '/images/coffees/Piccolo.jpeg',
  macchiato: '/images/matcha/macchiato.jpeg',
  v60: '/images/coffees/v60.jpeg',
  'v60-tobacco': '/images/coffees/v60.jpeg',
  'v60-strawberry-passion': '/images/coffees/v60.jpeg',
  'v60-strawberry-hibiscus': '/images/coffees/v60.jpeg',
  'iced-americano': '/images/iced latte/iced americano.jpeg',
  'iced-latte': '/images/iced latte/iced latte.jpeg',
  'iced-spanish-latte': '/images/iced latte/iced latte.jpeg',
  'iced-vanilla-latte': '/images/iced latte/iced latte.jpeg',
  'iced-caramel-latte': '/images/iced latte/iced latte.jpeg',
  'iced-spanish-cortado': '/images/cortado/iced cortado.jpeg',
  'classic-matcha': '/images/matcha/classic matcha.jpeg',
  'strawberry-matcha': '/images/matcha/strawberry matcha.jpeg',
  'mango-matcha': '/images/matcha/mango matcha.jpeg',
  'passion-fruit-matcha': '/images/matcha/passion fruit matcha.jpg',
  'vanilla-matcha': '/images/matcha/vanilla matcha.jpeg',
  'hot-chocolate': '/images/hot chocolate/hot chocolate.jpeg',
  'lotus-milkshake': '/images/milkshakes/lotus milkshake.jpeg',
  'oreo-milkshake': '/images/milkshakes/oreo milkshake.jpeg',
  'vanilla-milkshake': '/images/milkshakes/vanilla milkshake.jpeg',
  'chocolate-milkshake':
    'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=500&q=80',
  'strawberry-milkshake': '/images/milkshakes/strawberry milkshake.jpeg',
  'fresh-fusion': '/images/refreshers/fresh fusion.jpeg',
  'galaxy-fizz': '/images/refreshers/galaxy fizz.jpeg',
  'strawberry-mint-fizz': '/images/refreshers/strawberry mint fizz.jpeg',
  'tropical-passion-fizz': '/images/refreshers/tropical passion fizz.jpeg',
  'chocolate-chips-cookie': '/images/delicacies/Chocolate chips cookie.jpeg',
  'kinder-cookie': '/images/delicacies/Kinder cookie.jpeg',
  'molten-cookie-vanilla-ice-cream':
    '/images/delicacies/Molten cookie and vanilla ice cream.jpeg',
  crepes: '/images/delicacies/Crepes.jpeg',
  'mini-pancakes': '/images/delicacies/Mini pancakes.jpeg',
  'strawberry-chocolate': '/images/delicacies/Strawberry chocolate.jpeg'
}

const itemsByCategory = (cat: string) =>
  sanityProducts.value.filter((item) => item.category === cat)

const shareOnWhatsApp = (item: { name: string; price: number }) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const text = `Check out ${item.name} (AED ${item.price}) at Teddy’s Crepes! ${url}`
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
}
</script>

<template>
  <div class="menu-page">
    <!-- Editorial Menu Hero -->
    <section class="menu-hero">
      <div class="container menu-hero-grid">
        <div class="menu-hero-copy">
          <h1 class="menu-hero-title font-serif">
            <template v-if="t('en', 'ar') === 'ar'">
              تذوّق<br />
              <em>الحلاوة</em>
            </template>
            <template v-else>
              Unwrap<br />
              the <em>Sweetness</em>
            </template>
            <svg viewBox="0 0 28 28" class="title-spark" aria-hidden="true">
              <path
                d="M6 20 L14 6 M13 22 L24 13 M16 25 L26 22"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </h1>
          <p class="menu-hero-sub">
            {{ t('Specialty coffee, matcha, and signature shakes crafted to make your day sweeter.', 'قهوة مختصة، ماتشا، وميلك شيك مميز مُعدّ لإسعاد يومك.') }}
          </p>
          <a href="#menu-catalog" class="btn-primary menu-hero-btn">
            {{ t('Explore Menu', 'استكشف القائمة') }} <span aria-hidden="true">{{ t('→', '←') }}</span>
          </a>
        </div>

        <div class="menu-hero-visual">
          <div class="curved-photo-frame">
            <img
              src="/images/menu-hero.jpeg"
              alt="Teddy’s Crepes menu hero"
              class="curved-photo"
              fetchpriority="high"
            />
            <div class="bars-reveal" aria-hidden="true">
              <span
                v-for="n in 5"
                :key="n"
                class="reveal-bar"
                :style="{ animationDelay: `${(n - 1) * 0.09}s` }"
              />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Sticky Category Filter Bar -->
    <div id="menu-catalog" class="category-bar">
      <div class="container category-scroll" role="tablist" aria-label="Menu Categories">
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'All'"
          class="cat-tab"
          :class="{ 'is-active': activeCategory === 'All' }"
          @click="selectCategory('All')"
        >
          {{ t('All', 'الكل') }}
        </button>
        <button
          v-for="cat in sanityCategories"
          :key="cat"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat"
          class="cat-tab"
          :class="{ 'is-active': activeCategory === cat }"
          @click="selectCategory(cat)"
        >
          {{ tCategory(cat) }}
        </button>
        <button
          type="button"
          role="tab"
          aria-hidden="true"
          tabindex="-1"
          class="cat-tab cat-tab-duplicate"
          :class="{ 'is-active': activeCategory === 'All' }"
          @click="selectCategory('All')"
        >
          {{ t('All', 'الكل') }}
        </button>
        <button
          v-for="cat in sanityCategories"
          :key="`${cat}-dup`"
          type="button"
          role="tab"
          aria-hidden="true"
          tabindex="-1"
          class="cat-tab cat-tab-duplicate"
          :class="{ 'is-active': activeCategory === cat }"
          @click="selectCategory(cat)"
        >
          {{ tCategory(cat) }}
        </button>
      </div>
    </div>

    <!-- Menu Catalog -->
    <div class="container menu-sections">
      <section
        v-for="cat in visibleCategories"
        :key="cat"
        class="menu-section"
      >
        <div class="menu-section-head">
          <h2 class="menu-section-title font-serif">{{ tCategory(cat) }}</h2>
          <span class="menu-section-count tabular-nums">
            {{ itemsByCategory(cat).length }} {{ t('items', 'أصناف') }}
          </span>
        </div>

        <div class="menu-grid">
          <article
            v-for="item in itemsByCategory(cat)"
            :key="item.id"
            class="product-card"
            @click="selectedItem = item"
          >
            <div class="product-card-thumb">
              <img
                :src="item.imageUrl || productImages[item.id] || '/images/menu-drinks.jpg'"
                :alt="item.name"
                class="product-card-img"
                loading="lazy"
                :class="{ 'is-matcha-zoom-out': item.category === 'Matcha' && item.id !== 'strawberry-matcha' }"
              />
              <button
                type="button"
                class="share-btn"
                :aria-label="`Share ${item.name} on WhatsApp`"
                @click.stop="shareOnWhatsApp(item)"
              >
                <svg viewBox="0 0 24 24" class="share-icon" aria-hidden="true">
                  <path
                    d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92c0-1.61-1.31-2.92-2.92-2.92z"
                    fill="currentColor"
                  />
                </svg>
              </button>
              <button
                type="button"
                class="fav-btn"
                :class="{ 'is-active': isFavorite(item.id) }"
                :aria-label="isFavorite(item.id) ? `Remove ${item.name} from favourites` : `Add ${item.name} to favourites`"
                :aria-pressed="isFavorite(item.id)"
                @click.stop="toggleFavorite(item.id)"
              >
                <svg viewBox="0 0 24 24" class="fav-icon" aria-hidden="true">
                  <path
                    d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    :fill="isFavorite(item.id) ? 'currentColor' : 'none'"
                    stroke="currentColor"
                    stroke-width="1.8"
                  />
                </svg>
              </button>
            </div>
            <div class="product-card-body">
              <div class="product-card-top">
                <h3 class="product-card-name font-serif">{{ tItemName(item.id, item.name) }}</h3>
                <span v-if="item.tag" class="product-card-tag">{{ item.tag }}</span>
              </div>
            </div>
            <span class="product-card-price tabular-nums">
              {{ t('AED', 'د.إ') }} {{ item.price }}
            </span>
          </article>
        </div>
      </section>
    </div>

    <!-- Product Detail Modal -->
    <div
      v-if="selectedItem"
      class="product-modal-backdrop"
      role="dialog"
      aria-modal="true"
      :aria-label="selectedItem.name"
      @click.self="selectedItem = null"
    >
      <div class="product-modal">
        <button
          type="button"
          class="product-modal-close"
          aria-label="Close details"
          @click="selectedItem = null"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path
              d="M18 6L6 18M6 6l12 12"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
            />
          </svg>
        </button>
        <div class="product-modal-media">
          <img
            :src="selectedItem.imageUrl || productImages[selectedItem.id] || '/images/menu-drinks.jpg'"
            :alt="selectedItem.name"
            class="product-modal-img"
          />
        </div>
        <div class="product-modal-body">
          <span class="product-modal-cat">{{ tCategory(selectedItem.category) }}</span>
          <h2 class="product-modal-title font-serif">{{ tItemName(selectedItem.id, selectedItem.name) }}</h2>
          <p v-if="selectedItem.description" class="product-modal-desc">
            {{ tItemDesc(selectedItem.id, selectedItem.description) }}
          </p>
          <p class="product-modal-price tabular-nums">
            {{ t('AED', 'د.إ') }} {{ selectedItem.price }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-page {
  padding-top: 0;
}

/* Editorial Menu Hero */
.menu-hero {
  position: relative;
  overflow: hidden;
  padding: calc(var(--header-height) + 2rem) 0 3rem;
}

@media (max-width: 767px) {
  .menu-hero {
    padding: 0 0 2.25rem;
  }

  .menu-hero .container {
    padding-inline: 0;
  }

  .menu-hero-copy {
    padding-inline: 1.25rem;
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .menu-hero-sub {
    display: none;
  }

  .menu-hero-grid {
    gap: 1.5rem;
  }

  .menu-hero-visual {
    order: -1;
    width: 100%;
  }

  .menu-hero-visual .curved-photo-frame {
    aspect-ratio: 1 / 1;
    border-radius: 0;
    border: none;
    box-shadow: 0 14px 32px rgba(70, 21, 34, 0.14);
  }

  .category-bar {
    overflow: hidden;
  }

  .category-scroll {
    justify-content: flex-start;
    width: max-content;
    max-width: none;
    animation: category-marquee 18s linear infinite;
  }

  [dir='rtl'] .category-scroll {
    animation-name: category-marquee-rtl;
  }

  @keyframes category-marquee-rtl {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(50%);
    }
  }

  .category-bar:hover .category-scroll,
  .category-bar:active .category-scroll {
    animation-play-state: paused;
  }

  .cat-tab-duplicate {
    display: inline-flex;
  }
}

@keyframes category-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.menu-hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
}

@media (min-width: 768px) {
  [dir='rtl'] .menu-hero-grid {
    direction: ltr;
  }

  [dir='rtl'] .menu-hero-copy {
    direction: rtl;
    text-align: right;
  }
}

.menu-hero-title {
  position: relative;
  font-size: clamp(3rem, 6vw, 4.75rem);
  font-weight: 500;
  line-height: 1.02;
  letter-spacing: -0.025em;
  margin: 0 0 1.25rem;
  color: var(--text-dark);
}

.menu-hero-title em {
  font-style: italic;
  color: var(--burgundy);
}

.title-spark {
  display: inline-block;
  width: 28px;
  height: 28px;
  color: var(--burgundy);
  vertical-align: top;
  margin-left: 0.25rem;
}

.menu-hero-sub {
  font-size: 1.0625rem;
  color: var(--text-muted);
  max-width: 34ch;
  margin: 0 0 2rem;
}

.menu-hero-btn {
  border-radius: 999px;
  padding: 0.85rem 1.85rem;
}

.menu-hero-visual {
  position: relative;
}

.curved-photo-frame {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 16px;
  border: 2px solid var(--bg-beige);
  box-shadow: 0 18px 40px rgba(70, 21, 34, 0.14);
}

.bars-reveal {
  position: absolute;
  inset: 0;
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  pointer-events: none;
  z-index: 2;
}

.reveal-bar {
  background-color: var(--bg-cream);
  transform: translateY(0);
  animation: bar-slide-up 0.85s var(--ease-editorial) forwards;
}

@keyframes bar-slide-up {
  0% {
    transform: translateY(0);
  }
  100% {
    transform: translateY(-100%);
  }
}

.curved-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Sticky Category Bar */
.category-bar {
  position: sticky;
  top: var(--header-height);
  z-index: 30;
  background-color: rgba(248, 241, 231, 0.96);
  backdrop-filter: blur(8px);
  border-top: 1px solid var(--border-subtle);
  border-bottom: 1px solid var(--border-subtle);
}

.category-scroll {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  overflow-x: auto;
  padding-top: 0.9rem;
  padding-bottom: 0.9rem;
  scrollbar-width: none;
}

.category-scroll::-webkit-scrollbar {
  display: none;
}

@media (min-width: 768px) {
  .cat-tab-duplicate {
    display: none !important;
  }
}

.cat-tab-duplicate {
  display: none;
}

.cat-tab {
  flex-shrink: 0;
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  border: 1px solid rgba(100, 30, 50, 0.14);
  background: rgba(255, 255, 255, 0.55);
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.01em;
  color: var(--text-dark);
  cursor: pointer;
  transition: all 0.22s var(--ease-editorial);
}

.cat-tab:hover {
  color: var(--burgundy);
  background: #ffffff;
  border-color: var(--burgundy);
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(100, 30, 50, 0.08);
}

.cat-tab.is-active {
  background-color: var(--burgundy);
  color: var(--bg-cream);
  border-color: var(--burgundy);
  box-shadow: 0 6px 16px rgba(100, 30, 50, 0.22);
}

/* Menu Sections */
.menu-sections {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
  padding-top: 2.5rem;
}

.milk-options-note {
  margin: 0;
  font-size: 0.875rem;
  color: var(--text-muted);
}

.menu-section-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  border-bottom: 1px solid var(--burgundy);
  padding-bottom: 0.75rem;
  margin-bottom: 1rem;
}

.menu-section-title {
  font-size: 2rem;
  font-weight: 500;
  margin: 0;
  color: var(--burgundy);
}

.menu-section-count {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.65rem;
}

.product-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background-color: var(--bg-cream);
  border: 1px solid rgba(100, 30, 50, 0.16);
  border-radius: 12px;
  transition: transform 0.25s var(--ease-editorial),
    border-color 0.25s var(--ease-editorial),
    box-shadow 0.25s var(--ease-editorial);
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--burgundy);
  box-shadow: 0 10px 24px rgba(100, 30, 50, 0.09);
}

.product-card-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  background-color: var(--bg-beige);
}

.fav-btn {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  z-index: 2;
  padding: 0.25rem;
  border: none;
  background: transparent;
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, color 0.2s ease;
}

.fav-btn:hover {
  transform: scale(1.12);
}

.fav-btn.is-active {
  color: var(--burgundy);
}

.fav-icon {
  width: 1.4rem;
  height: 1.4rem;
}

.share-btn {
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  z-index: 2;
  padding: 0.25rem;
  border: none;
  background: transparent;
  color: #ffffff;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.45));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, color 0.2s ease;
}

.share-btn:hover {
  transform: scale(1.12);
}

.share-icon {
  width: 1.3rem;
  height: 1.3rem;
}

.product-card {
  cursor: pointer;
}

.product-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(20, 12, 15, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.25rem;
}

.product-modal {
  position: relative;
  width: 100%;
  max-width: 440px;
  background: #ffffff;
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.25);
}

.product-modal-close {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  z-index: 2;
  width: 2rem;
  height: 2rem;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  color: var(--text-dark);
  font-size: 1.35rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.product-modal-media {
  width: 100%;
  max-height: 60vh;
  background: var(--bg-beige);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.product-modal-img {
  width: 100%;
  height: auto;
  max-height: 60vh;
  object-fit: contain;
  display: block;
}

.product-modal-body {
  padding: 1.35rem 1.5rem 1.5rem;
}

.product-modal-cat {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burgundy);
}

.product-modal-title {
  font-size: 1.5rem;
  font-weight: 500;
  margin: 0.25rem 0 0.5rem;
  color: var(--text-dark);
}

.product-modal-desc {
  font-size: 0.95rem;
  line-height: 1.55;
  color: var(--text-muted);
  margin: 0 0 1rem;
}

.product-modal-price {
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--burgundy);
  margin: 0;
}

.product-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-editorial);
}

.product-card-img.is-matcha-zoom-out {
  object-fit: contain;
}

.product-card:hover .product-card-img {
  transform: scale(1.04);
}

.product-card-body {
  flex: 1;
  padding: 0.75rem 0.9rem 0.35rem;
}

.product-card-top {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  flex-wrap: wrap;
}

.product-card-name {
  font-size: 1.125rem;
  font-weight: 500;
  margin: 0;
  color: var(--text-dark);
}

.product-card-tag {
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--burgundy);
  border: 1px solid var(--rose-muted);
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
}

.product-card-desc {
  margin: 0.25rem 0 0;
  font-size: 0.85rem;
  color: var(--text-muted);
}

.product-card-price {
  align-self: flex-start;
  margin: 0.2rem 0.9rem 0.9rem;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
  background-color: var(--bg-beige);
  color: var(--burgundy);
  font-size: 0.75rem;
  font-weight: 600;
}

@media (min-width: 1024px) {
  .menu-hero {
    min-height: 82vh;
    display: flex;
    align-items: center;
    padding: calc(var(--header-height) + 2rem) 0 5rem;
  }

  .menu-hero-grid {
    grid-template-columns: 1fr 1fr;
    gap: 3.5rem;
  }

  .menu-hero-visual {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    width: 56%;
    pointer-events: none;
  }

  .curved-photo-frame {
    width: 100%;
    height: 100%;
    aspect-ratio: auto;
    border: none;
    border-radius: 0;
    box-shadow: none;
    clip-path: polygon(38% 0, 100% 0, 100% 100%, 0% 100%);
  }

  .menu-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
}
</style>
