<script setup lang="ts">
import { ref } from 'vue'
import { CAFE_INFO } from '~/data/cafe'
import { useLocale } from '~/composables/useLocale'
import { usePageSeo } from '~/composables/usePageSeo'

const { t } = useLocale()

usePageSeo({
  title: 'Contact & Location — Teddy’s Crepes | Nad al Sheba 1, Dubai',
  description:
    'Visit Teddy’s Crepes in Nad al Sheba 1, Dubai. Open daily 12:00 PM – 11:00 PM. Reach us on WhatsApp or Instagram @teddyscrepes.',
  path: '/contact',
  breadcrumbs: [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' }
  ]
})

const name = ref('')
const email = ref('')
const message = ref('')
const sending = ref(false)
const submitted = ref(false)
const errorMsg = ref('')

const handleSubmit = async () => {
  if (!name.value.trim() || !message.value.trim() || sending.value) return
  sending.value = true
  submitted.value = false
  errorMsg.value = ''

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: {
        name: name.value,
        email: email.value,
        message: message.value
      }
    })
    submitted.value = true
    name.value = ''
    email.value = ''
    message.value = ''
  } catch {
    errorMsg.value = t(
      'Could not send message right now. Please try again or contact us on WhatsApp.',
      'تعذر إرسال الرسالة حالياً. يرجى المحاولة لاحقاً أو التواصل معنا عبر واتساب.'
    )
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="contact-page">
    <div class="container">
      <header class="contact-hero">
        <p class="eyebrow">{{ t('Contact Us', 'تواصل معنا') }}</p>
        <h1 class="contact-title font-serif">
          {{ t('We’d love to hear from you.', 'يسعدنا تواصلكم معنا.') }}
        </h1>
      </header>

      <div class="contact-grid">
        <div class="contact-info-col">
          <div class="info-card">
            <span class="info-label">{{ t('Opening Hours', 'ساعات العمل') }}</span>
            <div class="hours-list">
              <div v-for="h in CAFE_INFO.hours" :key="h.days" class="hour-item">
                <span>{{ t(h.days, h.days === 'Monday – Friday' ? 'الإثنين – الجمعة' : 'السبت – الأحد') }}</span>
                <span class="tabular-nums" dir="ltr">{{ h.time }}</span>
              </div>
            </div>
          </div>

          <div class="info-card">
            <span class="info-label">{{ t('Direct Channels', 'قنوات التواصل') }}</span>
            <div class="channel-links">
              <a
                :href="CAFE_INFO.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="info-link"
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
              <a
                :href="CAFE_INFO.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="info-link"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" stroke-width="1.8" />
                  <circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="1.8" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
                </svg>
                <span>@teddyscrepes</span>
              </a>
              <a
                :href="`mailto:${CAFE_INFO.email}`"
                class="info-link"
                aria-label="Email"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8" />
                  <path d="M3 6l9 7 9-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                </svg>
                <span>{{ CAFE_INFO.email }}</span>
              </a>
            </div>
          </div>

          <div class="info-card">
            <span class="info-label">{{ t('Visit Us', 'زورونا') }}</span>
            <h2 class="info-value font-serif">
              {{ t(CAFE_INFO.address, 'ند الشبا 1') }}, {{ t(CAFE_INFO.city, 'دبي، الإمارات العربية المتحدة') }}
            </h2>
          </div>

          <div class="map-embed-wrap">
            <iframe
              title="Teddy’s Crepes Location"
              src="https://www.google.com/maps?q=Teddy's+Crepes+Nad+al+Sheba+1+Dubai&output=embed"
              class="map-embed"
              loading="lazy"
              referrerpolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <form class="contact-form-card" @submit.prevent="handleSubmit">
          <h2 class="form-heading font-serif">
            {{ t('Send a Message', 'أرسل رسالة') }}
          </h2>

          <div class="form-group">
            <label for="contact-name" class="form-label">{{ t('Your Name', 'الاسم') }}</label>
            <input
              id="contact-name"
              v-model="name"
              type="text"
              required
              class="form-input"
              :placeholder="t('e.g. Sara Ahmed', 'مثال: سارة أحمد')"
            />
          </div>

          <div class="form-group">
            <label for="contact-email" class="form-label">{{ t('Email (Optional)', 'البريد الإلكتروني (اختياري)') }}</label>
            <input
              id="contact-email"
              v-model="email"
              type="email"
              class="form-input"
              placeholder="name@example.com"
            />
          </div>

          <div class="form-group">
            <label for="contact-message" class="form-label">{{ t('Message', 'الرسالة') }}</label>
            <textarea
              id="contact-message"
              v-model="message"
              rows="4"
              required
              class="form-input form-textarea"
              :placeholder="t('How can we help you?', 'كيف يمكننا مساعدتك؟')"
            />
          </div>

          <button type="submit" class="btn-primary form-submit" :disabled="sending">
            {{ sending ? t('Sending…', 'جاري الإرسال…') : t('Send', 'إرسال') }}
          </button>

          <p v-if="submitted" class="form-success">
            {{ t('Message sent! We’ll get back to you soon.', 'تم إرسال رسالتك! سنتواصل معك قريباً.') }}
          </p>
          <p v-if="errorMsg" class="form-error">
            {{ errorMsg }}
          </p>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contact-page {
  padding: calc(var(--header-height) + 2.5rem) 0 5rem;
  min-height: 75vh;
}

.contact-hero {
  max-width: 640px;
  margin-bottom: 3rem;
}

.eyebrow {
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--burgundy);
  margin: 0 0 0.5rem;
}

.contact-title {
  font-size: clamp(2.25rem, 4.5vw, 3.5rem);
  font-weight: 500;
  line-height: 1.08;
  color: var(--text-dark);
  margin: 0 0 0.85rem;
}

.contact-sub {
  color: var(--text-muted);
  font-size: 1.02rem;
  margin: 0;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  align-items: start;
}

@media (min-width: 768px) {
  .contact-grid {
    grid-template-columns: 1fr 1.15fr;
    gap: 2.5rem;
  }
}

.contact-info-col {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.info-card {
  background: var(--bg-beige);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  padding: 1.35rem 1.5rem;
}

.info-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--burgundy);
  margin-bottom: 0.4rem;
}

.info-value {
  font-size: 1.3rem;
  font-weight: 500;
  color: var(--text-dark);
  margin: 0 0 0.65rem;
}

.info-link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.9rem;
  font-weight: 600;
  color: var(--burgundy);
  text-decoration: none;
}

.info-link:hover {
  text-decoration: underline;
}

.hours-list,
.channel-links {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  font-size: 0.92rem;
  color: var(--text-dark);
}

.hour-item {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.map-embed-wrap {
  border-radius: 16px;
  overflow: hidden;
  border: 1px solid var(--border-subtle);
  background: var(--bg-beige);
}

.map-embed {
  width: 100%;
  height: 220px;
  border: 0;
  display: block;
}

.contact-form-card {
  background: #ffffff;
  border: 1px solid var(--border-subtle);
  border-radius: 18px;
  padding: 1.75rem;
  box-shadow: 0 14px 32px rgba(70, 21, 34, 0.06);
}

.form-heading {
  font-size: 1.65rem;
  font-weight: 500;
  margin: 0 0 1.25rem;
  color: var(--text-dark);
}

.form-group {
  margin-bottom: 1.1rem;
}

.form-label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-dark);
  margin-bottom: 0.4rem;
}

.form-input {
  width: 100%;
  padding: 0.7rem 0.9rem;
  border-radius: 10px;
  border: 1px solid var(--border-subtle);
  background: var(--bg-cream);
  color: var(--text-dark);
  font-family: inherit;
  font-size: 0.95rem;
  transition: border-color 0.2s ease;
}

.form-input:focus {
  outline: none;
  border-color: var(--burgundy);
}

.form-textarea {
  resize: vertical;
  min-height: 110px;
}

.form-submit {
  display: block;
  width: auto;
  min-width: 160px;
  padding-inline: 2.25rem;
  border-radius: 999px;
  margin: 0.25rem auto 0;
}

.form-success {
  margin: 0.85rem 0 0;
  font-size: 0.88rem;
  color: var(--burgundy);
  text-align: center;
}

.form-error {
  margin: 0.85rem 0 0;
  font-size: 0.88rem;
  color: #b91c1c;
  text-align: center;
}

@media (max-width: 767px) {
  .contact-page {
    padding: calc(var(--header-height) + 1.5rem) 0 6.5rem;
  }

  .contact-hero {
    text-align: center;
    margin-bottom: 2rem;
  }

  .contact-grid {
    gap: 1.5rem;
  }

  .contact-form-card {
    order: -1;
    padding: 1.35rem 1.2rem;
    border-radius: 20px;
  }

  .info-card {
    padding: 1.15rem 1.25rem;
    border-radius: 16px;
  }

  .form-input {
    min-height: 44px;
  }
}
</style>
