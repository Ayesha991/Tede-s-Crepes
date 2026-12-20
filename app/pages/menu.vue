<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MENU_CATEGORIES, MENU_ITEMS, MILK_OPTIONS, type MenuCategory } from '~/data/cafe'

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
    return MENU_CATEGORIES
  }
  return [activeCategory.value]
})

const productImages: Record<string, string> = {
  espresso:
    'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?auto=format&fit=crop&w=500&q=80',
  americano:
    'https://images.unsplash.com/photo-1551030173-122aabc4489c?auto=format&fit=crop&w=500&q=80',
  cappuccino:
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
  latte:
    'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=500&q=80',
  'spanish-latte':
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80',
  cortado:
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
  'spanish-cortado':
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=500&q=80',
  'flat-white':
    'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=500&q=80',
  macchiato:
    'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&w=500&q=80',
  v60:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80',
  'iced-americano':
    'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=500&q=80',
  'iced-latte':
    'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80',
  'iced-spanish-latte':
    'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=500&q=80',
  'iced-vanilla-latte':
    'https://images.unsplash.com/photo-1592663527359-cf6642f54cff?auto=format&fit=crop&w=500&q=80',
  'iced-caramel-latte':
    'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=500&q=80',
  'iced-spanish-cortado':
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=500&q=80',
  'classic-matcha':
    'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=80',
  'strawberry-matcha':
    'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=500&q=80',
  'mango-matcha':
    'https://images.unsplash.com/photo-1563822249366-3efb23b8e0c9?auto=format&fit=crop&w=500&q=80',
  'passion-fruit-matcha':
    'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=500&q=80',
  'vanilla-matcha':
    'https://images.unsplash.com/photo-1582793988951-9aed5509eb97?auto=format&fit=crop&w=500&q=80',
  'hot-chocolate':
    'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=500&q=80',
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
  'tropical-passion-fizz': '/images/refreshers/tropical passion fizz.jpeg'
}

const itemsByCategory = (cat: MenuCategory) =>
  MENU_ITEMS.filter((item) => item.category === cat)
</script>

<template>
  <div class="menu-page">
    <!-- Editorial Menu Hero -->
    <section class="menu-hero">
      <div class="container menu-hero-grid">
        <div class="menu-hero-copy">
          <h1 class="menu-hero-title font-serif">
            Unwrap<br />
            the <em>Sweetness</em>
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
            Specialty coffee, matcha, and signature shakes crafted to make your day sweeter.
          </p>
          <a href="#menu-catalog" class="btn-primary menu-hero-btn">
            Explore Menu <span aria-hidden="true">→</span>
          </a>
        </div>

        <div class="menu-hero-visual">
          <div class="curved-photo-frame">
            <img
              src="/images/menu-drinks.jpg"
              alt="Signature iced strawberry matcha and iced Spanish latte at Teddy’s Crepes"
              class="curved-photo"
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
          All
        </button>
        <button
          v-for="cat in MENU_CATEGORIES"
          :key="cat"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat"
          class="cat-tab"
          :class="{ 'is-active': activeCategory === cat }"
          @click="selectCategory(cat)"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Menu Catalog -->
    <div class="container menu-sections">
      <p class="milk-options-note">{{ MILK_OPTIONS }}</p>

      <section
        v-for="cat in visibleCategories"
        :key="cat"
        class="menu-section"
      >
        <div class="menu-section-head">
          <h2 class="menu-section-title font-serif">{{ cat }}</h2>
          <span class="menu-section-count tabular-nums">
            {{ itemsByCategory(cat).length }} items
          </span>
        </div>

        <div class="menu-grid">
          <article
            v-for="item in itemsByCategory(cat)"
            :key="item.id"
            class="product-card"
          >
            <div class="product-card-thumb">
              <img
                :src="productImages[item.id] || '/images/menu-drinks.jpg'"
                :alt="item.name"
                class="product-card-img"
              />
            </div>
            <div class="product-card-body">
              <div class="product-card-top">
                <h3 class="product-card-name font-serif">{{ item.name }}</h3>
                <span v-if="item.tag" class="product-card-tag">{{ item.tag }}</span>
              </div>
              <p v-if="item.description" class="product-card-desc">
                {{ item.description }}
              </p>
            </div>
            <span class="product-card-price tabular-nums">
              AED {{ item.price }}
            </span>
          </article>
        </div>
      </section>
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
  padding: 2.5rem 0 3.5rem;
}

.menu-hero-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  align-items: center;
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
  gap: 0.5rem;
  overflow-x: auto;
  padding-top: 0.85rem;
  padding-bottom: 0.85rem;
  scrollbar-width: none;
}

.category-scroll::-webkit-scrollbar {
  display: none;
}

.cat-tab {
  flex-shrink: 0;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-muted);
  transition: all 0.2s var(--ease-editorial);
}

.cat-tab:hover {
  color: var(--burgundy);
  border-color: var(--border-subtle);
}

.cat-tab.is-active {
  background-color: var(--burgundy);
  color: var(--bg-cream);
  border-color: var(--burgundy);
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
  gap: 0.9rem;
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
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: var(--bg-beige);
}

.product-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-editorial);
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
    grid-template-columns: repeat(4, 1fr);
    gap: 1.1rem;
  }
}
</style>
