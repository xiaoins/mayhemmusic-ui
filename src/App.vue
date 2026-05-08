<template>
  <div class="font-body-md text-on-background selection:bg-secondary selection:text-on-secondary">
    <!-- TopNavBar -->
    <header class="bg-background/80 backdrop-blur-xl text-on-background sticky top-0 z-50 border-b border-on-surface/10 flex justify-between items-center h-20 px-4 md:px-margin-edge w-full">
      <router-link to="/" class="font-headline-lg text-headline-md font-bold tracking-tighter text-on-surface uppercase">MAYHEM</router-link>
      <nav class="hidden md:flex items-center gap-10">
        <router-link to="/shop" class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors" active-class="text-on-surface border-b border-on-surface">Shop</router-link>
        <router-link to="/" class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors" active-class="text-on-surface border-b border-on-surface">Music</router-link>
        <router-link to="/tour" class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors" active-class="text-on-surface border-b border-on-surface">Tour</router-link>
        <router-link to="/shop" class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors">Newsletter</router-link>
      </nav>
      <div class="flex items-center gap-6">
        <button class="hover:opacity-70 transition-opacity active:scale-95 duration-200">
          <span class="material-symbols-outlined">search</span>
        </button>
        <button class="hover:opacity-70 transition-opacity active:scale-95 duration-200">
          <span class="material-symbols-outlined">shopping_bag</span>
        </button>
        <router-link v-if="!userState.isLoggedIn" to="/login" class="hidden md:block font-label-mono text-label-mono uppercase tracking-widest bg-on-surface text-background px-6 py-2 transition-transform active:scale-95">Sign In</router-link>
        <router-link v-else to="/profile" class="hidden md:flex items-center gap-2 font-label-mono text-label-mono uppercase tracking-widest text-on-surface hover:text-primary transition-colors">
          <span class="material-symbols-outlined text-sm">person</span>
          {{ userState.user?.name }}
        </router-link>
        <button class="md:hidden material-symbols-outlined text-on-surface">menu</button>
      </div>
    </header>

    <router-view />

    <!-- Floating Audio Control -->
    <div class="fixed bottom-10 right-10 z-50 bg-[#131313]/50 backdrop-blur-xl border border-[#e5e2e1]/10 rounded-full p-2 flex items-center gap-4">
      <button class="w-12 h-12 rounded-full bg-[#e5e2e1] text-[#131313] flex items-center justify-center hover:scale-105 transition-transform">
        <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
      </button>
      <div class="flex items-center gap-1 pr-6">
        <div class="w-1 h-4 bg-[#e5e2e1]/20 rounded-full animate-pulse"></div>
        <div class="w-1 h-8 bg-[#e5e2e1]/40 rounded-full"></div>
        <div class="w-1 h-6 bg-[#e5e2e1]/60 rounded-full"></div>
        <div class="w-1 h-10 bg-[#e5e2e1] rounded-full"></div>
        <div class="w-1 h-4 bg-[#e5e2e1]/30 rounded-full"></div>
      </div>
    </div>

    <!-- Cookie Consent Banner -->
    <div v-if="showCookieBanner" class="fixed bottom-10 left-10 z-[60] bg-[#e5e2e1] text-[#131313] p-8 w-full max-w-sm border border-[#131313]">
      <p class="font-[Hanken_Grotesk] text-sm mb-6 leading-relaxed">
        We'd like to use cookies and similar technologies to personalize your experiences on our sites and to advertise on other sites. For more information and additional choices click Cookie Choices.
      </p>
      <div class="flex gap-4 mb-6">
        <button @click="acceptCookies" class="flex-1 bg-[#131313] text-[#e5e2e1] font-[Space_Mono] text-[10px] uppercase py-3 px-2 tracking-widest hover:opacity-80 transition-opacity">I understand</button>
        <button @click="openCookieChoices" class="flex-1 bg-[#131313] text-[#e5e2e1] font-[Space_Mono] text-[10px] uppercase py-3 px-2 tracking-widest hover:opacity-80 transition-opacity">Cookie Choices</button>
      </div>
      <a class="font-[Space_Mono] text-[10px] uppercase underline tracking-widest opacity-60 hover:opacity-100" href="#">Privacy Policy</a>
    </div>

    <!-- Footer -->
    <footer class="bg-background border-t border-on-surface/10 w-full mt-section-gap">
      <div class="flex flex-col md:flex-row justify-between items-center px-4 md:px-margin-edge py-gutter gap-gutter">
        <div class="font-headline-md text-headline-md text-on-surface uppercase font-bold tracking-tighter">MAYHEM</div>
        <div class="flex flex-wrap justify-center gap-8">
          <a class="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-on-surface transition-colors" href="#">Privacy Policy</a>
          <a class="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-on-surface transition-colors" href="#">Terms of Service</a>
          <a class="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-on-surface transition-colors" href="#">Do Not Sell My Info</a>
          <a class="font-label-mono text-label-mono uppercase text-on-surface-variant hover:text-on-surface transition-colors" href="#">Accessibility</a>
        </div>
        <div class="flex gap-6">
          <a class="text-on-surface-variant hover:text-primary transition-colors" href="#"><span class="material-symbols-outlined">public</span></a>
          <a class="text-on-surface-variant hover:text-primary transition-colors" href="#"><span class="material-symbols-outlined">video_library</span></a>
          <a class="text-on-surface-variant hover:text-primary transition-colors" href="#"><span class="material-symbols-outlined">music_note</span></a>
        </div>
      </div>
      <div class="px-4 md:px-margin-edge pb-gutter text-center md:text-left">
        <p class="font-body-md text-body-md text-on-surface-variant opacity-50 uppercase tracking-widest text-[10px]">© 2026 Interscope Records. All Rights Reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useUserStore } from './stores/userStore'

const { state: userState } = useUserStore()

// Cookie banner visibility
const showCookieBanner = ref(!localStorage.getItem('cookieConsent'))
function acceptCookies() {
  localStorage.setItem('cookieConsent', 'accepted')
  showCookieBanner.value = false
}
function openCookieChoices() {
  // placeholder for cookie settings
  localStorage.setItem('cookieConsent', 'custom')
  showCookieBanner.value = false
}
</script>
