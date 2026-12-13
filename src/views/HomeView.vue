<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { news } from '../news'

const router = useRouter()

// Touch devices follow the tel: link; desktop browsers can't call, so open Contact instead.
function onCallClick(event: MouseEvent) {
  if (!window.matchMedia('(pointer: coarse)').matches) {
    event.preventDefault()
    router.push('/contact')
  }
}

const currentSlide = ref(0)
const activeStory = computed(() => news[currentSlide.value])
const isPlaying = ref(true)
let timer: ReturnType<typeof setInterval> | undefined

function startTimer() {
  clearInterval(timer)
  timer = setInterval(() => {
    currentSlide.value = (currentSlide.value + 1) % news.length
  }, 10000)
}

function togglePlayback() {
  isPlaying.value = !isPlaying.value
  if (isPlaying.value) {
    startTimer()
  } else {
    clearInterval(timer)
  }
}

function showNextSlide() {
  currentSlide.value = (currentSlide.value + 1) % news.length
}

function showPreviousSlide() {
  currentSlide.value = (currentSlide.value - 1 + news.length) % news.length
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    isPlaying.value = false
  } else {
    startTimer()
  }
})

onUnmounted(() => clearInterval(timer))
</script>

<template>
  <div>
    <div class="home">
      <section class="slider" :aria-label="$t('home.sliderLabel')">
        <div v-if="activeStory" class="slide" :aria-live="isPlaying ? 'off' : 'polite'">
          <div class="slide-image">
            <img v-if="activeStory.image" :src="activeStory.image" alt="" />
            <div v-else class="image-placeholder" aria-hidden="true">
              <svg viewBox="0 0 48 48">
                <rect x="4" y="7" width="40" height="34" rx="3" />
                <circle cx="16" cy="18" r="3" />
                <path d="M7 36l11-11 7 7 6-6 10 10" />
              </svg>
              <span>{{ $t('news.imagePlaceholder') }}</span>
            </div>
          </div>
          <RouterLink class="slide-caption" :to="{ name: `news-${activeStory.key}` }">
            <span class="eyebrow">{{ $t('news.latest') }}</span>
            <h1>{{ $t(`news.articles.${activeStory.key}.title`) }}</h1>
            <p>{{ $t(`news.articles.${activeStory.key}.summary`) }}</p>
          </RouterLink>
        </div>
        <div class="slider-controls">
          <button
            class="slider-control playback-control"
            type="button"
            :aria-label="$t(isPlaying ? 'home.pauseSlider' : 'home.playSlider')"
            @click="togglePlayback"
          >
            <svg v-if="isPlaying" aria-hidden="true" viewBox="0 0 24 24">
              <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
            </svg>
            <svg v-else aria-hidden="true" viewBox="0 0 24 24">
              <path d="M7 4v16l13-8z" />
            </svg>
          </button>
          <button
            class="slider-control slide-navigation"
            type="button"
            :aria-label="$t('home.nextSlide')"
            @click="showNextSlide"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M5 12h14m-6-6 6 6-6 6" />
            </svg>
          </button>
          <button
            class="slider-control slide-navigation"
            type="button"
            :aria-label="$t('home.previousSlide')"
            @click="showPreviousSlide"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M19 12H5m6-6-6 6 6 6" />
            </svg>
          </button>
        </div>
      </section>

      <aside class="contact-boxes" :aria-label="$t('contact.emergencyTitle')">
        <a class="contact-box" href="tel:000" @click="onCallClick">
          <strong class="number">000</strong>
          <span>{{ $t('contact.emergencyNumber') }}</span>
        </a>
        <a class="contact-box" href="tel:111999" @click="onCallClick">
          <strong class="number">111 999</strong>
          <span>{{ $t('home.nonEmergency') }}</span>
        </a>
      </aside>
    </div>
    <section class="updates" :aria-label="$t('home.updatesLabel')">
      <section class="updates-block callouts" aria-labelledby="callouts-title">
        <h2 id="callouts-title" class="block-header">{{ $t('home.currentCallouts') }}</h2>
        <p class="callouts-notice">{{ $t('home.calloutsNotice') }}</p>
        <ul>
          <li>{{ $t('home.oldTownCallout') }}</li>
          <li>{{ $t('home.northPointCallout') }}</li>
          <li>
            <span class="level-three">ASHBURY: level 3</span>{{ $t('home.ashburyCalloutDetail') }}
          </li>
          <li>{{ $t('home.fourCourtsCallout') }}</li>
        </ul>
      </section>

      <aside class="updates-block warnings" aria-labelledby="warnings-title">
        <h2 id="warnings-title" class="block-header warnings-header">
          <svg class="warning-icon" aria-hidden="true" viewBox="0 0 16 16">
            <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5m.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2" />
          </svg>
          <span>{{ $t('home.warnings') }}</span>
        </h2>
        <p>{{ $t('home.ashburyWarning') }}</p>
        <p>{{ $t('home.snowWarning') }}</p>
      </aside>
    </section>
  </div>
</template>

<style scoped>
.home {
  display: grid;
  grid-template-columns: minmax(0, 80%) minmax(0, 20%);
}

.slider {
  position: relative;
  display: flex;
  height: clamp(30rem, 45vw, 38rem);
  overflow: hidden;
  background: var(--color-background-soft);
  border: 1px solid var(--color-border);
}

.slide {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.slide-image {
  position: relative;
  display: grid;
  flex: 1;
  min-height: 0;
  place-items: center;
  background: var(--color-background-mute);
}

.slide-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-placeholder {
  display: grid;
  justify-items: center;
  gap: 0.5rem;
  color: var(--color-text);
}

.image-placeholder svg {
  width: 3rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
}

.slide-caption {
  display: block;
  box-sizing: border-box;
  flex: 0 0 14rem;
  overflow: hidden;
  padding: 1.25rem 2rem;
  color: var(--color-text);
}

.slide h1 {
  display: -webkit-box;
  overflow: hidden;
  margin: 0.25rem 0 0.5rem;
  line-height: 1.2;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.slide p {
  max-width: 45rem;
  display: -webkit-box;
  overflow: hidden;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.eyebrow {
  font-weight: 700;
  text-transform: uppercase;
}

.updates {
  display: grid;
  grid-template-columns: 2fr 1fr;
  margin-top: 2rem;
  border: 1px solid var(--color-border);
}

.updates-block {
  box-sizing: border-box;
  padding: 0 0 1.5rem;
}

.block-header {
  display: flex;
  align-items: center;
  min-height: 3.25rem;
  margin: 0 0 1.25rem;
  padding: 0.75rem 2rem;
  background-color: #b00020;
  color: #fff;
}

.warnings-header {
  gap: 0.65rem;
}

.warning-icon {
  width: 1.35rem;
  height: 1.35rem;
  flex: 0 0 auto;
  fill: currentColor;
}

.callouts {
  border-right: 1px solid var(--color-border);
}

.callouts-notice,
.callouts ul,
.warnings p {
  margin-right: 2rem;
  margin-left: 2rem;
}

.callouts-notice {
  margin-top: 0;
  margin-bottom: 1rem;
  font-weight: 600;
}

.callouts ul {
  margin: 0 2rem;
  padding-left: 1.5rem;
}

.callouts li {
  margin-bottom: 0.5rem;
}

.level-three {
  color: #c40018;
  font-weight: 700;
}

.warnings p {
  margin: 0 2rem;
  padding: 1rem 0;
  border-top: 1px solid var(--color-border);
}

.warnings p:first-of-type {
  border-top: 0;
  padding-top: 0;
}

.warnings p:last-child {
  padding-bottom: 0;
}

.slider-controls {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.slider-control {
  display: grid;
  width: 2.25rem;
  height: 2.25rem;
  place-items: center;
  padding: 0.5rem;
  border: 0;
  border-radius: 50%;
  background: var(--color-background);
  color: var(--color-text);
  font: inherit;
  font-size: 1.25rem;
  line-height: 1;
  cursor: pointer;
}

.playback-control svg {
  display: block;
  width: 1rem;
  height: 1rem;
  fill: currentColor;
}

.slide-navigation svg {
  display: block;
  width: 1.25rem;
  height: 1.25rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.slider-control:hover {
  background: var(--color-background-mute);
}

.contact-boxes {
  display: grid;
  grid-template-rows: 1fr 1fr;
  background: #850018;
}

.contact-box {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  color: #fff;
  text-align: center;
  text-transform: uppercase;
}

.contact-box + .contact-box {
  border-top: 1px solid rgba(255, 255, 255, 0.3);
}

.number {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 700;
  white-space: nowrap;
}

@media (hover: hover) {
  .contact-box {
    user-select: none;
  }

  .contact-box:hover {
    background: #670013;
  }
}

@media (max-width: 800px) {
  .home {
    grid-template-columns: 1fr;
  }
  .contact-boxes {
    grid-template-rows: repeat(2, minmax(8rem, auto));
  }
  .updates {
    grid-template-columns: 1fr;
  }
  .callouts {
    border-right: 0;
    border-bottom: 1px solid var(--color-border);
  }
}
</style>
