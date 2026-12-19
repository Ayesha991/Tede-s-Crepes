<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CAFE_INFO } from '~/data/cafe'

const route = useRoute()
const isScrolled = ref(false)
const isMobileOpen = ref(false)
const isHeroRoute = computed(() => route.path === '/')
const isTransparent = computed(() => isHeroRoute.value && !isScrolled.value && !isMobileOpen.value)

const desktopLinks = [
  { label: 'Menu', to: '/#categories' },
  { label: 'Find Us', to: '/#find-us' }
]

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
    :class="{ 'is-scrolled': isScrolled, 'is-transparent': isTransparent }"
  >
    <div class="container header-inner">
      <NuxtLink to="/" class="brand-wordmark font-serif">
        <span class="brand-icon" aria-hidden="true">✻</span>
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
        </NuxtLink>
      </nav>

      <div class="header-actions">
        <a
          :href="CAFE_INFO.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="btn-primary header-cta"
        >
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

      <NuxtLink to="/#categories" class="bottom-icon-link" aria-label="Menu">
        <svg viewBox="0 0 24 24" class="nav-svg">
          <path
            d="M7 3v7a2 2 0 0 0 2 2v9M5 3v4M9 3v4M16 3v18M16 3c2 0 3 2 3 5s-1 5-3 5"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
            stroke-linejoin="round"
          />
        </svg>
      </NuxtLink>

      <NuxtLink to="/" class="bottom-center-badge" aria-label="Teddy’s Crepes">
        <svg viewBox="0 0 32 32" class="center-flower-svg">
          <g
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M16 4 C17.5 9 17.5 11.5 16 14 C14.5 11.5 14.5 9 16 4 Z" />
            <path d="M16 28 C17.5 23 17.5 20.5 16 18 C14.5 20.5 14.5 23 16 28 Z" />
            <path d="M4 16 C9 14.5 11.5 14.5 14 16 C11.5 17.5 9 17.5 4 16 Z" />
            <path d="M28 16 C23 14.5 20.5 14.5 18 16 C20.5 17.5 23 17.5 28 16 Z" />
            <path d="M7.5 7.5 C11 9.5 13 11.5 14.5 13.5 C11.5 12.5 9.5 10.5 7.5 7.5 Z" />
            <path d="M24.5 7.5 C22.5 10.5 20.5 12.5 17.5 13.5 C19 11.5 21 9.5 24.5 7.5 Z" />
            <path d="M7.5 24.5 C9.5 21.5 11.5 19.5 14.5 18.5 C13 20.5 11 22.5 7.5 24.5 Z" />
            <path d="M24.5 24.5 C21 22.5 19 20.5 17.5 18.5 C20.5 19.5 22.5 21.5 24.5 24.5 Z" />
          </g>
        </svg>
      </NuxtLink>

      <NuxtLink to="/#find-us" class="bottom-icon-link" aria-label="Find Us">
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

      <a
        :href="CAFE_INFO.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="bottom-icon-link"
        aria-label="Order on WhatsApp"
      >
        <svg viewBox="0 0 24 24" class="nav-svg">
          <path
            d="M6 8h12l1 12H5L6 8z"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linejoin="round"
          />
          <path
            d="M9 8V6a3 3 0 0 1 6 0v2"
            fill="none"
            stroke="currentColor"
            stroke-width="1.75"
            stroke-linecap="round"
          />
        </svg>
      </a>
    </nav>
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

.brand-icon {
  font-size: 1.15rem;
  line-height: 1;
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

.header-cta {
  display: none;
  padding: 0.55rem 1.35rem;
  font-size: 0.8125rem;
  border-radius: 999px;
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
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: space-around;
  height: 60px;
  padding: 0 0.5rem env(safe-area-inset-bottom);
  background-color: var(--bg-cream);
  border-top: 1px solid rgba(100, 30, 50, 0.16);
  border-radius: 0;
  margin: 0;
  box-shadow: 0 -4px 20px rgba(48, 37, 42, 0.08);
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
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border-radius: 999px;
  background-color: var(--burgundy);
  color: var(--bg-cream);
  box-shadow: 0 4px 12px rgba(100, 30, 50, 0.25);
}

.center-flower-svg {
  width: 24px;
  height: 24px;
}

@media (min-width: 768px) {
  .desktop-nav {
    display: flex;
  }
  .header-cta {
    display: inline-flex;
  }
  .mobile-bottom-nav {
    display: none;
  }
}
</style>
