<template>
  <div class="fsnt-contact-page">
    <h1>{{ $t('contact.title') }}</h1>
    <p>{{ $t('contact.intro') }}</p>

    <section class="emergency-contact">
      <h2>{{ $t('contact.emergencyTitle') }}</h2>
      <div class="alert-danger">
        <h3>{{ $t('contact.emergencyQuestion') }}</h3>
        <p>{{ $t('contact.emergencyWarning') }}</p>
        <div class="emergency-number">
          <span class="emergency-number-label">{{ $t('contact.emergencyNumber') }}</span>
          <a href="tel:000">000</a>
          <p>{{ $t('contact.availability') }}</p>
        </div>
      </div>
      <p>{{ $t('contact.generalEnquiries') }}</p>
      <p>
        <strong>{{ $t('contact.nonEmergencyNumbers') }}</strong><br />
        <a href="tel:111999">111 999</a> – {{ $t('contact.nonEmergencyEnquiries') }}
      </p>
    </section>

    <section>
      <h2>{{ $t('contact.generalTitle') }}</h2>
      <p>{{ $t('contact.generalDescription') }}</p>
      <p>
        <strong>{{ $t('contact.generalOffice') }}</strong><br />
        {{ $t('contact.telephone') }} <a href="tel:+15550101001">+1 (555) 010-1001</a><br />
        {{ $t('contact.email') }}
        <a href="mailto:info@nt_fire_service.com">info@nt_fire_service.com</a>
      </p>
    </section>

    <section>
      <h2>{{ $t('contact.preventionTitle') }}</h2>
      <p>{{ $t('contact.preventionDescription') }}</p>
      <p>{{ $t('contact.bureauContact') }}</p>
      <ul>
        <li>{{ $t('contact.prevention1') }}</li>
        <li>{{ $t('contact.prevention2') }}</li>
        <li>{{ $t('contact.prevention3') }}</li>
        <li>{{ $t('contact.prevention4') }}</li>
        <li>{{ $t('contact.prevention5') }}</li>
      </ul>
      <p>
        <strong>{{ $t('contact.preventionTitle') }}</strong><br />
        {{ $t('contact.telephone') }} <a href="tel:+15550101020">+1 (555) 010-1020</a><br />
        {{ $t('contact.email') }}
        <a href="mailto:prevention@nt_fire_service.com">prevention@nt_fire_service.com</a>
      </p>
    </section>

    <section>
      <h2>{{ $t('contact.recruitmentTitle') }}</h2>
      <p>{{ $t('contact.recruitment1') }}</p>
      <p>{{ $t('contact.recruitment2') }}</p>
      <p>
        <strong>{{ $t('contact.recruitmentTitle') }}</strong><br />
        {{ $t('contact.telephone') }} <a href="tel:+15550101040">+1 (555) 010-1040</a><br />
        {{ $t('contact.email') }}
        <a href="mailto:recruitment@nt_fire_service.com">recruitment@nt_fire_service.com</a>
      </p>
    </section>

    <section>
      <h2>{{ $t('contact.mediaTitle') }}</h2>
      <p>{{ $t('contact.media1') }}</p>
      <p>{{ $t('contact.media2') }}</p>
      <ul>
        <li>{{ $t('contact.mediaItem1') }}</li>
        <li>{{ $t('contact.mediaItem2') }}</li>
        <li>{{ $t('contact.mediaItem3') }}</li>
        <li>{{ $t('contact.mediaItem4') }}</li>
        <li>{{ $t('contact.mediaItem5') }}</li>
        <li>{{ $t('contact.mediaItem6') }}</li>
      </ul>
      <p>
        <strong>{{ $t('contact.publicRelations') }}</strong><br />
        {{ $t('contact.telephone') }} <a href="tel:+15550101060">+1 (555) 010-1060</a><br />
        {{ $t('contact.email') }}
        <a href="mailto:media@nt_fire_service.com">media@nt_fire_service.com</a>
      </p>
      <p>{{ $t('contact.mediaUrgent') }}</p>
    </section>

    <section class="contact-notice">
      <h2>{{ $t('contact.noticeTitle') }}</h2>
      <i18n-t keypath="contact.notice" tag="p">
        <template #number><strong>000</strong></template>
      </i18n-t>
    </section>
  </div>
</template>

<style scoped>
.emergency-contact > p strong {
  font-weight: 700;
}

.alert-danger {
  margin-bottom: 1rem;
  padding: 1rem;
  border: 1px solid #f5c2c7;
  border-radius: 0.375rem;
  background-color: #f8d7da;
  color: #842029;
}

.alert-danger h3 {
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
  font-weight: 700;
}

.alert-danger > p {
  margin-bottom: 0.75rem;
}

.emergency-number {
  text-align: center;
}

.emergency-number-label {
  display: block;
  font-size: 1.25rem;
  font-weight: 700;
}

.emergency-number a {
  display: inline-block;
  font-size: 2rem;
  font-weight: 700;
  line-height: 1.2;
}

.emergency-number p {
  margin-top: 0.25rem;
}
</style>
