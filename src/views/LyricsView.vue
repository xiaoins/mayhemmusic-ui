<template>
  <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter px-4 md:px-margin-edge py-section-gap max-w-container-max mx-auto items-start">
    <!-- Left: Image -->
    <div class="lg:col-span-5 sticky top-32">
      <div class="aspect-[3/4] bg-surface-container-highest overflow-hidden relative group">
        <img class="w-full h-full object-cover grayscale contrast-125 transition-transform duration-700 group-hover:scale-105" alt="ELECTRIC SIN" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC9ASyY0Rj6Tx7pZA_jHxXhjPKZ8aS6aBFjt0kCLHv1t5BqZveRKWcmo138V7NQCY9pMyJLt6nTU5rDVwTcZHucWXm9CfvWn7G4mZxjigN-E6W1qX5c8rtC_msr81Fdi6s2kN1exCg93J8dXlsBAN5Zgge1Q1AgVhFgU1KDmpiKaGlWmHZYJRH3itgq0HBtWBcZhHh4_dM2m2cSZWWz8n43yQD7SJPY0A7XyjiueBu9WLS9KY2mqBah4qaTYvF7CnohkPkN4Hw8qMXk"/>
        <div class="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>
        <div class="absolute bottom-8 left-8">
          <span class="font-label-mono text-label-mono uppercase tracking-widest bg-background/80 backdrop-blur-md px-3 py-1 border border-on-surface/10">TRACK 03</span>
        </div>
      </div>
      <div class="mt-8 grid grid-cols-2 gap-4">
        <div>
          <p class="font-label-mono text-[10px] uppercase text-on-surface-variant tracking-[0.2em] mb-1">Album</p>
          <p class="font-label-mono text-label-mono uppercase text-on-surface">MAYHEM (2026)</p>
        </div>
        <div>
          <p class="font-label-mono text-[10px] uppercase text-on-surface-variant tracking-[0.2em] mb-1">Duration</p>
          <p class="font-label-mono text-label-mono uppercase text-on-surface">03:22</p>
        </div>
        <div class="col-span-2 pt-4 border-t border-on-surface/10">
          <p class="font-label-mono text-[10px] uppercase text-on-surface-variant tracking-[0.2em] mb-2">Credits</p>
          <p class="font-body-md text-on-surface leading-relaxed">Written by Lady Gaga &amp; Michael Polansky<br/>Produced by Chaos, BloodPop® &amp; Burns</p>
        </div>
      </div>
    </div>

    <!-- Right: Lyrics -->
    <div class="lg:col-span-7 pt-4">
      <header class="mb-16">
        <h1 class="font-display-lg text-display-lg text-on-surface mb-4">{{ lyricsData?.title || 'Loading...' }}</h1>
        <div class="h-1 w-24 bg-primary mb-8"></div>
      </header>
      <div class="lyrics-container space-y-12">
        <section class="space-y-4">
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface-variant leading-tight">[Verse 1]</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">Neon static in the hall of mirrors</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">Your digital heartbeat is getting clearer</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">A synthetic breath on a cold glass screen</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">The purest high I've ever seen</p>
        </section>
        <section class="space-y-4 border-l-2 border-primary/20 pl-8">
          <p class="lyric-line font-label-mono text-label-mono uppercase text-primary mb-2">[Chorus]</p>
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Oh, it's an electric sin</p>
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Underneath your liquid skin</p>
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Wire my heart to the mainframe</p>
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Whisper my digital name</p>
        </section>
        <section class="space-y-4">
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface-variant leading-tight">[Verse 2]</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">Glitch in the system, a crack in the code</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">Watch as the binary stars explode</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">We are the ghosts in the cold machine</p>
          <p class="lyric-line font-headline-md text-[24px] lg:text-[32px] text-on-surface leading-tight">Living a life in the space between</p>
        </section>
        <section class="space-y-4 py-8 border-y border-on-surface/10">
          <p class="lyric-line font-label-mono text-label-mono uppercase text-on-surface-variant mb-2">[Bridge]</p>
          <p class="lyric-line font-headline-md text-[28px] font-light text-on-surface italic leading-tight text-center">Syncing... Loading... Fading...</p>
          <p class="lyric-line font-headline-md text-[28px] font-light text-on-surface italic leading-tight text-center">Into the electric nothingness</p>
        </section>
        <section class="space-y-4">
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Oh, it's an electric sin</p>
          <p class="lyric-line font-display-lg text-[32px] lg:text-[56px] text-on-surface leading-[0.9] font-extrabold italic uppercase tracking-tighter">Underneath your liquid skin</p>
        </section>
      </div>
      <!-- Next Track -->
      <div v-if="lyricsData?.nextTrack" class="mt-section-gap pt-gutter border-t border-on-surface/10">
        <h4 class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant mb-gutter">Next on {{ lyricsData.albumTitle }}</h4>
        <div class="flex items-center justify-between group cursor-pointer" @click="goToNextTrack">
          <div>
            <span class="font-label-mono text-[10px] text-primary">TRACK {{ lyricsData.nextTrack.number }}</span>
            <h5 class="font-headline-md text-on-surface group-hover:underline">{{ lyricsData.nextTrack.title }}</h5>
          </div>
          <span class="material-symbols-outlined text-4xl group-hover:translate-x-2 transition-transform">arrow_forward</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getLyrics } from '../api/trackApi'

const route = useRoute()
const router = useRouter()
const lyricsData = ref(null)
const loading = ref(true)

async function loadLyrics(trackId) {
  loading.value = true
  const id = trackId || 'mayhem-03'
  lyricsData.value = await getLyrics(id)
  loading.value = false
}

onMounted(() => loadLyrics(route.query.trackId))
watch(() => route.query.trackId, (newId) => {
  if (newId) loadLyrics(newId)
})

function goToNextTrack() {
  if (lyricsData.value?.nextTrack) {
    router.push({ path: '/lyrics', query: { trackId: lyricsData.value.nextTrack.id } })
  }
}
</script>
