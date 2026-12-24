<script setup lang="ts">
import type { NuxtError } from '#app'

defineProps<{
  error: NuxtError
}>()

useSeoMeta({
  title: 'Page Not Found — Teddy’s Crepes',
  description: 'The page you are looking for could not be found.',
  robots: 'noindex, nofollow'
})
</script>

<template>
  <div class="error-page">
    <div class="container error-card">
      <p class="error-code font-serif">{{ error?.statusCode || 404 }}</p>
      <h1 class="error-title font-serif">Page not found</h1>
      <p class="error-desc">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
      <div class="error-actions">
        <NuxtLink to="/" class="btn-primary">Back to Home</NuxtLink>
        <NuxtLink to="/menu" class="btn-outline">Explore Menu</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-cream);
  padding: 2rem 1.25rem;
}

.error-card {
  max-width: 480px;
  text-align: center;
}

.error-code {
  font-size: 4.5rem;
  line-height: 1;
  color: var(--burgundy);
  margin: 0 0 0.5rem;
}

.error-title {
  font-size: 2rem;
  font-weight: 500;
  color: var(--text-dark);
  margin: 0 0 0.75rem;
}

.error-desc {
  color: var(--text-muted);
  margin: 0 0 1.75rem;
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: 0.85rem;
  flex-wrap: wrap;
}
</style>
