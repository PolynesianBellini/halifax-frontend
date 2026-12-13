<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import defaultLogo from '../assets/FSNT_logo.png'
import estonianLogo from '../assets/FSNT_logo_ET.png'

const { locale, t } = useI18n({ useScope: 'global' })
const logo = computed(() => {
  if (locale.value === 'et') return estonianLogo
  return defaultLogo
})
const languages = [
  { code: 'en', name: 'English' },
  { code: 'et', name: 'Eesti' },
] as const
const notice =
  'NOT AN ACTUAL FIRE SERVICE PAGE **** NO ES UNA PÁGINA OFICIAL DEL SERVICIO DE BOMBEROS **** SEE EI OLE PÄRISELT EKSISTEERIV PÄÄSTETEENISTUS ****'
const otherLanguages = computed(() => languages.filter((language) => language.code !== locale.value))
</script>

<template>
  <header class="site-header">
    <div class="logo-area">
      <img class="logo" :src="logo" alt="FSNT logo" />
    </div>

    <nav :aria-label="t('navigation.label')">
      <div class="menu-links">
        <RouterLink to="/">{{ t('navigation.home') }}</RouterLink>
        <RouterLink to="/about">{{ t('navigation.about') }}</RouterLink>
        <RouterLink to="/contact">{{ t('navigation.contact') }}</RouterLink>
        <RouterLink to="/inspector">{{ t('navigation.inspectorVisit') }}</RouterLink>
      </div>
      <div class="language" role="group" :aria-label="t('navigation.language')">
        <button
          v-for="language in otherLanguages"
          :key="language.code"
          type="button"
          :lang="language.code"
          :aria-label="language.name"
          @click="locale = language.code"
        >{{ language.code.toUpperCase() }}</button>
      </div>
    </nav>

    <div class="ticker" role="note">
      <div class="ticker-track">
        <span v-for="n in 2" :key="n" :aria-hidden="n === 2 ? 'true' : undefined">{{ notice }}</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  margin-bottom: 3rem;
  background-color: #b00020;
}

.logo-area {
  padding: 1rem 2rem;
}

.logo {
  display: block;
  width: 400px;
  max-width: 100%;
  height: auto;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding: 0.75rem 2rem;
  background-color: #850018;
}

nav a,
nav button {
  color: #fff;
}

.language,
.menu-links {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

nav button {
  border: 0;
  padding: 3px;
  background: transparent;
  font: inherit;
  cursor: pointer;
  transition: 0.4s;
}

.ticker {
  overflow: hidden;
  background-color: #b00020;
  color: #fff;
  font-weight: 700;
  font-size: 0.85rem;
  white-space: nowrap;
}

.ticker-track {
  display: flex;
  width: max-content;
  animation: ticker-slide 30s linear infinite;
}

.ticker-track span {
  padding: 0.25rem 0.5rem;
  font-weight: 900;
}

@keyframes ticker-slide {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}

@media (hover: hover) {
  nav a:hover,
  nav button:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }
}

@media (max-width: 600px) {
  nav,
  .language,
  .menu-links {
    gap: 0.75rem;
  }
}
</style>
