<script setup>
definePageMeta({
  layout: 'auth',
  middleware: ['guest']
})

useHead({ title: 'Sign in' })

const route = useRoute()
const auth = useAuthStore()
const api = useApi()
const config = useRuntimeConfig()

const email = ref('')
const password = ref('')
const storeSubdomain = ref('')
const error = ref('')
const pending = ref(false)
const showPassword = ref(false)

const registered = computed(() => route.query.registered === '1')

onMounted(() => {
  try {
    storeSubdomain.value =
      localStorage.getItem('cbe_last_store') || (config.public.defaultSubdomain ? String(config.public.defaultSubdomain) : '')
  } catch {
    storeSubdomain.value = config.public.defaultSubdomain ? String(config.public.defaultSubdomain) : ''
  }
})

async function submit() {
  error.value = ''
  pending.value = true
  try {
    const sd = storeSubdomain.value.trim()
    if (sd) {
      try {
        localStorage.setItem('cbe_last_store', sd)
      } catch {
        /* ignore */
      }
    }

    await auth.login(api, { email: email.value, password: password.value })
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/account'
    await navigateTo(redirect)
  } catch (e) {
    error.value =
      e.response?.data?.status?.message ||
      e.response?.data?.message ||
      e.message ||
      'Sign in failed'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <div class="auth-page">
    <div class="auth-page__card">
      <Card :padded="false" class="cbe-login-card">
        <div class="cbe-login-head">
          <AuthBrandLogo />
        </div>

        <form class="cbe-login-form" @submit.prevent="submit">
          <p v-if="registered" class="success cbe-login-banner">Registration successful. You can sign in now.</p>
          <p v-if="error" class="error cbe-login-banner">{{ error }}</p>

          <input
            id="storeSubdomain"
            v-model="storeSubdomain"
            class="input input--auth cbe-login-input"
            type="text"
            autocomplete="off"
            placeholder="Store subdomain"
            aria-label="Store subdomain"
          />

          <input
            id="email"
            v-model="email"
            class="input input--auth cbe-login-input"
            type="email"
            autocomplete="username"
            placeholder="Email"
            aria-label="Email"
            required
          />

          <div class="cbe-login-password">
            <input
              id="password"
              v-model="password"
              class="input input--auth cbe-login-input cbe-login-password-input"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              placeholder="Password"
              aria-label="Password"
              required
            />
            <button
              type="button"
              class="cbe-login-eye"
              :aria-pressed="showPassword"
              :aria-label="showPassword ? 'Hide password' : 'Show password'"
              @click="showPassword = !showPassword"
            >
              <svg v-if="!showPassword" class="cbe-login-eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <svg v-else class="cbe-login-eye-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" aria-hidden="true">
                <path d="M3 3l18 18" />
                <path d="M10.6 10.6a3 3 0 0 0 4.75 4.75l-.7-.7M9.9 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a18.8 18.8 0 0 1-4.2 5.2M6.3 6.3A18.4 18.4 0 0 0 2 12s3.5 7 10 7a9.4 9.4 0 0 0 4.1-.9" />
              </svg>
            </button>
          </div>

          <p class="cbe-login-new">
            <NuxtLink to="/register" class="cbe-login-new-link">New Customer?</NuxtLink>
          </p>

          <button
            type="submit"
            class="cbe-login-signin"
            :disabled="pending"
          >
            {{ pending ? 'Signing in…' : 'Sign in' }}
          </button>
        </form>
      </Card>
    </div>
  </div>
</template>

<style scoped>
.cbe-login-card {
  padding: 2.5rem 2rem 2.5rem;
  border-radius: var(--radius-lg);
  box-shadow: 0 10px 40px rgba(15, 23, 42, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.95);
  background: #fff;
}

.cbe-login-head {
  text-align: center;
  margin-bottom: 2rem;
}

.cbe-login-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.cbe-login-banner {
  margin: 0;
  text-align: center;
  font-size: 0.88rem;
}

.cbe-login-input {
  width: 100%;
}

.cbe-login-password {
  position: relative;
  display: flex;
  align-items: center;
}

.cbe-login-password-input {
  padding-right: 3rem;
}

.cbe-login-eye {
  position: absolute;
  right: 0.35rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  border: none;
  border-radius: 10px;
  background: transparent;
  color: var(--cbe-muted);
  cursor: pointer;
  transition: color 0.2s, background 0.2s;
}

.cbe-login-eye:hover {
  color: var(--cbe-purple-mid);
  background: rgba(123, 31, 162, 0.06);
}

.cbe-login-eye-icon {
  width: 1.35rem;
  height: 1.35rem;
}

.cbe-login-new {
  margin: 0.25rem 0 0.35rem;
  text-align: center;
  font-size: 0.95rem;
  letter-spacing: var(--letter-spacing);
}

.cbe-login-new-link {
  color: var(--cbe-text);
  font-weight: 500;
  text-decoration: none;
}

.cbe-login-new-link:hover {
  color: var(--cbe-purple-deep);
  text-decoration: underline;
}

.cbe-login-signin {
  width: 100%;
  margin-top: 0.15rem;
  padding: 0.95rem 1.25rem;
  border: none;
  border-radius: 14px;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 1rem;
  letter-spacing: var(--letter-spacing);
  cursor: pointer;
  color: #fff;
  background: var(--cbe-purple-mid);
  box-shadow: 0 4px 16px rgba(90, 15, 107, 0.28);
  transition: background 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
}

.cbe-login-signin:hover:not(:disabled) {
  background: var(--cbe-purple-deep);
  box-shadow: 0 6px 20px rgba(90, 15, 107, 0.35);
}

.cbe-login-signin:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
