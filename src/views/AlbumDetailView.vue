<template>
  <div>
    <!-- Hero Section -->
    <section class="relative h-[500px] md:h-[700px] w-full flex items-end overflow-hidden">
      <img class="absolute inset-0 w-full h-full object-cover" alt="MAYHEM Album Hero" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAygQe2eJdBmU146HT6-TnZuIuG_giXpEQau2gyNFrFZYtqo8s8__T5u1Yh00Du8FnYj4Hz0Iq3bMVuMco3DmGETLuFQNhMTv5cTaq5cdz2YwlVAzy3ZIS56jnezb-7oGo4NMMSjxOYMYcl-CAOULQ1VZSQZHfl2yQswAEL8AlTNQ8VOUT8KK2YCPjghIh-M0jplksLCAfzUyB8Pqd5rFSi7DiLNryHi70bBeLSxHgSENHNN5DgZOEWQxeKuLiBOq1iAhDT1D_qfB9N"/>
      <div class="absolute inset-0 hero-gradient"></div>
      <div class="relative z-10 w-full px-4 md:px-margin-edge pb-gutter">
        <div class="max-w-container-max mx-auto">
          <p class="font-label-mono text-label-mono uppercase tracking-[0.4em] text-primary mb-4">New Album Release</p>
          <h2 class="font-display-lg text-display-lg text-on-surface uppercase mb-2">MAYHEM</h2>
          <p class="font-headline-md text-headline-md text-on-surface-variant mb-12">Lady Gaga</p>
          <div class="flex flex-wrap gap-4 md:gap-gutter">
            <button class="bg-on-surface text-background px-10 py-5 font-label-mono text-label-mono uppercase tracking-widest flex items-center gap-3 hover:bg-primary transition-colors">
              <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span> Listen Now
            </button>
            <button class="border border-on-surface text-on-surface px-10 py-5 font-label-mono text-label-mono uppercase tracking-widest hover:bg-on-surface hover:text-background transition-all">Buy Vinyl</button>
            <button class="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors">
              <span class="material-symbols-outlined">add_circle</span>
              <span class="font-label-mono text-label-mono uppercase">Save to Library</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- Tracklist Section -->
    <section class="px-4 md:px-margin-edge py-section-gap max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-12 gap-gutter">
      <div class="lg:col-span-8">
        <h3 class="font-headline-md text-headline-md mb-12 flex items-center justify-between border-b border-outline-variant pb-4">
          Tracklist
          <span class="font-label-mono text-label-mono text-on-surface-variant uppercase tracking-widest">12 Tracks • 44:12</span>
        </h3>
        <div class="space-y-unit">
          <div v-for="track in tracks" :key="track.id" class="group flex items-center py-6 px-4 hover:bg-surface-container-low transition-colors border-b border-on-surface/5 cursor-pointer" :class="{ 'bg-surface-container/50': track.id === playingTrackId }" @click="goToLyrics(track)">
            <span class="font-label-mono text-label-mono w-12 text-on-surface-variant">
              <span v-if="track.id === playingTrackId" class="material-symbols-outlined text-primary" style="font-variation-settings: 'FILL' 1;">volume_up</span>
              <span v-else>{{ track.number }}</span>
            </span>
            <div class="flex-1">
              <p class="font-headline-md text-body-lg" :class="track.id === playingTrackId ? 'text-primary' : 'text-on-surface'">{{ track.title }}</p>
              <p v-if="track.explicit" class="font-label-mono text-[10px] text-on-surface-variant uppercase mt-1">Explicit</p>
            </div>
            <div class="flex items-center gap-gutter">
              <span class="font-label-mono text-label-mono text-on-surface-variant">{{ track.duration }}</span>
              <span class="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">favorite</span>
              <span class="material-symbols-outlined opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">more_horiz</span>
            </div>
          </div>
        </div>
        <div class="mt-12 flex justify-center">
          <button class="font-label-mono text-label-mono uppercase tracking-widest border border-on-surface/20 px-12 py-4 hover:border-on-surface transition-colors flex items-center gap-4">
            <span class="material-symbols-outlined">expand_more</span> Load full tracklist
          </button>
        </div>
      </div>

      <!-- Sidebar Info -->
      <div class="lg:col-span-4 space-y-gutter">
        <div class="bg-surface-container-low p-gutter border border-on-surface/5">
          <h4 class="font-label-mono text-label-mono uppercase tracking-[0.2em] mb-6">About the Album</h4>
          <p class="text-on-surface-variant font-body-md leading-relaxed mb-6">
            MAYHEM marks a radical evolution in pop divinity. Produced in absolute isolation, this sonic manifesto explores the friction between chaotic digital noise and pristine orchestral vulnerability.
          </p>
          <div class="space-y-4 pt-6 border-t border-on-surface/10">
            <div class="flex justify-between">
              <span class="font-label-mono text-label-mono text-on-surface-variant uppercase">Release Date</span>
              <span class="font-label-mono text-label-mono uppercase">Oct 24, 2025</span>
            </div>
            <div class="flex justify-between">
              <span class="font-label-mono text-label-mono text-on-surface-variant uppercase">Label</span>
              <span class="font-label-mono text-label-mono uppercase">Interscope Records</span>
            </div>
            <div class="flex justify-between">
              <span class="font-label-mono text-label-mono text-on-surface-variant uppercase">Genre</span>
              <span class="font-label-mono text-label-mono uppercase">Avant-Pop</span>
            </div>
          </div>
        </div>
        <div class="bg-primary/5 p-gutter border border-primary/20">
          <h4 class="font-label-mono text-label-mono uppercase tracking-[0.2em] mb-6 text-primary">Collector's Edition</h4>
          <div class="flex items-center gap-gutter mb-6">
            <img class="w-24 h-24 object-cover" alt="Vinyl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqLJYjPR0X-CBcPUVB3hTwO6KE-xc7eMN75_Wby435ySp2ykJ-MZxZxIcaFVT4nPYwVe_Y38K6kiKR8wXA_eKyd25JMSq5gztx_tjhXf9dAmgFd_yf0T_GrtuJ8XC1w0QaLZ80Gf6qliRl33jDFAozFWptYvsZmtlabf_cTYuhz-zkxDL5EBgcVwNX7Y8jxX2gI9fmO3ajL7WuS8TpZV6LQbyucoPlE39hLCINiwRXCj0UcVoVlQMi_qr3xpDW5G2X6YzKpQzteetj"/>
            <div>
              <p class="font-headline-md text-body-lg text-on-surface">MAYHEM (Deluxe Vinyl)</p>
              <p class="font-label-mono text-label-mono text-on-surface-variant mt-1">$45.00</p>
            </div>
          </div>
          <button class="w-full bg-on-surface text-background font-label-mono text-label-mono uppercase py-4 hover:opacity-90 transition-opacity">Pre-Order Now</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAlbumById } from '../api/albumApi'
import { getTracksByAlbum } from '../api/trackApi'

const route = useRoute()
const router = useRouter()
const album = ref(null)
const tracks = ref([])
const loading = ref(true)
const playingTrackId = ref('mayhem-03')

async function loadData(albumId) {
  loading.value = true
  const id = albumId || 'mayhem'
  const [albumData, tracksData] = await Promise.all([
    getAlbumById(id),
    getTracksByAlbum(id)
  ])
  album.value = albumData
  tracks.value = tracksData
  loading.value = false
}

onMounted(() => loadData(route.params.id))
watch(() => route.params.id, (newId) => loadData(newId))

function goToLyrics(track) {
  if (track.hasLyrics) {
    router.push({ path: '/lyrics', query: { trackId: track.id } })
  }
}
</script>
