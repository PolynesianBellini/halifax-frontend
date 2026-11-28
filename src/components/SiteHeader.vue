<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import logo from '../assets/FSNT_logo.png'

const { locale, t } = useI18n({ useScope: 'global' })
const languages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Español' },
  { code: 'et', name: 'Eesti' },
] as const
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

nav a.router-link-exact-active {
  font-weight: 600;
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
