<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { CAFE_INFO, MENU_CATEGORIES, MENU_ITEMS, MILK_OPTIONS } from '~/data/cafe'

const categoryVisuals: Record<string, { image: string; subtitle: string }> = {
  'Hot Coffee': {
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80',
    subtitle: 'Espresso & Hand-Pours'
  },
  'Iced Coffee': {
    image:
      'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=500&q=80',
    subtitle: 'Cold Brew & Shaken'
  },
  Matcha: {
    image:
      'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=500&q=80',
    subtitle: 'Ceremonial Uji Grade'
  },
  'Chocolate & Shakes': {
    image:
      'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=500&q=80',
    subtitle: 'Artisan Cocoa & House Shakes'
  }
}

const countByCategory = (cat: string) =>
  MENU_ITEMS.filter((item) => item.category === cat).length

const featuredProductImages: Record<string, string> = {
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
    'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=500&q=80'
}

const itemsByCategory = (cat: string) =>
  MENU_ITEMS.filter((item) => item.category === cat && !item.featured)

const carouselRefs = ref<Record<string, HTMLElement | null>>({})

const setCarouselRef = (cat: string, el: unknown) => {
  carouselRefs.value[cat] = el instanceof HTMLElement ? el : null
}

const scrollCarousel = (cat: string, direction: -1 | 1) => {
  const el = carouselRefs.value[cat]
  if (!el) return
  el.scrollTo({
    left: el.scrollLeft + direction * 320,
    behavior: 'smooth'
  })
}

const featuredProducts = computed(() =>
  MENU_ITEMS.filter((item) => item.featured).slice(0, 4)
)

onMounted(() => {
  const els = document.querySelectorAll('.reveal')
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'))
    return
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.1 }
  )

  els.forEach((el) => observer.observe(el))
})
</script>

<template>
  <div class="home-page">
    <!-- SECTION 1 — FULL-BLEED ATMOSPHERIC HERO -->
    <section class="hero">
      <div class="hero-bg">
        <img
          src="/images/hero-latte.jpg"
          alt="Latte art in a warm ceramic cup at Tede's Crepes"
          class="hero-bg-img"
        />
        <div class="hero-scrim" aria-hidden="true" />
      </div>

      <div class="container hero-content">
        <p class="hero-eyebrow">{{ CAFE_INFO.name }}</p>
        <h1 class="hero-title font-serif">
          A cozy <em>escape</em><br />
          in every bite.
        </h1>
        <p class="hero-subtitle">Crepes. Coffee. Calm.</p>
        <div class="hero-actions">
          <NuxtLink to="/menu" class="btn-primary hero-pill-btn">
            Explore Menu <span aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </div>

      <a href="#categories" class="scroll-indicator" aria-label="Scroll down">
        <span class="scroll-circle" aria-hidden="true">↓</span>
        <span class="scroll-text">Scroll Down</span>
      </a>

      <div class="hero-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 90" preserveAspectRatio="none">
          <path
            d="M0,45 C240,90 480,0 720,45 C960,90 1200,10 1440,48 L1440,90 L0,90 Z"
            fill="var(--bg-cream)"
          />
        </svg>
      </div>
    </section>

    <!-- SECTION 2 — CIRCULAR MEDALLION CATEGORY STRIP -->
    <section id="categories" class="category-ribbon reveal">
      <div class="container medallion-viewport">
        <div class="medallion-strip">
          <template v-for="(cat, idx) in MENU_CATEGORIES" :key="cat">
            <NuxtLink
              :to="`/menu?category=${encodeURIComponent(cat)}`"
              class="medallion"
            >
              <div class="medallion-frame">
                <svg
                  viewBox="0 0 180 180"
                  class="medallion-svg"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      :id="`arc-${idx}`"
                      d="M 24,92 A 66,66 0 0,1 156,92"
                    />
                  </defs>
                  <text class="medallion-arc-text">
                    <textPath
                      :href="`#arc-${idx}`"
                      startOffset="50%"
                      text-anchor="middle"
                    >
                      {{ cat.toUpperCase() }}
                    </textPath>
                  </text>
                  <path
                    d="M 28,118 A 66,66 0 0,1 28,62"
                    class="medallion-ring"
                  />
                  <path
                    d="M 152,62 A 66,66 0 0,1 152,118"
                    class="medallion-ring"
                  />
                </svg>

                <div class="medallion-photo-wrap">
                  <img
                    :src="categoryVisuals[cat]?.image"
                    :alt="cat"
                    class="medallion-photo"
                  />
                </div>
              </div>

              <span class="medallion-count tabular-nums">
                {{ countByCategory(cat) }} Drinks
              </span>
            </NuxtLink>

            <div
              v-if="idx < MENU_CATEGORIES.length - 1"
              class="medallion-ornament"
              aria-hidden="true"
            >
              <svg viewBox="0 0 48 48" class="ornament-svg">
                <g
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.15"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M24 4 C26.5 11 26.5 15 24 20 C21.5 15 21.5 11 24 4 Z" />
                  <path d="M24 44 C26.5 37 26.5 33 24 28 C21.5 33 21.5 37 24 44 Z" />
                  <path d="M4 24 C11 21.5 15 21.5 20 24 C15 26.5 11 26.5 4 24 Z" />
                  <path d="M44 24 C37 21.5 33 21.5 28 24 C33 26.5 37 26.5 44 24 Z" />
                  <path d="M10 10 C15 13 18 16 20 20 C16 18 13 15 10 10 Z" />
                  <path d="M38 10 C35 15 32 18 28 20 C30 16 33 13 38 10 Z" />
                  <path d="M10 38 C13 33 16 30 20 28 C18 32 15 35 10 38 Z" />
                  <path d="M38 38 C33 35 30 32 28 28 C32 30 35 33 38 38 Z" />
                  <circle cx="24" cy="24" r="2.2" />
                </g>
              </svg>
            </div>
          <!-- Duplicate set for seamless mobile-only marquee (< 768px) -->
          <NuxtLink
            v-for="(cat, idx) in MENU_CATEGORIES"
            :key="`dup-${cat}`"
            :to="`/menu?category=${encodeURIComponent(cat)}`"
            class="medallion medallion-duplicate"
            aria-hidden="true"
            tabindex="-1"
          >
            <div class="medallion-frame">
              <svg
                viewBox="0 0 180 180"
                class="medallion-svg"
                aria-hidden="true"
              >
                <defs>
                  <path
                    :id="`arc-dup-${idx}`"
                    d="M 24,92 A 66,66 0 0,1 156,92"
                  />
                </defs>
                <text class="medallion-arc-text">
                  <textPath
                    :href="`#arc-dup-${idx}`"
                    startOffset="50%"
                    text-anchor="middle"
                  >
                    {{ cat.toUpperCase() }}
                  </textPath>
                </text>
                <path
                  d="M 28,118 A 66,66 0 0,1 28,62"
                  class="medallion-ring"
                />
                <path
                  d="M 152,62 A 66,66 0 0,1 152,118"
                  class="medallion-ring"
                />
              </svg>

              <div class="medallion-photo-wrap">
                <img
                  :src="categoryVisuals[cat]?.image"
                  :alt="cat"
                  class="medallion-photo"
                />
              </div>
            </div>

            <span class="medallion-count tabular-nums">
              {{ countByCategory(cat) }} Drinks
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- SECTION 3 — FEATURED MENU -->
    <section class="featured-menu reveal">
      <div class="container">
        <div class="featured-header">
          <div>
            <p class="eyebrow">From The Bar</p>
            <h2 class="section-title font-serif">Featured Menu</h2>
          </div>
          <NuxtLink to="/menu" class="btn-outline">Explore Full Menu</NuxtLink>
        </div>

        <div class="featured-cards-row">
          <template v-for="(item, idx) in featuredProducts" :key="item.id">
            <NuxtLink
              :to="`/menu?category=${encodeURIComponent(item.category)}`"
              class="featured-cat-card"
            >
              <div class="featured-cat-avatar">
                <img
                  :src="featuredProductImages[item.id] || categoryVisuals[item.category]?.image"
                  :alt="item.name"
                  class="featured-cat-img"
                />
              </div>
              <h3 class="featured-cat-title font-serif">{{ item.name }}</h3>
              <p class="featured-cat-sub">{{ item.category }}</p>
              <span class="featured-cat-pill tabular-nums">
                AED {{ item.price }}
              </span>
            </NuxtLink>

            <div
              v-if="idx < featuredProducts.length - 1"
              class="featured-leaf-divider"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 44" class="leaf-svg">
                <path
                  d="M12 40 C12 28 12 16 12 4 M12 28 C6 25 4 20 6 16 C10 18 12 23 12 28 M12 20 C18 17 20 12 18 8 C14 10 12 15 12 20"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </div>
          <!-- Duplicate set for seamless mobile-only marquee (< 768px) -->
          <NuxtLink
            v-for="(cat, idx) in MENU_CATEGORIES"
            :key="`dup-${cat}`"
            :to="`/menu?category=${encodeURIComponent(cat)}`"
            class="medallion medallion-duplicate"
            aria-hidden="true"
            tabindex="-1"
          >
            <div class="medallion-frame">
              <svg
                viewBox="0 0 180 180"
                class="medallion-svg"
                aria-hidden="true"
              >
                <defs>
                  <path
                    :id="`arc-dup-${idx}`"
                    d="M 24,92 A 66,66 0 0,1 156,92"
                  />
                </defs>
                <text class="medallion-arc-text">
                  <textPath
                    :href="`#arc-dup-${idx}`"
                    startOffset="50%"
                    text-anchor="middle"
                  >
                    {{ cat.toUpperCase() }}
                  </textPath>
                </text>
                <path
                  d="M 28,118 A 66,66 0 0,1 28,62"
                  class="medallion-ring"
                />
                <path
                  d="M 152,62 A 66,66 0 0,1 152,118"
                  class="medallion-ring"
                />
              </svg>

              <div class="medallion-photo-wrap">
                <img
                  :src="categoryVisuals[cat]?.image"
                  :alt="cat"
                  class="medallion-photo"
                />
              </div>
            </div>

            <span class="medallion-count tabular-nums">
              {{ countByCategory(cat) }} Drinks
            </span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- SECTION 3B — FULL MENU BY CATEGORY -->
    <section class="home-menu-catalog container reveal">
      <div
        v-for="cat in MENU_CATEGORIES"
        :key="cat"
        class="catalog-group"
      >
        <div class="catalog-head">
          <div class="catalog-head-left">
            <h2 class="catalog-title font-serif">{{ cat }}</h2>
            <span class="catalog-count tabular-nums">
              {{ itemsByCategory(cat).length }} items
            </span>
          </div>

          <div class="catalog-nav">
            <button
              type="button"
              class="carousel-btn"
              :aria-label="`Previous ${cat}`"
              @click="scrollCarousel(cat, -1)"
            >
              ←
            </button>
            <button
              type="button"
              class="carousel-btn"
              :aria-label="`Next ${cat}`"
              @click="scrollCarousel(cat, 1)"
            >
              →
            </button>
          </div>
        </div>

        <div
          :ref="(el) => setCarouselRef(cat, el)"
          class="catalog-grid"
        >
          <article
            v-for="item in itemsByCategory(cat)"
            :key="item.id"
            class="product-card"
          >
            <div class="product-card-thumb">
              <img
                :src="featuredProductImages[item.id] || categoryVisuals[cat]?.image"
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
      </div>
    </section>

    <!-- SECTION 6 — LOCATION (FIND US) -->
    <section id="find-us" class="location-section container reveal">
      <div class="location-card">
        <div class="location-copy">
          <p class="eyebrow">Find Us</p>
          <h2 class="section-title font-serif">Visit {{ CAFE_INFO.name }}</h2>
          <p class="location-address">
            {{ CAFE_INFO.address }}<br />
            {{ CAFE_INFO.city }}
          </p>

          <div class="location-hours">
            <div v-for="h in CAFE_INFO.hours" :key="h.days" class="hour-row">
              <span>{{ h.days }}</span>
              <span class="tabular-nums">{{ h.time }}</span>
            </div>
          </div>

          <div class="location-actions">
            <a
              :href="CAFE_INFO.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary"
            >
              Open in Google Maps
            </a>
            <a
              :href="CAFE_INFO.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-outline"
            >
              Message on WhatsApp
            </a>
          </div>
        </div>

        <div class="location-media">
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=85"
            alt="Café storefront placeholder"
            class="location-img"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.home-page {
  display: flex;
  flex-direction: column;
  gap: 5.5rem;
}

/* Scroll Reveal */
.reveal {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.75s var(--ease-editorial),
    transform 0.75s var(--ease-editorial);
}

.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Full-Bleed Hero */
.hero {
  position: relative;
  min-height: 76vh;
  margin-top: calc(-1 * var(--header-height));
  display: flex;
  align-items: center;
  padding-top: var(--header-height);
  padding-bottom: 4.5rem;
  overflow: hidden;
  color: var(--bg-cream);
}

.hero-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 65% center;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
      180deg,
      rgba(28, 14, 18, 0.48) 0%,
      rgba(28, 14, 18, 0) 24%
    ),
    linear-gradient(
      90deg,
      rgba(28, 14, 18, 0.86) 0%,
      rgba(28, 14, 18, 0.55) 45%,
      rgba(28, 14, 18, 0.12) 100%
    );
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: var(--container-max);
}

.hero-eyebrow {
  margin: 0 0 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: rgba(248, 241, 231, 0.85);
}

.hero-title {
  font-size: clamp(3rem, 6vw, 5.15rem);
  font-weight: 500;
  line-height: 1.04;
  letter-spacing: -0.025em;
  margin: 0 0 1.25rem;
  color: var(--bg-cream);
}

.hero-title em {
  font-style: italic;
  color: #e9ddce;
}

.hero-subtitle {
  font-size: 1.0625rem;
  color: rgba(248, 241, 231, 0.88);
  margin: 0 0 2rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.hero-pill-btn {
  border-radius: 999px;
  padding: 0.85rem 1.85rem;
}

.scroll-indicator {
  position: absolute;
  left: 50%;
  bottom: 4.5rem;
  transform: translateX(-50%);
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  color: rgba(248, 241, 231, 0.85);
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.hero-wave {
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  z-index: 1;
  line-height: 0;
  pointer-events: none;
}

.hero-wave svg {
  width: 100%;
  height: 56px;
  display: block;
}

@media (min-width: 768px) {
  .medallion-viewport {
    overflow: visible;
    padding-inline: 32px;
  }

  .medallion-strip {
    width: 100%;
    justify-content: space-between;
    animation: none;
  }

  .medallion-duplicate {
    display: none;
  }

  .hero {
    min-height: 100vh;
  }

  .hero-wave svg {
    height: 76px;
  }
}

.scroll-indicator:hover {
  opacity: 1;
  transform: translateX(-50%) translateY(2px);
}

.scroll-circle {
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(248, 241, 231, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
}

/* Circular Medallion Category Strip */
.category-ribbon {
  background-color: var(--bg-cream);
  padding: 1rem 0 2.75rem;
  margin-top: -5.5rem;
  border-bottom: 1px solid var(--border-subtle);
}

.medallion-viewport {
  overflow: hidden;
  padding-inline: 0;
}

.medallion-strip {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 1.5rem;
  width: max-content;
  animation: medallion-marquee 18s linear infinite;
}

.medallion-viewport:hover .medallion-strip,
.medallion-viewport:active .medallion-strip {
  animation-play-state: paused;
}

.medallion {
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  transition: transform 0.35s var(--ease-editorial);
}

@keyframes medallion-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

@keyframes medallion-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}

.medallion:hover {
  transform: translateY(-4px);
}

.medallion-frame {
  position: relative;
  width: 168px;
  height: 168px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.medallion-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}

.medallion-arc-text {
  font-family: var(--font-sans);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.14em;
  fill: var(--text-dark);
}

.medallion-ring {
  fill: none;
  stroke: #b59b7c;
  stroke-width: 1.25;
}

.medallion-photo-wrap {
  width: 112px;
  height: 112px;
  border-radius: 999px;
  overflow: hidden;
  border: 2px solid var(--bg-cream);
  box-shadow: 0 6px 18px rgba(48, 37, 42, 0.12);
}

.medallion-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s var(--ease-editorial);
}

.medallion:hover .medallion-photo {
  transform: scale(1.06);
}

.medallion-count {
  margin-top: -1rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-dark);
}

.medallion-ornament {
  display: none;
  color: #b59b7c;
}

.ornament-svg {
  width: 44px;
  height: 44px;
}

@media (min-width: 1024px) {
  .medallion-viewport {
    overflow: visible;
    padding-inline: 56px;
  }

  .medallion-strip {
    width: 100%;
    display: flex;
    justify-content: space-between;
    flex-wrap: nowrap;
    animation: none;
  }

  .medallion {
    animation: none;
  }

  .medallion-duplicate {
    display: none;
  }

  .medallion-ornament {
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

/* Section Titles */
.section-title {
  font-size: clamp(2rem, 3.5vw, 2.85rem);
  font-weight: 500;
  line-height: 1.12;
  letter-spacing: -0.02em;
  margin: 0.5rem 0 0;
}

/* Featured Menu */
.featured-menu {
  margin-top: -5.5rem;
  padding: 2.5rem 0 4.5rem;
  background: linear-gradient(
    180deg,
    var(--bg-cream) 0%,
    rgba(100, 30, 50, 0.14) 50%,
    var(--bg-cream) 100%
  );
}

.featured-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.featured-intro {
  margin: 0.75rem 0 0;
  color: var(--text-muted);
  max-width: 52ch;
}

.featured-cards-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
  align-items: stretch;
}

.featured-cat-card {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 1.35rem 0.85rem;
  background-color: var(--bg-cream);
  border: 1px solid rgba(100, 30, 50, 0.24);
  border-radius: 14px;
  transition: transform 0.3s var(--ease-editorial),
    border-color 0.3s var(--ease-editorial),
    box-shadow 0.3s var(--ease-editorial);
}

.featured-cat-card:hover {
  transform: translateY(-4px);
  border-color: var(--burgundy);
  box-shadow: 0 12px 28px rgba(100, 30, 50, 0.1);
}

.featured-cat-avatar {
  width: 60px;
  height: 60px;
  border-radius: 999px;
  overflow: hidden;
  border: 2px solid var(--bg-beige);
  margin-bottom: 0.75rem;
}

.featured-cat-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.featured-cat-title {
  font-size: 1.2rem;
  font-weight: 500;
  margin: 0 0 0.2rem;
  color: var(--text-dark);
}

.featured-cat-sub {
  margin: 0 0 1rem;
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.featured-cat-pill {
  margin-top: auto;
  display: inline-block;
  padding: 0.3rem 0.9rem;
  border-radius: 999px;
  background-color: var(--bg-beige);
  color: var(--burgundy);
  font-size: 0.75rem;
  font-weight: 500;
}

.featured-leaf-divider {
  display: none;
  color: #b59b7c;
  justify-content: center;
  align-items: center;
}

.leaf-svg {
  width: 22px;
  height: 40px;
}

@media (min-width: 768px) {
  .featured-cards-row {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.25rem;
  }

  .featured-cat-card {
    padding: 2rem 1.25rem;
  }

  .featured-cat-avatar {
    width: 72px;
    height: 72px;
    margin-bottom: 1rem;
  }

  .featured-cat-title {
    font-size: 1.45rem;
  }
}

@media (min-width: 1024px) {
  .featured-cards-row {
    grid-template-columns: 1fr auto 1fr auto 1fr auto 1fr;
    gap: 0.75rem;
  }

  .featured-leaf-divider {
    display: flex;
  }
}

/* Full Menu Catalog on Homepage */
.home-menu-catalog {
  display: flex;
  flex-direction: column;
  gap: 3.5rem;
}

.catalog-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  border-bottom: 1px solid var(--burgundy);
  padding-bottom: 0.65rem;
  margin-bottom: 1.5rem;
}

.catalog-head-left {
  display: flex;
  align-items: baseline;
  gap: 0.85rem;
}

.catalog-nav {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.carousel-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid rgba(100, 30, 50, 0.28);
  background-color: var(--bg-cream);
  color: var(--burgundy);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.carousel-btn:hover {
  background-color: var(--burgundy);
  color: var(--bg-cream);
  border-color: var(--burgundy);
}

.catalog-title {
  font-size: clamp(1.75rem, 3vw, 2.35rem);
  font-weight: 500;
  margin: 0;
  color: var(--burgundy);
}

.catalog-count {
  font-size: 0.8125rem;
  color: var(--text-muted);
}

.catalog-grid {
  display: flex;
  gap: 1.15rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  padding-bottom: 0.5rem;
}

.catalog-grid::-webkit-scrollbar {
  display: none;
}

.product-card {
  flex: 0 0 215px;
  scroll-snap-align: start;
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
  aspect-ratio: 16 / 11;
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
  padding: 1.15rem 1.25rem 0.5rem;
}

.product-card-top {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  flex-wrap: wrap;
}

.product-card-name {
  font-size: 1.3rem;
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
  margin: 0.25rem 1.25rem 1.25rem;
  padding: 0.3rem 0.85rem;
  border-radius: 999px;
  background-color: var(--bg-beige);
  color: var(--burgundy);
  font-size: 0.8125rem;
  font-weight: 600;
}

@media (min-width: 768px) {
  .product-card {
    flex: 0 0 280px;
  }

  .product-card-thumb {
    aspect-ratio: 4 / 3;
  }
}

/* Dark Burgundy Brand Experience */
.experience-section {
  background-color: var(--burgundy-dark);
  color: var(--bg-cream);
  padding: 5.5rem 0;
}

.experience-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
  align-items: center;
}

.experience-eyebrow {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rose-muted);
  margin: 0;
}

.experience-title {
  font-size: clamp(2.1rem, 3.8vw, 3.1rem);
  font-weight: 500;
  line-height: 1.1;
  margin: 0.65rem 0 0;
}

.experience-text {
  margin: 1.25rem 0 0;
  font-size: 1.0625rem;
  color: rgba(248, 241, 231, 0.78);
  max-width: 44ch;
}

.experience-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2rem;
  font-size: 0.9375rem;
  font-weight: 500;
  color: var(--bg-cream);
  border-bottom: 1px solid var(--rose-muted);
  padding-bottom: 0.25rem;
  transition: gap 0.2s ease;
}

.experience-link:hover {
  gap: 0.85rem;
}

.experience-media {
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 3px;
  border: 1px solid rgba(248, 241, 231, 0.16);
}

.experience-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Gallery Triptych */
.gallery-header {
  margin-bottom: 2rem;
}

.gallery-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.25rem;
}

.gallery-card {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: 3px;
  border: 1px solid var(--border-subtle);
}

.gallery-card-wide {
  aspect-ratio: 4 / 3;
}

.gallery-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s var(--ease-editorial);
}

.gallery-card:hover .gallery-img {
  transform: scale(1.03);
}

/* Location */
.location-section {
  margin-top: -2.5rem;
}

.location-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.75rem;
  align-items: center;
  padding: 1.35rem;
  background-color: var(--bg-beige);
  border: 1px solid rgba(100, 30, 50, 0.16);
  border-radius: 14px;
}

.location-media {
  order: -1;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
}

.location-address {
  margin: 1rem 0 1.75rem;
  color: var(--text-muted);
  font-size: 1rem;
}

.location-hours {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  max-width: 24rem;
  margin-bottom: 2rem;
}

.hour-row {
  display: flex;
  justify-content: space-between;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9375rem;
}

.location-actions {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.location-actions .btn-primary,
.location-actions .btn-outline {
  width: 100%;
  border-radius: 999px;
}

.location-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (min-width: 768px) {
  .hero-secondary-frame {
    display: block;
    position: absolute;
    bottom: -1.75rem;
    left: -1.75rem;
    width: 40%;
    aspect-ratio: 3 / 4;
    overflow: hidden;
    border-radius: 3px;
    border: 5px solid var(--bg-cream);
    box-shadow: 0 16px 36px rgba(48, 37, 42, 0.14);
  }

  .hero-callout {
    display: block;
    position: absolute;
    top: 1.5rem;
    right: -1rem;
    background-color: var(--burgundy);
    color: var(--bg-cream);
    padding: 1rem 1.25rem;
    border-radius: 3px;
    max-width: 14rem;
    box-shadow: 0 12px 28px rgba(70, 21, 34, 0.22);
  }

  .callout-eyebrow {
    margin: 0 0 0.25rem;
    font-size: 0.65rem;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--rose-muted);
  }

  .callout-title {
    margin: 0;
    font-size: 1.1rem;
    line-height: 1.25;
  }

  .ribbon-inner {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.25rem;
  }

  .gallery-grid {
    grid-template-columns: 1fr 1.45fr 1fr;
    align-items: stretch;
  }

  .gallery-card,
  .gallery-card-wide {
    aspect-ratio: 4 / 5;
  }

  .location-card {
    padding: 3rem;
  }

  .location-actions {
    flex-direction: row;
  }

  .location-actions .btn-primary,
  .location-actions .btn-outline {
    width: auto;
  }
}

@media (min-width: 1024px) {
  .home-page {
    gap: 7rem;
    padding-top: 3rem;
  }

  .hero {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 4.5rem;
  }

  .featured-layout {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 4rem;
  }

  .experience-grid {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 4.5rem;
  }

  .location-card {
    grid-template-columns: 0.95fr 1.05fr;
    gap: 4rem;
    padding: 3.5rem;
  }

  .location-media {
    order: 0;
    aspect-ratio: 4 / 3;
  }
}
</style>
