import { watch } from 'vue'
import { createI18n } from 'vue-i18n'
import en from './locales/en.json'
import et from './locales/et.json'
import es from './locales/es.json'

const i18n = createI18n({
  legacy: false,
  locale: 'en',
  fallbackLocale: 'en',
  messages: { en, et, es },
})

watch(i18n.global.locale, (locale) => {
  document.documentElement.lang = locale
}, { immediate: true })

export default i18n
