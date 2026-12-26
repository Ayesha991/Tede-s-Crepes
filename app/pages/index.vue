<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { CAFE_INFO, MENU_CATEGORIES, MENU_ITEMS, MILK_OPTIONS } from '~/data/cafe'
import { useLocale } from '~/composables/useLocale'
import { usePageSeo } from '~/composables/usePageSeo'
import { useMenuData } from '~/composables/useMenuData'

const { isAr, t, tCategory, tItemName } = useLocale()
const { categories: sanityCategories, products: sanityProducts, categoryImages: sanityCategoryImages } = useMenuData()

usePageSeo({
  title: 'Teddy’s Crepes — Specialty Coffee, Matcha & Crepes in Dubai',
  description:
    'Visit Teddy’s Crepes in Nad al Sheba 1, Dubai for specialty coffee, ceremonial Uji matcha, signature crepes, cookies, and refreshing fizzes.',
  path: '/',
  image: '/images/home-hero.jpeg',
  keywords: [
    'Teddy’s Crepes',
    'Nad al Sheba 1 cafe',
    'Dubai specialty coffee',
    'matcha Dubai',
    'crepes Dubai'
  ],
  extraJsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CafeOrCoffeeShop',
        name: CAFE_INFO.name,
        url: 'https://www.teddyscrepes.ae',
        telephone: CAFE_INFO.phone,
        priceRange: 'AED 13 - AED 30',
        servesCuisine: ['Coffee', 'Matcha', 'Crepes', 'Desserts'],
        address: {
          '@type': 'PostalAddress',
          streetAddress: CAFE_INFO.address,
          addressLocality: 'Dubai',
          addressCountry: 'AE'
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday'
            ],
            opens: '12:00',
            closes: '23:00'
          }
        ],
        sameAs: [CAFE_INFO.instagramUrl]
      },
      {
        '@type': 'WebSite',
        name: CAFE_INFO.name,
        url: 'https://www.teddyscrepes.ae'
      }
    ]
  }
})

const categoryVisuals: Record<string, { image: string; subtitle: string }> = {
  'Hot Coffee': {
    image: '/images/coffees/Cappuccino.jpeg',
    subtitle: 'Espresso & Hand-Pours'
  },
  'Iced Coffee': {
    image: '/images/iced latte/iced latte.jpeg',
    subtitle: 'Cold Brew & Shaken'
  },
  Matcha: {
    image: '/images/matcha/classic matcha.jpeg',
    subtitle: 'Ceremonial Uji Grade'
  },
  'Chocolate & Shakes': {
    image: '/images/hot chocolate/hot chocolate.jpeg',
    subtitle: 'Artisan Cocoa & House Shakes'
  },
  Refreshers: {
    image: '/images/refreshers/fresh fusion.jpeg',
    subtitle: 'Sparkling & Fruity'
  },
  Sweets: {
    image: '/images/delicacies/Crepes.jpeg',
    subtitle: 'Cookies, Crepes & Sweets'
  }
}

const countByCategory = (cat: string) =>
  sanityProducts.value.filter((item) => item.category === cat).length

const featuredProductImages: Record<string, string> = {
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
  'lotus-milkshake': '/images/milkshakes/lotus milkshake.jpeg',
  'oreo-milkshake': '/images/milkshakes/oreo milkshake.jpeg',
  'vanilla-milkshake': '/images/milkshakes/vanilla milkshake.jpeg',
  'chocolate-milkshake':
    'https://images.unsplash.com/photo-1577805947697-89e18249d767?auto=format&fit=crop&w=500&q=80',
  'strawberry-milkshake': '/images/milkshakes/strawberry milkshake.jpeg'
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
  sanityProducts.value.filter((item) => item.featured).slice(0, 4)
)

const favouriteIds = [
  'strawberry-matcha',
  'chocolate-milkshake',
  'classic-matcha',
  'oreo-milkshake'
]

const favouriteProducts = computed(() =>
  sanityProducts.value.filter((item) => favouriteIds.includes(item.id))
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
          src="/images/home-hero.jpeg"
          alt="Teddy’s Crepes hero"
          class="hero-bg-img"
          :class="{ 'is-rtl': isAr }"
          fetchpriority="high"
        />
        <div class="hero-scrim" aria-hidden="true" />
      </div>

      <div class="container hero-content">
        <p class="hero-eyebrow">{{ CAFE_INFO.name }}</p>
        <h1 class="hero-title font-serif">
          <template v-if="t('en', 'ar') === 'ar'">
            ملاذ <em>دافئ</em><br />
            في كل لقمة.
          </template>
          <template v-else>
            A cozy <em>escape</em><br />
            in every bite.
          </template>
        </h1>
        <p class="hero-subtitle">{{ t('Crepes. Coffee. Calm.', 'كريب. قهوة. هدوء.') }}</p>
        <div class="hero-actions">
          <NuxtLink to="/menu" class="btn-primary hero-pill-btn">
            {{ t('Explore Menu', 'استكشف القائمة') }} <span aria-hidden="true">{{ t('→', '←') }}</span>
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
          <template v-for="(cat, idx) in [...sanityCategories, ...sanityCategories]" :key="`${cat}-${idx}`">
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
                      {{ tCategory(cat).toUpperCase() }}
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
                    :src="sanityCategoryImages[cat] || categoryVisuals[cat]?.image"
                    :alt="cat"
                    class="medallion-photo"
                  />
                </div>
              </div>

              <span class="medallion-count tabular-nums">
                {{ countByCategory(cat) }} {{ cat === 'Sweets' ? t('Items', 'أصناف') : t('Drinks', 'مشروبات') }}
              </span>
            </NuxtLink>

            <div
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
          </template>
        </div>
      </div>
    </section>

    <!-- SECTION 3 — FEATURED MENU -->
    <section class="featured-menu reveal">
      <div class="container">
        <div class="featured-header">
          <div>
            <p class="eyebrow">{{ t('From The Bar', 'من البار') }}</p>
            <h2 class="section-title font-serif">{{ t('Featured Menu', 'القائمة المميزة') }}</h2>
          </div>
          <NuxtLink to="/menu" class="btn-outline featured-explore-btn">{{ t('Explore Menu', 'استكشف القائمة') }}</NuxtLink>
        </div>

        <div class="featured-cards-row">
          <template v-for="(item, idx) in featuredProducts" :key="item.id">
            <NuxtLink
              :to="`/menu?category=${encodeURIComponent(item.category)}`"
              class="featured-cat-card"
            >
              <div class="featured-cat-avatar">
                <img
                  :src="item.imageUrl || featuredProductImages[item.id] || categoryVisuals[item.category]?.image"
                  :alt="item.name"
                  class="featured-cat-img"
                />
              </div>
              <h3 class="featured-cat-title font-serif">{{ tItemName(item.id, item.name) }}</h3>
              <p class="featured-cat-sub">{{ tCategory(item.category) }}</p>
              <span class="featured-cat-pill tabular-nums">
                {{ t('AED', 'د.إ') }} {{ item.price }}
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
          </template>
        </div>
      </div>
    </section>

    <!-- SECTION 3B — HOUSE FAVOURITES -->
    <section class="favourites-section container reveal">
      <div class="featured-header">
        <div>
          <p class="eyebrow">{{ t('Curated', 'مختاراتنا') }}</p>
          <h2 class="section-title font-serif">{{ t('Favourites', 'المفضلة') }}</h2>
        </div>
        <NuxtLink to="/menu" class="btn-outline featured-explore-btn">{{ t('Explore Menu', 'استكشف القائمة') }} {{ t('→', '←') }}</NuxtLink>
      </div>

      <div class="favourites-grid">
        <article
          v-for="item in favouriteProducts"
          :key="item.id"
          class="fav-card"
        >
          <div class="fav-thumb">
            <img
              :src="item.imageUrl || featuredProductImages[item.id] || categoryVisuals[item.category]?.image"
              :alt="item.name"
              class="fav-img"
            />
          </div>
          <div class="fav-body">
            <h3 class="fav-name font-serif">{{ tItemName(item.id, item.name) }}</h3>
            <p class="fav-cat">{{ tCategory(item.category) }}</p>
          </div>
          <span class="fav-price tabular-nums">{{ t('AED', 'د.إ') }} {{ item.price }}</span>
        </article>
      </div>
    </section>

    <!-- SECTION 6 — LOCATION (FIND US) -->
    <section id="find-us" class="location-section container reveal">
      <div class="location-card">
        <div class="location-copy">
          <p class="eyebrow">{{ t('Find Us', 'موقعنا') }}</p>
          <h2 class="section-title font-serif">{{ t(`Visit ${CAFE_INFO.name}`, `زوروا ${CAFE_INFO.name}`) }}</h2>
          <p class="location-address">
            {{ t(CAFE_INFO.address, 'ند الشبا 1') }}<br />
            {{ t(CAFE_INFO.city, 'دبي، الإمارات العربية المتحدة') }}
          </p>

          <div class="location-hours">
            <div v-for="h in CAFE_INFO.hours" :key="h.days" class="hour-row">
              <span>{{ t(h.days, h.days === 'Monday – Friday' ? 'الإثنين – الجمعة' : 'السبت – الأحد') }}</span>
              <span class="tabular-nums" dir="ltr">{{ h.time }}</span>
            </div>
          </div>

          <div class="location-actions">
            <a
              :href="CAFE_INFO.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="icon-action-btn icon-action-primary"
              aria-label="Open in Google Maps"
              title="Open in Google Maps"
            >
              <svg viewBox="0 0 24 24" class="action-svg" aria-hidden="true">
                <path
                  d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linejoin="round"
                />
                <circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.8" />
              </svg>
            </a>
            <a
              :href="CAFE_INFO.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="icon-action-btn icon-action-outline"
              aria-label="Message on WhatsApp"
              title="Message on WhatsApp"
            >
              <svg viewBox="0 0 24 24" class="action-svg" aria-hidden="true">
                <path
                  d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.85 11.85 0 0 0 5.76 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.91-9.89 9.91zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
                  fill="currentColor"
                />
              </svg>
            </a>
          </div>
        </div>

        <div class="location-media">
          <img
            src="/images/cafe.jpeg"
            alt="Teddy’s Crepes café"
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

@media (max-width: 767px) {
  .hero-bg-img.is-rtl {
    transform: scaleX(-1);
  }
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
  bottom: -2px;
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
  .hero-content {
    transform: translateY(-3.5rem);
  }

  .hero-eyebrow {
    display: none;
  }

  .featured-header .eyebrow {
    display: block;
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

[dir='rtl'] .medallion-strip {
  animation-name: medallion-marquee-rtl;
}

@keyframes medallion-marquee-rtl {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(50%);
  }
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
  border-top: 1px solid var(--border-subtle);
  background: linear-gradient(
    180deg,
    var(--bg-cream) 0%,
    rgba(100, 30, 50, 0.14) 50%,
    var(--bg-cream) 100%
  );
}

.featured-header {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-bottom: 2.5rem;
}

.featured-header .eyebrow {
  display: none;
}

.featured-explore-btn {
  padding: 0.55rem 1.15rem;
  font-size: 0.8125rem;
  white-space: nowrap;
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
  margin-top: -5.5rem;
  padding-top: 1rem;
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
  padding: 6px 0 0.5rem;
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
  flex-direction: row;
  align-items: center;
  gap: 0.85rem;
}

.icon-action-btn {
  width: 48px;
  height: 48px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s var(--ease-editorial),
    background-color 0.25s ease,
    border-color 0.25s ease;
}

.icon-action-btn:hover {
  transform: translateY(-2px);
}

.icon-action-primary {
  background-color: var(--burgundy);
  color: var(--bg-cream);
  border: 1px solid var(--burgundy);
}

.icon-action-outline {
  background-color: var(--bg-cream);
  color: var(--burgundy);
  border: 1px solid rgba(100, 30, 50, 0.28);
}

.action-svg {
  width: 20px;
  height: 20px;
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
/* House Favourites */
.favourites-section {
  margin-top: -4rem;
}

.favourites-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.9rem;
}

.fav-card {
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

.fav-card:hover {
  transform: translateY(-4px);
  border-color: var(--burgundy);
  box-shadow: 0 10px 24px rgba(100, 30, 50, 0.09);
}

.fav-thumb {
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background-color: var(--bg-beige);
}

.fav-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.fav-body {
  flex: 1;
  padding: 0.75rem 0.9rem 0.35rem;
}

.fav-name {
  font-size: 1.125rem;
  font-weight: 500;
  margin: 0;
  color: var(--text-dark);
}

.fav-cat {
  margin: 0.2rem 0 0;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.fav-price {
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
  .favourites-grid {
    grid-template-columns: repeat(4, 1fr);
    gap: 1.1rem;
  }
}
</style>
