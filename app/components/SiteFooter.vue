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
          <a
            :href="CAFE_INFO.mapsUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="footer-address-link"
          >
            {{ CAFE_INFO.address }}<br />
            {{ CAFE_INFO.city }}
          </a>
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
              class="footer-social-link"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <path
                  d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .16 5.33.16 11.9c0 2.1.55 4.15 1.6 5.96L0 24l6.3-1.65a11.85 11.85 0 0 0 5.76 1.47h.01c6.57 0 11.9-5.33 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44zm-8.46 18.33h-.01a9.88 9.88 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.28c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.46-4.44 9.91-9.89 9.91zm5.43-7.42c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z"
                  fill="currentColor"
                />
              </svg>
              <span dir="ltr">{{ CAFE_INFO.phone }}</span>
            </a>
          </li>
          <li>
            <a
              :href="CAFE_INFO.instagramUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="footer-social-link"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
                <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
              </svg>
              <span>@teddyscrepes</span>
            </a>
          </li>
          <li>
            <a
              :href="`mailto:${CAFE_INFO.email}`"
              class="footer-social-link"
              aria-label="Email"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8" />
                <path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <span>{{ CAFE_INFO.email }}</span>
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="container footer-bottom">
      <p>© {{ new Date().getFullYear() }} {{ CAFE_INFO.name }}. {{ t('All rights reserved.', 'جميع الحقوق محفوظة.') }}</p>
      <p class="footer-credit">
        Developed by
        <a
          href="https://www.linkedin.com/in/asaddiqa/"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-credit-link"
        >
          Ayesha Saddiqa
        </a>
      </p>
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

.footer-credit {
  margin-top: 0.45rem !important;
  font-size: 0.78rem;
  opacity: 0.85;
}

.footer-credit-link {
  color: inherit;
  text-decoration: underline;
  text-underline-offset: 2px;
}

.footer-credit-link:hover {
  opacity: 1;
}

.footer-social-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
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
