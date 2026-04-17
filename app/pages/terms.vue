<script setup>
useHead({ title: 'Terms of use' })
</script>

<template>
  <div class="page-container page-container--narrow cbe-legal">
    <h1 class="cbe-section-title">Terms of use</h1>
    <p class="muted cbe-legal__lead">
      This is placeholder copy for the CBE Store demo. Replace with your organisation’s terms of service before production use.
    </p>

    <section class="cbe-legal__section">
      <h2 class="cbe-legal__h2">Use of the service</h2>
      <p class="muted">
        By using CBE Store you agree to comply with applicable laws and the policies of each merchant storefront you access. Individual stores may
        have additional terms at checkout.
      </p>
    </section>

    <section class="cbe-legal__section">
      <h2 class="cbe-legal__h2">Disclaimer</h2>
      <p class="muted">
        This interface is provided as-is for ecommerce integration with your API. Availability and features depend on your backend configuration.
      </p>
    </section>

    <p class="cbe-legal__back">
      <NuxtLink to="/">← Back to home</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.cbe-legal {
  padding-top: 2.5rem;
  padding-bottom: 4rem;
}

.cbe-legal__lead {
  margin: 0 0 2rem;
  line-height: 1.6;
}

.cbe-legal__section {
  margin-bottom: 1.75rem;
}

.cbe-legal__h2 {
  margin: 0 0 0.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  color: var(--cbe-purple-deep);
  letter-spacing: var(--letter-spacing);
}

.cbe-legal__section .muted {
  margin: 0;
  line-height: 1.6;
}

.cbe-legal__back {
  margin: 2.5rem 0 0;
  font-size: 0.9rem;
}
</style>
