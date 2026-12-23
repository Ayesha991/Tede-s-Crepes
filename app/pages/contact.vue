<script setup lang="ts">
import { ref } from 'vue'
import { CAFE_INFO } from '~/data/cafe'
import { useLocale } from '~/composables/useLocale'

const { t } = useLocale()

const name = ref('')
const email = ref('')
const message = ref('')
const submitted = ref(false)

const RECIPIENT_EMAIL = 'hello@teddyscrepes.com'

const handleSubmit = () => {
  if (!name.value.trim() || !message.value.trim()) return
  const subject = encodeURIComponent(`Contact Form Inquiry from ${name.value}`)
  const body = encodeURIComponent(
    `Name: ${name.value}\nEmail: ${email.value || 'N/A'}\n\nMessage:\n${message.value}`
  )
  window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`
  submitted.value = true
  name.value = ''
  email.value = ''
  message.value = ''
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
            <span class="info-label">{{ t('Visit Us', 'زورونا') }}</span>
            <h2 class="info-value font-serif">
              {{ t(CAFE_INFO.address, 'ند الشبا 1') }}, {{ t(CAFE_INFO.city, 'دبي، الإمارات العربية المتحدة') }}
            </h2>
            <a
              :href="CAFE_INFO.mapsUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="info-link"
            >
              {{ t('Open in Google Maps', 'افتح في خرائط جوجل') }} {{ t('→', '←') }}
            </a>
          </div>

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
              >
                {{ t('WhatsApp', 'واتساب') }}: <span dir="ltr">{{ CAFE_INFO.phone }}</span>
              </a>
              <a
                :href="CAFE_INFO.instagramUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="info-link"
              >
                Instagram: @teddyscrepes
              </a>
            </div>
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

          <button type="submit" class="btn-primary form-submit">
            {{ t('Send', 'إرسال') }}
          </button>

          <p v-if="submitted" class="form-success">
            {{ t('Opening your email app…', 'جاري فتح تطبيق البريد الإلكتروني…') }}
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
