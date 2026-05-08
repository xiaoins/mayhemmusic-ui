<template>
  <main class="flex-grow grid grid-cols-1 md:grid-cols-12 min-h-[calc(100vh-80px)]">
    <!-- Editorial Image Section -->
    <section class="hidden md:block md:col-span-6 relative overflow-hidden bg-surface-container-lowest">
      <img alt="MAYHEM Identity" class="absolute inset-0 w-full h-full object-cover grayscale opacity-80" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCw6zXgqKShayjYORvcSjlbfICNcJ01Xk4NoRDnWGOgFameqG1XPM0eM0jb2EX2YtA4K8Wo8x1dKfh8nNSsOkkdn4t9peuBlN19rM-6qF1bMZknFZuvw5wwtsaV6zfwFsHpq0hGqTJld5k1fFZXjT-0WIwx-G_Ll2E6esxZdXi_-pH1ENuXDyeJJB51jUqI_zD5dJ0gIbC7m5U4jRFlheAB_cfhH7DKadFY0V-QQj5cDqQlZmgcFV7BczErBu4qXvLKWeiDjndpcaSG"/>
      <div class="absolute inset-0 bg-gradient-to-r from-background/40 to-transparent"></div>
      <div class="absolute bottom-margin-edge left-margin-edge">
        <p class="font-label-mono text-label-mono uppercase tracking-[0.3em] text-on-surface opacity-50 mb-4">Volume 01 / Issue 04</p>
        <h2 class="font-display-lg text-[64px] leading-none tracking-tighter max-w-md">THE NOISE OF ELEGANCE.</h2>
      </div>
    </section>

    <!-- Authentication Form Section -->
    <section class="col-span-1 md:col-span-6 flex flex-col justify-center px-8 md:px-margin-edge py-section-gap">
      <div class="max-w-md w-full mx-auto">
        <header class="mb-12">
          <h1 class="font-headline-lg text-display-lg mb-2">JOIN THE MAYHEM</h1>
          <p class="font-body-lg text-on-surface-variant max-w-sm">Access exclusive releases, archival tour footage, and the digital inner circle.</p>
        </header>
        <form class="space-y-10" @submit.prevent="handleLogin">
          <div class="relative group">
            <label class="block font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant mb-2 group-focus-within:text-primary transition-colors" for="email">Email Address</label>
            <input v-model="email" class="w-full bg-transparent border-0 border-b border-on-surface/10 py-4 px-0 font-label-mono text-on-surface placeholder:text-on-surface/20 focus:ring-0 focus:border-primary transition-all" id="email" name="email" placeholder="YOUR@IDENTITY.COM" type="email"/>
          </div>
          <div class="relative group">
            <div class="flex justify-between items-center mb-2">
              <label class="block font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant group-focus-within:text-primary transition-colors" for="password">Password</label>
              <a class="font-label-mono text-[10px] uppercase tracking-widest text-on-surface/40 hover:text-primary transition-colors" href="#">Forgot Password?</a>
            </div>
            <input v-model="password" class="w-full bg-transparent border-0 border-b border-on-surface/10 py-4 px-0 font-label-mono text-on-surface placeholder:text-on-surface/20 focus:ring-0 focus:border-primary transition-all" id="password" name="password" placeholder="••••••••" type="password"/>
          </div>
          <div class="pt-6 space-y-6">
            <button class="w-full bg-on-surface text-background font-label-mono text-label-mono uppercase tracking-[0.2em] py-6 font-bold hover:bg-primary transition-all active:scale-[0.98] duration-200" type="submit" :disabled="loading">{{ loading ? 'SIGNING IN...' : 'SIGN IN' }}</button>
            <p v-if="error" class="text-error font-label-mono text-label-mono text-center">{{ error }}</p>
            <div class="relative flex items-center py-4">
              <div class="flex-grow border-t border-on-surface/10"></div>
              <span class="flex-shrink mx-4 font-label-mono text-[10px] text-on-surface/30 uppercase tracking-widest">or continue with</span>
              <div class="flex-grow border-t border-on-surface/10"></div>
            </div>
            <div class="grid grid-cols-2 gap-4">
              <button class="flex items-center justify-center gap-3 border border-on-surface/10 py-4 hover:bg-surface-container-low transition-colors active:scale-95" type="button">
                <span class="font-label-mono text-label-mono uppercase tracking-widest">Google</span>
              </button>
              <button class="flex items-center justify-center gap-3 border border-on-surface/10 py-4 hover:bg-surface-container-low transition-colors active:scale-95" type="button">
                <span class="font-label-mono text-label-mono uppercase tracking-widest">Apple</span>
              </button>
            </div>
          </div>
        </form>
        <footer class="mt-12 pt-12 border-t border-on-surface/10 text-center">
          <p class="font-label-mono text-label-mono text-on-surface/50">
            DON'T HAVE AN ACCOUNT? <a class="text-on-surface hover:text-primary transition-colors font-bold ml-2" href="#">SIGN UP</a>
          </p>
        </footer>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

const router = useRouter()
const { login } = useUserStore()

const email = ref('')
const password = ref('')
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  error.value = ''
  loading.value = true
  const result = await login(email.value, password.value)
  loading.value = false
  if (result.success) {
    router.push('/profile')
  } else {
    error.value = result.error || 'Login failed'
  }
}
</script>
