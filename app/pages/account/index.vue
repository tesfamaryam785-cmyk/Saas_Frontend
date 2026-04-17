<script setup>
definePageMeta({
  middleware: ['auth']
})

useHead({ title: 'Account' })

const api = useApi()
const auth = useAuthStore()

const form = reactive({
  firstName: '',
  lastName: '',
  fullName: '',
  email: '',
  password: '',
  address: '',
  phoneNumber: ''
})

const detail = ref(null)
const loading = ref(true)
const saving = ref(false)
const error = ref('')
const success = ref('')

async function load() {
  loading.value = true
  error.value = ''
  try {
    const me = await auth.fetchMe(api)
    form.firstName = me.firstName || ''
    form.lastName = me.lastName || ''
    form.fullName = me.fullName || ''
    form.email = me.email || ''
    form.password = ''
    form.address = me.address || ''
    form.phoneNumber = me.phoneNumber || ''
    try {
      const { data } = await api.get('/api/customers/customerDetail')
      detail.value = data
    } catch {
      detail.value = null
    }
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Failed to load profile'
  } finally {
    loading.value = false
  }
}

onMounted(load)

async function save() {
  saving.value = true
  error.value = ''
  success.value = ''
  try {
    const body = {
      firstName: form.firstName,
      lastName: form.lastName,
      fullName: form.fullName,
      email: form.email,
      address: form.address,
      phoneNumber: form.phoneNumber
    }
    if (form.password) body.password = form.password
    await api.patch('/api/customers/me', body)
    form.password = ''
    await auth.fetchMe(api)
    success.value = 'Profile updated.'
  } catch (e) {
    error.value = e.response?.data?.message || e.message || 'Update failed'
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <div class="page-container page-container--narrow">
    <h1 class="cbe-page-title">Your profile</h1>
    <p v-if="loading" class="muted">Loading…</p>
    <template v-else>
      <Card>
        <form style="display: flex; flex-direction: column; gap: 1rem" @submit.prevent="save">
          <p v-if="error" class="error">{{ error }}</p>
          <p v-if="success" class="success">{{ success }}</p>

          <div v-if="detail?.customerBankId" class="muted" style="font-size: 0.9rem">
            Customer bank ID: {{ detail.customerBankId }}
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem">
            <div>
              <label class="label" for="firstName">First name</label>
              <input id="firstName" v-model="form.firstName" class="input" />
            </div>
            <div>
              <label class="label" for="lastName">Last name</label>
              <input id="lastName" v-model="form.lastName" class="input" />
            </div>
          </div>
          <div>
            <label class="label" for="fullName">Full name</label>
            <input id="fullName" v-model="form.fullName" class="input" />
          </div>
          <div>
            <label class="label" for="email">Email</label>
            <input id="email" v-model="form.email" class="input" type="email" />
          </div>
          <div>
            <label class="label" for="phone">Phone</label>
            <input id="phone" v-model="form.phoneNumber" class="input" type="tel" />
          </div>
          <div>
            <label class="label" for="address">Address</label>
            <textarea id="address" v-model="form.address" class="input" rows="3" style="resize: vertical" />
          </div>
          <div>
            <label class="label" for="password">New password (optional)</label>
            <input id="password" v-model="form.password" class="input" type="password" autocomplete="new-password" />
          </div>
          <ButtonPrimary type="submit" :disabled="saving">{{ saving ? 'Saving…' : 'Save changes' }}</ButtonPrimary>
        </form>
      </Card>
    </template>
  </div>
</template>
