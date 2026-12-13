<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import gilruthInvestigation from '../assets/Gilruth_fire_inv_evidence_0027.png'
import unitsOnGilruthScene from '../assets/units_on_gilruth_scene.png'
import { news, type NewsKey } from '../news'

const props = defineProps<{ article: NewsKey }>()
const story = computed(() => news.find(({ key }) => key === props.article))
</script>

<template>
  <article class="news-article">
    <img
      v-if="story"
      class="article-image"
      :src="story.image"
      :alt="$t(`news.articles.${article}.title`)"
    />
    <p class="eyebrow">{{ $t('news.latest') }}</p>
    <h1>{{ $t(`news.articles.${article}.title`) }}</h1>
    <p>{{ $t(`news.articles.${article}.summary`) }}</p>
    <p class="article-body">{{ $t(`news.articles.${article}.body`) }}</p>
    <section v-if="article === 'fireReport'" class="article-section">
      <h2>{{ $t('news.articles.fireReport.causeTitle') }}</h2>
      <p>{{ $t('news.articles.fireReport.cause1') }}</p>
      <p>{{ $t('news.articles.fireReport.cause2') }}</p>
      <img
        class="article-image"
        :src="gilruthInvestigation"
        alt="Fire investigation at Camilla Gilruth Avenue"
      />
      <h2>{{ $t('news.articles.fireReport.buildingSafetyTitle') }}</h2>
      <p>{{ $t('news.articles.fireReport.buildingSafetyIntro') }}</p>
      <ul>
        <li
          v-for="(deficiency, index) in $tm('news.articles.fireReport.deficiencies')"
          :key="index"
        >{{ deficiency }}</li>
      </ul>
      <p>{{ $t('news.articles.fireReport.buildingSafetyConclusion') }}</p>
      <img
        class="article-image"
        :src="unitsOnGilruthScene"
        alt="Fire service units at the Camilla Gilruth Avenue scene"
      />
      <h2>{{ $t('news.articles.fireReport.responseReviewTitle') }}</h2>
      <p>{{ $t('news.articles.fireReport.responseReview1') }}</p>
      <p>{{ $t('news.articles.fireReport.responseReview2') }}</p>
      <p>{{ $t('news.articles.fireReport.responseReview3') }}</p>
      <h2>{{ $t('news.articles.fireReport.recommendationsTitle') }}</h2>
      <p>{{ $t('news.articles.fireReport.recommendations1') }}</p>
      <p>{{ $t('news.articles.fireReport.recommendations2') }}</p>
      <p>{{ $t('news.articles.fireReport.reportConclusion') }}</p>
    </section>
    <RouterLink to="/">{{ $t('news.backHome') }}</RouterLink>
  </article>
</template>

<style scoped>
.news-article {
  max-width: 48rem;
}

.article-image {
  display: block;
  width: 100%;
  max-height: 32rem;
  margin-bottom: 1.5rem;
  object-fit: cover;
}

.eyebrow {
  font-weight: 700;
  text-transform: uppercase;
}

h1 {
  margin: 0.5rem 0 1.5rem;
  line-height: 1.2;
}

p {
  margin-bottom: 1rem;
}

.article-body {
  white-space: pre-line;
}

.article-section h2 {
  margin: 1.5rem 0 0.75rem;
}

.article-section li {
  margin-bottom: 0.5rem;
}
</style>
