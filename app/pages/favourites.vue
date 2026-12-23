<script setup lang="ts">
import { ref } from 'vue'
import type { MenuItem } from '~/data/cafe'
import { useFavorites } from '~/composables/useFavorites'
import { useLocale } from '~/composables/useLocale'

const { favoriteItems, isFavorite, toggleFavorite } = useFavorites()
const { t, tCategory, tItemName, tItemDesc } = useLocale()
const selectedItem = ref<MenuItem | null>(null)

const shareOnWhatsApp = (item: { name: string; price: number }) => {
  const url = typeof window !== 'undefined' ? window.location.href : ''
  const text = `Check out ${item.name} (AED ${item.price}) at Teddy’s Crepes! ${url}`
  window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
}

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
  'flat-white':
    'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80',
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
  'iced-spanish-cortado':
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
  'classic-matcha': '/images/matcha/classic matcha.jpeg',
  'strawberry-matcha': '/images/matcha/strawberry matcha.jpeg',
  'mango-matcha': '/images/matcha/mango matcha.jpeg',
  'passion-fruit-matcha':
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80',
  'vanilla-matcha': '/images/matcha/vanilla matcha.jpeg',
  'hot-chocolate': '/images/hot chocolate/hot chocolate.jpeg',
  'lotus-milkshake':
    'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
  'oreo-milkshake':
    'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=500&q=80',
  'vanilla-milkshake':
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80',
  'chocolate-milkshake':
    'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&w=500&q=80',
  'strawberry-milkshake':
    'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=500&q=80',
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
</script>

<template>
  <div class="favourites-page">
    <div class="container">
      <header class="fav-header">
        <h1 class="fav-title font-serif">{{ t('Your Favourites', 'المفضلة') }}</h1>
      </header>

      <div v-if="favoriteItems.length === 0" class="fav-empty">
        <p class="fav-empty-text">{{ t('You haven’t added any favourites yet.', 'لم تقم بإضافة أي منتجات إلى المفضلة بعد.') }}</p>
        <NuxtLink to="/menu" class="btn-primary">
          {{ t('Explore Menu', 'استكشف القائمة') }} <span aria-hidden="true">{{ t('→', '←') }}</span>
        </NuxtLink>
      </div>

      <div v-else class="menu-grid">
        <article
          v-for="item in favoriteItems"
          :key="item.id"
          class="product-card"
          @click="selectedItem = item"
        >
          <div class="product-card-thumb">
            <img
              :src="productImages[item.id] || '/images/menu-drinks.jpg'"
              :alt="item.name"
              class="product-card-img"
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
              class="fav-btn is-active"
              :aria-label="`Remove ${item.name} from favourites`"
              :aria-pressed="isFavorite(item.id)"
              @click.stop="toggleFavorite(item.id)"
            >
              <svg viewBox="0 0 24 24" class="fav-icon" aria-hidden="true">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill="currentColor"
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
            :src="productImages[selectedItem.id] || '/images/menu-drinks.jpg'"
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
.favourites-page {
  padding: 6rem 0 5rem;
  min-height: 70vh;
}

.fav-header {
  margin-bottom: 2.5rem;
}

.fav-title {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 500;
  color: var(--text-dark);
  margin: 0 0 0.5rem;
}

.fav-sub {
  color: var(--text-muted);
  margin: 0;
}

.fav-empty {
  text-align: center;
  padding: 4rem 1.5rem;
  border: 1px dashed var(--border-subtle);
  border-radius: 16px;
  background: var(--bg-beige);
}

.fav-empty-text {
  color: var(--text-muted);
  margin: 0 0 1.25rem;
  font-size: 1.05rem;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 1.5rem;
}

@media (max-width: 640px) {
  .menu-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 0.85rem;
  }

  .product-card-body {
    padding: 0.6rem 0.7rem 0.25rem;
  }

  .product-card-name {
    font-size: 0.95rem;
  }

  .product-card-price {
    padding: 0 0.7rem 0.7rem;
    font-size: 0.85rem;
  }
}

.product-card {
  cursor: pointer;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  border-radius: 14px;
  overflow: hidden;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  border-color: var(--burgundy);
  box-shadow: 0 10px 24px rgba(100, 30, 50, 0.09);
}

.product-card-thumb {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: var(--bg-beige);
}

.product-card-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.fav-btn {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  z-index: 2;
  padding: 0.25rem;
  border: none;
  background: transparent;
  color: var(--burgundy);
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease;
}

.fav-btn:hover {
  transform: scale(1.12);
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
  transition: transform 0.2s ease;
}

.share-btn:hover {
  transform: scale(1.12);
}

.share-icon {
  width: 1.3rem;
  height: 1.3rem;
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
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0.35rem 0 0;
}

.product-card-price {
  padding: 0 0.9rem 0.9rem;
  font-weight: 600;
  color: var(--burgundy);
  font-size: 0.95rem;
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
</style>
