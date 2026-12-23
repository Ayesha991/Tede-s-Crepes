<script setup lang="ts">
import { CAFE_INFO } from '~/data/cafe'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()
</script>

<template>
  <footer class="site-footer">
    <div class="container footer-grid">
      <div class="footer-brand">
        <p class="footer-logo font-serif">{{ CAFE_INFO.name }}</p>
        <p class="footer-tagline">{{ CAFE_INFO.tagline }}</p>
      </div>

      <div class="footer-col">
        <p class="footer-heading">Navigation</p>
        <ul class="footer-links">
          <li><NuxtLink to="/menu">{{ t('Menu', 'القائمة') }}</NuxtLink></li>
          <li><NuxtLink to="/#find-us">{{ t('Find Us', 'موقعنا') }}</NuxtLink></li>
          <li><NuxtLink to="/contact">{{ t('Contact', 'تواصل معنا') }}</NuxtLink></li>
        </ul>
      </div>

      <div class="footer-col">
        <p class="footer-heading">Address</p>
        <p class="footer-address">
          {{ CAFE_INFO.address }}<br />
          {{ CAFE_INFO.city }}
        </p>
      </div>

      <div class="footer-col">
        <p class="footer-heading">Contact</p>
        <ul class="footer-links">
          <li>
            <a
              :href="CAFE_INFO.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp: {{ CAFE_INFO.phone }}
            </a>
          </li>
          <li>
            <a
              :href="CAFE_INFO.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram: @teddyscrepes
            </a>
          </li>
          <li>{{ CAFE_INFO.email }}</li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ new Date().getFullYear() }} {{ CAFE_INFO.name }}. {{ t('All rights reserved.', 'جميع الحقوق محفوظة.') }}</p>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  background-color: var(--burgundy-dark);
  color: var(--bg-cream);
  padding: 3.25rem 0 5.5rem;
  margin-top: 4rem;
}

.footer-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 2rem 1.25rem;
  padding-bottom: 2.25rem;
  border-bottom: 1px solid rgba(248, 241, 231, 0.14);
}

.footer-brand {
  grid-column: 1 / -1;
}

.footer-col:last-child {
  grid-column: 1 / -1;
}

.footer-logo {
  font-size: 1.75rem;
  font-weight: 500;
  margin: 0 0 0.5rem;
  letter-spacing: -0.02em;
}

.footer-tagline {
  margin: 0;
  font-size: 0.875rem;
  color: rgba(248, 241, 231, 0.72);
  max-width: 26ch;
}

.footer-heading {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--rose-muted);
  margin: 0 0 1rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  font-size: 0.875rem;
  color: rgba(248, 241, 231, 0.85);
}

.footer-links a:hover {
  color: #ffffff;
  text-decoration: underline;
  text-underline-offset: 4px;
}

.footer-address {
  margin: 0;
  font-size: 0.875rem;
  line-height: 1.6;
  color: rgba(248, 241, 231, 0.85);
}

.footer-bottom {
  padding-top: 1.75rem;
  font-size: 0.8125rem;
  color: rgba(248, 241, 231, 0.6);
}

.footer-bottom p {
  margin: 0;
}

@media (min-width: 768px) {
  .site-footer {
    padding: 4.5rem 0 2rem;
    margin-top: 6rem;
  }

  .footer-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 2.5rem;
    padding-bottom: 3rem;
  }

  .footer-brand,
  .footer-col:last-child {
    grid-column: auto;
  }
}

@media (min-width: 1024px) {
  .footer-grid {
    grid-template-columns: 1.4fr 1fr 1fr 1fr;
    gap: 3rem;
  }
}
</style>
