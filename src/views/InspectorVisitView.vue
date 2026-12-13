<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import safetyInspector from '../assets/safety_inspector.png'

const router = useRouter()
const fullName = ref('')
const address = ref('')
const telephone = ref('')
const email = ref('')
const reason = ref('')

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const telephonePattern = /^\+?[0-9 ().-]{7,}$/

const isFormValid = computed(() =>
  fullName.value.trim().length > 0 &&
  address.value.trim().length > 0 &&
  telephonePattern.test(telephone.value.trim()) &&
  emailPattern.test(email.value.trim()) &&
  reason.value.length > 0
)

function submitRequest() {
  if (isFormValid.value) {
    router.push('/punish')
  }
}
</script>

<template>
  <section class="inspector-visit">
    <h1>{{ $t('inspector.title') }}</h1>
    <img
      class="inspector-image"
      :src="safetyInspector"
      :alt="$t('inspector.imageAlt')"
    />
    <p>{{ $t('inspector.description') }}</p>

    <h2>{{ $t('inspector.requestTitle') }}</h2>
    <form class="visit-request" @submit.prevent="submitRequest">
      <div class="form-field">
        <label for="full-name">{{ $t('inspector.fullName') }}</label>
        <input id="full-name" v-model="fullName" name="fullName" type="text" autocomplete="name" required />
      </div>

      <div class="form-field">
        <label for="address">{{ $t('inspector.address') }}</label>
        <input id="address" v-model="address" name="address" type="text" autocomplete="street-address" required />
      </div>

      <div class="form-field">
        <label for="telephone">{{ $t('inspector.telephone') }}</label>
        <input id="telephone" v-model="telephone" name="telephone" type="tel" autocomplete="tel" minlength="7" required />
      </div>

      <div class="form-field">
        <label for="email">{{ $t('inspector.email') }}</label>
        <input id="email" v-model="email" name="email" type="email" autocomplete="email" required />
      </div>

      <fieldset>
        <legend>{{ $t('inspector.reasonsTitle') }}</legend>
        <label><input v-model="reason" type="radio" name="reason" value="new-building" required /> {{ $t('inspector.reasonNewBuilding') }}</label>
        <label><input v-model="reason" type="radio" name="reason" value="initial-visit" /> {{ $t('inspector.reasonInitialVisit') }}</label>
        <label><input v-model="reason" type="radio" name="reason" value="preventive-safety" /> {{ $t('inspector.reasonPreventive') }}</label>
        <label><input v-model="reason" type="radio" name="reason" value="follow-up" /> {{ $t('inspector.reasonFollowUp') }}</label>
        <label><input v-model="reason" type="radio" name="reason" value="major-repairs" /> {{ $t('inspector.reasonMajorRepairs') }}</label>
        <label><input v-model="reason" type="radio" name="reason" value="other" /> {{ $t('inspector.reasonOther') }}</label>
      </fieldset>

      <p class="other-notice">
        {{ $t('inspector.otherNotice') }}
        <a href="mailto:safety_inspector@nt_fire_service.com">safety_inspector@nt_fire_service.com</a>.
      </p>

      <button type="submit" :disabled="!isFormValid">{{ $t('inspector.submit') }}</button>
    </form>
  </section>
</template>

<style scoped>
.inspector-visit {
  max-width: 48rem;
}

.inspector-image {
  display: block;
  width: 100%;
  margin: 1.5rem 0;
  object-fit: cover;
}

.inspector-visit h2 {
  margin-top: 2.5rem;
}

.visit-request {
  display: grid;
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.form-field {
  display: grid;
  gap: 0.35rem;
}

.form-field input {
  width: 100%;
  box-sizing: border-box;
  padding: 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 0.25rem;
  font: inherit;
}

fieldset {
  display: grid;
  gap: 0.65rem;
  border: 0;
  padding: 0;
}

legend {
  margin-bottom: 0.75rem;
  font-weight: 700;
}

fieldset label {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
}

fieldset input {
  margin-top: 0.2rem;
}

.other-notice {
  margin: 0;
}

.visit-request button {
  justify-self: start;
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 0.25rem;
  background: #b00020;
  color: #fff;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.visit-request button:disabled {
  background: #777;
  cursor: not-allowed;
  opacity: 0.65;
}
</style>
