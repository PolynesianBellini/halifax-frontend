<script setup lang="ts">
import WelcomeItem from './WelcomeItem.vue'
import DocumentationIcon from './icons/IconDocumentation.vue'
import ToolingIcon from './icons/IconTooling.vue'
import EcosystemIcon from './icons/IconEcosystem.vue'
import CommunityIcon from './icons/IconCommunity.vue'
import SupportIcon from './icons/IconSupport.vue'

const openReadmeInEditor = () => fetch('/__open-in-editor?file=README.md')
</script>

<template>
  <WelcomeItem>
    <template #icon><DocumentationIcon /></template>
    <template #heading>{{ $t('home.documentationTitle') }}</template>
    <i18n-t keypath="home.documentation">
      <template #documentation>
        <a href="https://vuejs.org/" target="_blank" rel="noopener">{{ $t('home.documentationLink') }}</a>
      </template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon><ToolingIcon /></template>
    <template #heading>{{ $t('home.toolingTitle') }}</template>
    <i18n-t keypath="home.tooling">
      <template #vite><a href="https://vite.dev/guide/features.html" target="_blank" rel="noopener">Vite</a></template>
      <template #vscode><a href="https://code.visualstudio.com/" target="_blank" rel="noopener">VSCode</a></template>
      <template #vueOfficial><a href="https://github.com/vuejs/language-tools" target="_blank" rel="noopener">Vue - Official</a></template>
      <template #vitest><a href="https://vitest.dev/" target="_blank" rel="noopener">Vitest</a></template>
      <template #cypress><a href="https://www.cypress.io/" target="_blank" rel="noopener">Cypress</a></template>
      <template #playwright><a href="https://playwright.dev/" target="_blank" rel="noopener">Playwright</a></template>
    </i18n-t>
    <br />
    <i18n-t keypath="home.instructions">
      <template #readme><a href="javascript:void(0)" @click="openReadmeInEditor"><code>README.md</code></a></template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon><EcosystemIcon /></template>
    <template #heading>{{ $t('home.ecosystemTitle') }}</template>
    <i18n-t keypath="home.ecosystem">
      <template #pinia><a href="https://pinia.vuejs.org/" target="_blank" rel="noopener">Pinia</a></template>
      <template #router><a href="https://router.vuejs.org/" target="_blank" rel="noopener">Vue Router</a></template>
      <template #testUtils><a href="https://test-utils.vuejs.org/" target="_blank" rel="noopener">Vue Test Utils</a></template>
      <template #devtools><a href="https://github.com/vuejs/devtools" target="_blank" rel="noopener">Vue Dev Tools</a></template>
      <template #awesome><a href="https://github.com/vuejs/awesome-vue" target="_blank" rel="noopener">Awesome Vue</a></template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon><CommunityIcon /></template>
    <template #heading>{{ $t('home.communityTitle') }}</template>
    <i18n-t keypath="home.community">
      <template #vueLand><a href="https://chat.vuejs.org" target="_blank" rel="noopener">Vue Land</a></template>
      <template #stackoverflow><a href="https://stackoverflow.com/questions/tagged/vue.js" target="_blank" rel="noopener">StackOverflow</a></template>
      <template #bluesky><a href="https://bsky.app/profile/vuejs.org" target="_blank" rel="noopener">@vuejs.org</a></template>
      <template #x><a href="https://x.com/vuejs" target="_blank" rel="noopener">@vuejs</a></template>
    </i18n-t>
  </WelcomeItem>

  <WelcomeItem>
    <template #icon><SupportIcon /></template>
    <template #heading>{{ $t('home.supportTitle') }}</template>
    <i18n-t keypath="home.support">
      <template #sponsor><a href="https://vuejs.org/sponsor/" target="_blank" rel="noopener">{{ $t('home.sponsor') }}</a></template>
    </i18n-t>
  </WelcomeItem>
</template>
