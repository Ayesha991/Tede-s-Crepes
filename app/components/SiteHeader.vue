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

    <!-- Mobile Bottom Navigation Bar -->
    <nav class="mobile-bottom-nav" aria-label="Mobile Navigation">
      <NuxtLink to="/" class="bottom-nav-link" active-class="is-active">
        Home
      </NuxtLink>
      <NuxtLink to="/#categories" class="bottom-nav-link" active-class="is-active">
        Menu
      </NuxtLink>
      <NuxtLink to="/#find-us" class="bottom-nav-link">
        Find Us
      </NuxtLink>
      <a
        :href="CAFE_INFO.whatsappUrl"
        target="_blank"
        rel="noopener noreferrer"
        class="bottom-nav-cta"
      >
        WhatsApp
      </a>
    </nav>
  </header>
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
  justify-content: space-between;
  gap: 0.25rem;
  padding: 0.6rem 0.75rem calc(0.6rem + env(safe-area-inset-bottom));
  background-color: rgba(248, 241, 231, 0.98);
  backdrop-filter: blur(12px);
  border-top: 1px solid rgba(100, 30, 50, 0.16);
  box-shadow: 0 -6px 24px rgba(48, 37, 42, 0.08);
}

.bottom-nav-link {
  flex: 1;
  text-align: center;
  padding: 0.55rem 0.4rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-dark);
  border-radius: 999px;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.bottom-nav-link.is-active {
  color: var(--burgundy);
  background-color: rgba(100, 30, 50, 0.08);
}

.bottom-nav-cta {
  padding: 0.55rem 1rem;
  border-radius: 999px;
  background-color: var(--burgundy);
  color: var(--bg-cream);
  font-size: 0.8125rem;
  font-weight: 500;
  white-space: nowrap;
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
