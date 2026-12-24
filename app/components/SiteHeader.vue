<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CAFE_INFO } from '~/data/cafe'
import { useFavorites } from '~/composables/useFavorites'
import { useLocale } from '~/composables/useLocale'

const { favoriteCount } = useFavorites()
const { locale, toggleLocale, t } = useLocale()

const route = useRoute()
const isScrolled = ref(false)
const isMobileOpen = ref(false)
const isHeroRoute = computed(() => route.path === '/')
const isMenuHero = computed(() => route.path === '/menu' && !isScrolled.value && !isMobileOpen.value)
const isTransparent = computed(() => isHeroRoute.value && !isScrolled.value && !isMobileOpen.value)

const desktopLinks = computed(() => [
  { label: t('Menu', 'القائمة'), to: '/menu' },
  { label: t('Favourites', 'المفضلة'), to: '/favourites' },
  { label: t('Find Us', 'موقعنا'), to: '/#find-us' },
  { label: t('Contact', 'تواصل معنا'), to: '/contact' }
])

const mobileLinks = [
  { label: 'Menu', to: '/menu' },
  { label: 'Find Us', to: '/#find-us' }
]

const handleScroll = () => {
  isScrolled.value = window.scrollY > 12
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})

watch(
  () => route.fullPath,
  () => {
    isMobileOpen.value = false
  }
)
</script>

<template>
  <header
    class="site-header"
    :class="{ 'is-scrolled': isScrolled, 'is-transparent': isTransparent, 'is-menu-hero': isMenuHero }"
  >
    <div class="container header-inner">
      <NuxtLink to="/" class="brand-wordmark font-serif">
        <img src="/tedy.jpeg" alt="Teddy’s Crepes logo" class="brand-logo-img" />
        {{ CAFE_INFO.name }}
      </NuxtLink>

      <nav class="desktop-nav" aria-label="Main Navigation">
        <NuxtLink
          v-for="link in desktopLinks"
          :key="link.to"
          :to="link.to"
          class="nav-link"
          active-class="is-active"
        >
          {{ link.label }}
          <span
            v-if="link.to === '/favourites' && favoriteCount > 0"
            class="fav-nav-badge tabular-nums"
          >
            {{ favoriteCount }}
          </span>
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <button
          type="button"
          class="lang-toggle-btn"
          :aria-label="locale === 'en' ? 'Switch to Arabic' : 'Switch to English'"
          @click="toggleLocale"
        >
          {{ locale === 'en' ? 'عربي' : 'EN' }}
        </button>

        <a
          :href="CAFE_INFO.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary header-cta"
        >
          <svg viewBox="0 0 24 24" class="btn-icon" aria-hidden="true">
            <path
              d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.85 11.85 0 0 0 5.76 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.91-9.89 9.91zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
              fill="currentColor"
            />
          </svg>
          WhatsApp
        </a>
      </div>
    </div>

  </header>

  <!-- Mobile Bottom Navigation Bar (outside header so backdrop-filter never traps fixed positioning) -->
  <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
      <NuxtLink to="/" class="bottom-icon-link" aria-label="Home">
        <svg viewBox="0 0 24 24" class="nav-svg">
          <path
            d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z"
            fill="currentColor"
          />
        </svg>
      </NuxtLink>

      <NuxtLink to="/#find-us" class="bottom-icon-link" aria-label="Visit">
        <svg viewBox="0 0 24 24" class="nav-svg">
          <path
            d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linejoin="round"
          />
          <circle cx="12" cy="11" r="2.2" fill="none" stroke="currentColor" stroke-width="1.75" />
        </svg>
      </NuxtLink>

      <NuxtLink to="/menu" class="bottom-center-badge" aria-label="Menu">
        <svg viewBox="0 0 24 24" class="center-menu-svg" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8" />
          <path d="M9 8h6M9 12h6M9 16h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
        </svg>
        <span class="center-menu-label">{{ t('MENU', 'القائمة') }}</span>
      </NuxtLink>

      <NuxtLink to="/favourites" class="bottom-icon-link" aria-label="Favourites">
        <svg viewBox="0 0 24 24" class="nav-svg">
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
          />
        </svg>
      </NuxtLink>

      <NuxtLink to="/contact" class="bottom-icon-link" aria-label="Contact">
        <svg viewBox="0 0 24 24" class="nav-svg">
          <rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.75" />
          <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </NuxtLink>
    </nav>

  <!-- Floating WhatsApp Button -->
  <a
    :href="CAFE_INFO.whatsappUrl"
    target="_blank"
    rel="noopener noreferrer"
    class="floating-whatsapp"
    aria-label="Chat on WhatsApp"
  >
    <svg viewBox="0 0 24 24" class="floating-wa-svg" aria-hidden="true">
      <path
        d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.85 11.85 0 0 0 5.76 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.91-9.89 9.91zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
        fill="currentColor"
      />
    </svg>
  </a>
</template>

<style scoped>
.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  height: var(--header-height);
  background-color: rgba(248, 241, 231, 0.94);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid transparent;
  transition: background-color 0.3s var(--ease-editorial),
    border-color 0.3s var(--ease-editorial),
    color 0.3s var(--ease-editorial);
}

.site-header.is-transparent {
  background-color: transparent;
  backdrop-filter: none;
}

.site-header.is-menu-hero {
  background-color: transparent;
  backdrop-filter: none;
}

.site-header.is-transparent .brand-wordmark,
.site-header.is-transparent .nav-link {
  color: var(--bg-cream);
}

.site-header.is-transparent .nav-link::after {
  background-color: var(--bg-cream);
}

.site-header.is-transparent .mobile-toggle {
  border-color: rgba(248, 241, 231, 0.35);
}

.site-header.is-transparent .hamburger-line {
  background-color: var(--bg-cream);
}

.header-inner {
  height: 100%;
  width: 100%;
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.brand-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1.55rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  color: var(--burgundy);
  white-space: nowrap;
  transition: color 0.3s ease;
}

.brand-logo-img {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  object-fit: cover;
}

.desktop-nav {
  display: none;
  align-items: center;
  gap: 2.25rem;
}

.nav-link {
  position: relative;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.03em;
  color: var(--text-dark);
  padding: 0.25rem 0;
  transition: color 0.2s ease;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.fav-nav-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 1.25rem;
  height: 1.25rem;
  padding: 0 0.35rem;
  border-radius: 999px;
  background-color: var(--burgundy);
  color: #ffffff;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -2px;
  width: 100%;
  height: 1px;
  background-color: var(--burgundy);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.25s var(--ease-editorial);
}

.nav-link:hover,
.nav-link.is-active {
  color: var(--burgundy);
}

.nav-link.is-active::after,
.nav-link:hover::after {
  transform: scaleX(1);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.lang-toggle-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 54px;
  height: 34px;
  padding: 0 0.85rem;
  border-radius: 999px;
  border: 1.5px solid rgba(100, 30, 50, 0.28);
  background: rgba(248, 241, 231, 0.92);
  backdrop-filter: blur(6px);
  color: var(--burgundy);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  box-shadow: 0 2px 10px rgba(100, 30, 50, 0.1);
  cursor: pointer;
  transition: all 0.2s ease;
}

.lang-toggle-btn:hover {
  background: var(--burgundy);
  color: var(--bg-cream);
  border-color: var(--burgundy);
}

.bottom-lang-btn {
  background: transparent;
  border: none;
  cursor: pointer;
}

.bottom-lang-text {
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--burgundy);
}

.header-cta {
  display: none;
  padding: 0.55rem 1.35rem;
  font-size: 0.8125rem;
  border-radius: 999px;
}

.btn-icon {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}

.mobile-toggle {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 6px;
  width: 40px;
  height: 40px;
  padding: 8px;
  background: transparent;
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
}

.hamburger-line {
  width: 100%;
  height: 1.5px;
  background-color: var(--burgundy);
  transition: transform 0.25s var(--ease-editorial), opacity 0.2s ease;
}

.hamburger-line:first-child.open {
  transform: translateY(3.75px) rotate(45deg);
}

.hamburger-line:last-child.open {
  transform: translateY(-3.75px) rotate(-45deg);
}

.mobile-drawer {
  position: fixed;
  inset: var(--header-height) 0 0 0;
  background-color: var(--bg-cream);
  border-top: 1px solid var(--border-subtle);
  padding: 2.5rem 20px;
  z-index: 49;
}

.mobile-nav {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.mobile-link {
  font-size: 2rem;
  font-weight: 500;
  color: var(--text-dark);
  border-bottom: 1px solid var(--border-subtle);
  padding-bottom: 0.75rem;
}

.mobile-cta {
  margin-top: 1rem;
  width: 100%;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.25s var(--ease-editorial),
    transform 0.25s var(--ease-editorial);
}

.drawer-enter-from,
.drawer-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}

.mobile-bottom-nav {
  position: fixed;
  bottom: calc(0.75rem + env(safe-area-inset-bottom));
  left: 1rem;
  right: 1rem;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 58px;
  padding: 0 0.75rem;
  background-color: var(--bg-cream);
  border: 2px solid var(--burgundy);
  border-radius: 999px;
  box-shadow: 0 10px 28px rgba(48, 37, 42, 0.16);
}

.bottom-icon-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  color: var(--burgundy);
}

.nav-svg {
  width: 22px;
  height: 22px;
}

.bottom-center-badge {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  width: 66px;
  height: 66px;
  border-radius: 18px;
  background-color: var(--bg-beige);
  color: var(--burgundy);
  border: 3px solid var(--bg-cream);
  transform: translateY(-10px);
  box-shadow: 0 8px 20px rgba(100, 30, 50, 0.22);
}

.center-menu-svg {
  width: 20px;
  height: 20px;
}

.center-menu-label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1;
}

.floating-whatsapp {
  position: fixed;
  bottom: calc(5.25rem + env(safe-area-inset-bottom));
  right: 1rem;
  z-index: 60;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  background-color: var(--burgundy);
  color: var(--bg-cream);
  border: 2px solid var(--bg-cream);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 22px rgba(100, 30, 50, 0.28);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

[dir='rtl'] .floating-whatsapp {
  right: auto;
  left: 1rem;
}

.floating-whatsapp:hover {
  transform: scale(1.06);
  box-shadow: 0 10px 26px rgba(100, 30, 50, 0.36);
}

.floating-wa-svg {
  width: 24px;
  height: 24px;
}

@media (max-width: 767px) {
  .site-header.is-transparent .brand-wordmark,
  .site-header.is-menu-hero .brand-wordmark {
    color: #ffffff;
  }
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
  .header-cta {
    display: inline-flex;
  }
  .lang-toggle-btn {
    display: inline-flex;
  }
  .mobile-bottom-nav {
    display: none;
  }
  .floating-whatsapp {
    bottom: 0.35rem;
    right: 1.5rem;
  }
  [dir='rtl'] .floating-whatsapp {
    right: auto;
    left: 1.5rem;
  }
}
</style>
