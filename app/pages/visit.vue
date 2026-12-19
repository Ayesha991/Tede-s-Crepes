<script setup lang="ts">
import { ref } from 'vue'
import { CAFE_INFO } from '~/data/cafe'

const name = ref('')
const guests = ref('2 Guests')
const date = ref('')
const time = ref('10:00')
const submitted = ref(false)

const handleSubmit = () => {
  if (!name.value.trim() || !date.value) return
  submitted.value = true
}
</script>

<template>
  <div class="visit-page container">
    <header class="visit-header">
      <p class="eyebrow">Visit &amp; Reservations</p>
      <h1 class="visit-title font-serif">We’d love to welcome you.</h1>
    </header>

    <div class="visit-grid">
      <div class="visit-details">
        <div class="detail-block">
          <p class="detail-label">Address</p>
          <p class="detail-value">
            {{ CAFE_INFO.address }}<br />
            {{ CAFE_INFO.city }}
          </p>
        </div>

        <div class="detail-block">
          <p class="detail-label">Opening Hours</p>
          <div v-for="h in CAFE_INFO.hours" :key="h.days" class="hour-item">
            <span>{{ h.days }}</span>
            <span class="tabular-nums">{{ h.time }}</span>
          </div>
        </div>

        <div class="detail-block">
          <p class="detail-label">Contact</p>
          <p class="detail-value">
            {{ CAFE_INFO.phone }}<br />
            {{ CAFE_INFO.email }}
          </p>
        </div>
      </div>

      <section id="reserve" class="reserve-box">
        <h2 class="reserve-title font-serif">Request a Table</h2>
        <p class="reserve-sub">Walk-ins are always welcome for coffee and pastries.</p>

        <div v-if="submitted" class="reserve-success">
          <p class="font-serif success-title">Thank you, {{ name }}.</p>
          <p>
            Your table request for <strong>{{ guests }}</strong> on
            <strong>{{ date }}</strong> at <strong>{{ time }}</strong> has been received.
          </p>
          <button type="button" class="btn-outline" @click="submitted = false">
            Make another request
          </button>
        </div>

        <form v-else class="reserve-form" @submit.prevent="handleSubmit">
          <label class="field">
            <span>Full Name</span>
            <input v-model="name" type="text" required placeholder="Elena Rostova" />
          </label>

          <div class="field-row">
            <label class="field">
              <span>Guests</span>
              <select v-model="guests">
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>6+ Guests</option>
              </select>
            </label>

            <label class="field">
              <span>Date</span>
              <input v-model="date" type="date" required />
            </label>

            <label class="field">
              <span>Time</span>
              <input v-model="time" type="time" required />
            </label>
          </div>

          <button type="submit" class="btn-primary submit-btn">
            Confirm Request
          </button>
        </form>
      </section>
    </div>
  </div>
</template>

<style scoped>
.visit-page {
  padding-top: 3rem;
}

.visit-header {
  margin-bottom: 3rem;
}

.visit-title {
  font-size: clamp(2.4rem, 4.8vw, 3.75rem);
  font-weight: 500;
  line-height: 1.08;
  margin: 0.5rem 0 0;
}

.visit-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 3rem;
}

.visit-details {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.detail-label {
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--burgundy);
  margin: 0 0 0.5rem;
}

.detail-value {
  margin: 0;
  color: var(--text-muted);
}

.hour-item {
  display: flex;
  justify-content: space-between;
  max-width: 22rem;
  padding: 0.5rem 0;
  border-bottom: 1px solid var(--border-subtle);
  font-size: 0.9375rem;
}

.reserve-box {
  background-color: var(--bg-beige);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  padding: 2rem;
}

.reserve-title {
  font-size: 2rem;
  font-weight: 500;
  margin: 0 0 0.35rem;
}

.reserve-sub {
  margin: 0 0 1.75rem;
  font-size: 0.9375rem;
  color: var(--text-muted);
}

.reserve-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  font-size: 0.8125rem;
  font-weight: 500;
  color: var(--text-dark);
}

.field input,
.field select {
  padding: 0.75rem 0.9rem;
  background-color: var(--bg-cream);
  border: 1px solid var(--border-subtle);
  border-radius: 3px;
  font-family: inherit;
  font-size: 0.9375rem;
  color: var(--text-dark);
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--burgundy);
}

.field-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.submit-btn {
  margin-top: 0.5rem;
}

.reserve-success {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-start;
}

.success-title {
  font-size: 1.5rem;
  margin: 0;
  color: var(--burgundy);
}

@media (min-width: 768px) {
  .field-row {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (min-width: 1024px) {
  .visit-grid {
    grid-template-columns: 0.9fr 1.1fr;
    gap: 4.5rem;
  }

  .reserve-box {
    padding: 2.75rem;
  }
}
</style>
