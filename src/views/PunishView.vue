<script setup lang="ts">
import picardMeme from '../assets/Picard_meme.jpeg'
</script>

<template>
  <section class="punish">
    <h1>{{ $t('punish.title') }}</h1>
    <img
      class="punish-image"
      :src="picardMeme"
      :alt="$t('punish.imageAlt')"
    />
    <p>{{ $t('punish.text') }}</p>
  </section>
</template>

<style scoped>
.punish {
  max-width: 64rem;
  text-align: center;
}

.punish h1 {
  margin-bottom: 1.5rem;
  font-size: clamp(2.5rem, 7vw, 5rem);
  line-height: 1;
  text-transform: uppercase;
}

.punish-image {
  display: block;
  width: 100%;
  max-height: 35rem;
  margin: 0 auto 1.5rem;
  object-fit: contain;
}

.punish p {
  font-weight: 700;
}
</style>
