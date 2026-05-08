<template>
  <div>
    <!-- Hero Header -->
    <section class="relative w-full h-[400px] md:h-[614px] overflow-hidden mb-section-gap">
      <div class="absolute inset-0 z-0">
        <img alt="Tour Visual" class="w-full h-full object-cover grayscale opacity-40 brightness-50" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAmdUzPBwceFQbFV4w2itg_IHFl9LeO-_AsrBKpygEdD-Y0-CB2zEDhsPK6CCnqkMZLWA47SJnsbFeiozmhN0oVdRiqvDeB3LrOx5oPzA6Xtaz1XJ5Nmcjgy4U3wtH6Az6Z37zvOGgzhjZChOh7LDMxkDu3zxxZ1zgQH56J-Dr8v0FukEcuE_IbQeMqvMSJWYusQESaRlJ3Kpzqyea8Ts1JC3yB2qcb5G-Ia_kbCIMqnHsJmYHQJbFLJ1FwHvGEzIfAFB_XU-MH_VEj"/>
        <div class="absolute inset-0 tour-gradient-overlay"></div>
      </div>
      <div class="relative z-10 h-full flex flex-col justify-end pb-12 px-4 md:px-margin-edge">
        <h1 class="font-display-lg text-6xl md:text-display-lg uppercase text-on-surface leading-none mb-4">Tour</h1>
        <p class="font-label-mono text-label-mono uppercase tracking-[0.4em] text-on-surface-variant">The Chaos & Kindness World Tour — 2026</p>
      </div>
    </section>

    <!-- Tour Dates Section -->
    <section class="max-w-container-max mx-auto px-4 md:px-margin-edge">
      <div class="flex flex-col gap-0 border-t border-on-surface/10">
        <div v-for="date in tourDates" :key="date.city" class="group flex flex-col md:flex-row items-center py-10 border-b border-on-surface/10 transition-all hover:bg-surface-container-low px-4">
          <div class="flex flex-col w-full md:w-32 mb-4 md:mb-0" :class="date.soldOut ? 'text-secondary' : ''">
            <span class="font-label-mono text-label-mono" :class="!date.soldOut ? 'text-on-surface-variant' : ''">{{ date.date }}</span>
            <span class="font-headline-md text-headline-md">2026</span>
          </div>
          <div class="flex flex-col flex-1 mb-6 md:mb-0 md:px-gutter">
            <h3 class="font-headline-md text-headline-md uppercase tracking-tight">{{ date.city }}</h3>
            <p class="font-body-lg text-body-lg text-on-surface-variant">{{ date.venue }}</p>
          </div>
          <div class="flex gap-4 md:gap-gutter w-full md:w-auto items-center">
            <span v-if="date.soldOut" class="font-label-mono text-label-mono uppercase text-secondary mr-4">Sold Out</span>
            <button v-if="!date.soldOut" class="flex-1 md:flex-none border border-on-surface text-on-surface px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest hover:bg-on-surface hover:text-background transition-colors">Tickets</button>
            <button class="flex-1 md:flex-none bg-on-surface text-background px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest hover:bg-secondary transition-colors">VIP Pack</button>
          </div>
        </div>
      </div>
      <div class="flex justify-center mt-gutter">
        <button class="group flex items-center gap-unit border border-on-surface/20 rounded-full px-8 py-4 font-label-mono text-label-mono uppercase tracking-widest hover:bg-on-surface/10 transition-all">
          <span class="material-symbols-outlined group-hover:rotate-180 transition-transform">expand_more</span> Load more
        </button>
      </div>
    </section>

    <!-- Newsletter Call to Action -->
    <section class="mt-section-gap py-section-gap border-t border-on-surface/10 px-4 md:px-margin-edge">
      <div class="max-w-xl mx-auto text-center">
        <h2 class="font-headline-lg text-headline-lg uppercase mb-gutter tracking-tight">Get Notifications</h2>
        <p class="font-body-lg text-body-lg text-on-surface-variant mb-10">Sign up to receive early access codes for upcoming North American and Asian tour legs.</p>
        <div class="relative">
          <input class="w-full bg-transparent border-0 border-b border-on-surface/20 focus:border-secondary focus:ring-0 font-label-mono text-label-mono py-4 text-center placeholder:text-on-surface-variant/50 uppercase" placeholder="ENTER YOUR EMAIL" type="email"/>
          <button class="mt-8 font-label-mono text-label-mono uppercase tracking-[0.2em] border border-on-surface px-12 py-4 hover:bg-on-surface hover:text-background transition-all">Subscribe</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getTourDates } from '../api/tourApi'

const tourDates = ref([])
const loading = ref(true)

onMounted(async () => {
  tourDates.value = await getTourDates()
  loading.value = false
})
</script>
