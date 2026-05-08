<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { getAlbums, getFeaturedAlbum } from '../api/albumApi'

const router = useRouter()
const albums = ref([])
const featured = ref(null)
const loading = ref(true)

onMounted(async () => {
  const [albumsData, featuredData] = await Promise.all([
    getAlbums(),
    getFeaturedAlbum()
  ])
  albums.value = albumsData
  featured.value = featuredData
  loading.value = false
})

function goToAlbum(album) {
  router.push(`/album/${album.id}`)
}
</script>

<template>
  <div class="flex min-h-screen">
    <!-- SideNavBar -->
    <aside class="hidden lg:flex bg-background text-on-background h-full w-64 fixed left-0 top-20 border-r border-on-surface/10 flex-col gap-unit py-10 z-40 overflow-y-auto hide-scrollbar">
      <div class="px-8 mb-10">
        <h3 class="font-headline-md text-headline-md text-on-surface mb-2">Collections</h3>
        <p class="font-label-mono text-label-mono text-on-surface-variant opacity-60">LADY GAGA DISCOGRAPHY</p>
      </div>
      <nav class="flex flex-col gap-4">
        <router-link to="/" class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface font-bold border-l-2 border-on-surface pl-8 hover:translate-x-1 transition-all duration-300">All Music</router-link>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">Albums</a>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">Singles</a>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">EPs</a>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">Soundtracks</a>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">Remixes</a>
        <a class="font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant pl-8 hover:text-on-surface hover:translate-x-1 transition-all duration-300" href="#">Extras</a>
      </nav>
      <div class="mt-auto px-8 pb-10">
        <a class="flex items-center gap-3 font-label-mono text-label-mono uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors mb-4" href="#">
          <span class="material-symbols-outlined">settings</span>
          Settings
        </a>
        <router-link to="/shop" class="block w-full text-center bg-surface-container-high border border-on-surface/20 text-on-surface font-label-mono text-label-mono uppercase py-4 tracking-widest hover:bg-on-surface hover:text-background transition-colors duration-300">Store</router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 lg:ml-64 px-4 md:px-margin-edge py-gutter">
      <!-- Hero Featured Moment -->
      <section v-if="featured" class="mb-section-gap flex flex-col items-center">
        <div class="w-full max-w-4xl aspect-square overflow-hidden group mb-gutter">
          <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" alt="MAYHEM Album Art" :src="featured.heroImage"/>
        </div>
        <div class="text-center">
          <span class="font-label-mono text-label-mono uppercase tracking-[0.4em] text-on-surface-variant">{{ featured.label }}</span>
          <h2 class="font-display-lg text-display-lg text-on-surface mt-4 mb-8">{{ featured.title }}</h2>
          <router-link :to="`/album/${featured.id}`" class="inline-block bg-on-surface text-background px-12 py-5 font-label-mono text-label-mono uppercase tracking-widest hover:bg-secondary hover:text-on-secondary transition-colors duration-300">Explore Album</router-link>
        </div>
      </section>

      <!-- Music Collection Grid -->
      <section>
        <div class="flex justify-between items-end mb-gutter">
          <h1 class="font-headline-lg text-headline-lg text-on-surface">Music collection</h1>
          <div class="flex gap-4">
            <button class="material-symbols-outlined p-2 border border-on-surface/10 hover:bg-surface-container-high">grid_view</button>
            <button class="material-symbols-outlined p-2 border border-on-surface/10 hover:bg-surface-container-high">view_list</button>
          </div>
        </div>
        <div v-if="loading" class="text-center py-20 text-on-surface-variant">Loading...</div>
        <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-gutter">
          <div v-for="album in albums" :key="album.id" class="group cursor-pointer" @click="goToAlbum(album)">
            <div class="aspect-square mb-6 overflow-hidden relative border border-on-surface/5">
              <img class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" :alt="album.title" :src="album.image"/>
            </div>
            <h3 class="font-headline-md text-2xl text-on-surface mb-3 group-hover:text-secondary transition-colors">{{ album.title }}</h3>
            <div class="flex gap-2">
              <span class="px-2 py-1 border border-on-surface/20 font-label-mono text-[10px] text-on-surface-variant">{{ album.year }}</span>
              <span class="px-2 py-1 border border-on-surface/20 font-label-mono text-[10px] text-on-surface-variant uppercase">{{ album.type }}</span>
            </div>
          </div>
        </div>
        <div class="mt-section-gap flex flex-col items-center gap-8">
          <p class="font-body-md text-on-surface-variant italic max-w-xl text-center opacity-70">
            Ich schleiban austa be clair es kumpent madre monstere, aus-be aus-can-be flaugen fräulein uske-be clair
          </p>
          <button class="flex flex-col items-center gap-4 group">
            <div class="w-12 h-12 rounded-full border border-on-surface/20 flex items-center justify-center group-hover:bg-on-surface group-hover:text-background transition-all">
              <span class="material-symbols-outlined group-hover:translate-y-1 transition-transform">expand_more</span>
            </div>
            <span class="font-label-mono text-label-mono uppercase tracking-[0.3em]">Load more</span>
          </button>
        </div>
      </section>
    </main>
  </div>
</template>
