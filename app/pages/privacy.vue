<script setup>
useHead({ title: 'Privacy policy' })
</script>

<template>
  <div class="page-container page-container--narrow cbe-legal">
    <h1 class="cbe-section-title">Privacy policy</h1>
    <p class="muted cbe-legal__lead">
      This is placeholder copy for the CBE Store demo. Replace with your organisation’s privacy policy before production use.
    </p>

    <section id="cookies" class="cbe-legal__section">
      <h2 class="cbe-legal__h2">Cookies</h2>
      <p class="muted">
        The application may use cookies and local storage for authentication tokens and preferences (for example, last visited store). See your
        deployment configuration for full details.
      </p>
    </section>

    <section class="cbe-legal__section">
      <h2 class="cbe-legal__h2">Data &amp; API</h2>
      <p class="muted">
        Customer and order data are processed through the configured backend APIs. This frontend does not store payment card data.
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
