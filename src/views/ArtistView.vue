<script setup>
import { ref, onMounted } from 'vue'
import { getAlbums } from '../api/albumApi'

const albums = ref([])
const loading = ref(true)

onMounted(async () => {
  albums.value = await getAlbums()
  loading.value = false
})
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="hidden md:flex bg-[#131313] text-[#e5e2e1] h-full w-64 fixed left-0 top-20 border-r border-[#e5e2e1]/10 flex-col gap-[8px] py-10 z-40 overflow-y-auto hide-scrollbar">
      <div class="px-8 mb-10">
        <h3 class="font-[Syne] text-[32px] leading-[1.2] font-bold text-[#e5e2e1] mb-2">Collections</h3>
        <p class="font-[Space_Mono] text-[12px] text-[#cfc4c5] opacity-60">LADY GAGA DISCOGRAPHY</p>
      </div>
      <nav class="flex flex-col gap-4">
        <router-link to="/artist" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#e5e2e1] font-bold border-l-2 border-[#e5e2e1] pl-8 hover:translate-x-1 transition-all duration-300">All Music</router-link>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">Albums</a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">Singles</a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">EPs</a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">Soundtracks</a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">Remixes</a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-8 hover:text-[#e5e2e1] hover:translate-x-1 transition-all duration-300">Extras</a>
      </nav>
      <div class="mt-auto px-8 pb-10">
        <a href="#" class="flex items-center gap-3 font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] hover:text-[#e5e2e1] transition-colors mb-4">
          <span class="material-symbols-outlined">settings</span>
          Settings
        </a>
        <router-link to="/shop" class="w-full block text-center bg-[#2a2a2a] border border-[#e5e2e1]/20 text-[#e5e2e1] font-[Space_Mono] text-[12px] uppercase py-4 tracking-widest hover:bg-[#e5e2e1] hover:text-[#131313] transition-colors duration-300">Store</router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 md:ml-64 px-8 md:px-16 py-8">
      <!-- Hero Featured -->
      <section class="mb-32 flex flex-col items-center">
        <div class="w-full max-w-4xl aspect-square overflow-hidden group mb-8" style="perspective: 1000px;">
          <img class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" style="transform-origin: bottom;" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa2-AJ4Q81yND0k4NDe5tbY0RZtP3TLUC7aGwKOqDZg1f6jTGSZrU7jugfrxqTjWBwhJe3qUT_ttwzjuqWHqduWYbpdHQU9T0HXoYpWTWo3kVjJdufzbxNCoAOucDxb6xRnRuIQt0lu9nygqsxtp55o2_a2WU-Kc3I_vTQTl6qefCisFNJnVmPh3PjqajozKYoT6DWAPT9WuGkzj8IYQajuWh_-0X7i8zD5p4rV7W2zPBVlgwS57QW01Dvxo32sm0yvUg6nReXFtwR" alt="MAYHEM Featured" />
        </div>
        <div class="text-center">
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-[0.4em] text-[#cfc4c5]">Latest Release</span>
          <h2 class="font-[Syne] text-[84px] leading-none tracking-tight font-extrabold text-[#e5e2e1] mt-4 mb-8">MAYHEM</h2>
          <router-link to="/album/mayhem" class="inline-block bg-[#e5e2e1] text-[#131313] px-12 py-5 font-[Space_Mono] text-[12px] uppercase tracking-widest hover:bg-[#ffb4a4] hover:text-[#630e00] transition-colors duration-300">Explore Album</router-link>
        </div>
      </section>

      <!-- Music Collection Grid -->
      <section>
        <div class="flex justify-between items-end mb-8">
          <h1 class="font-[Syne] text-[48px] leading-[1.1] tracking-tight font-bold text-[#e5e2e1]">Music collection</h1>
          <div class="flex gap-4">
            <button class="material-symbols-outlined p-2 border border-[#e5e2e1]/10 hover:bg-[#2a2a2a]">grid_view</button>
            <button class="material-symbols-outlined p-2 border border-[#e5e2e1]/10 hover:bg-[#2a2a2a]">view_list</button>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
          <div v-for="album in albums" :key="album.title" class="group cursor-pointer">
            <router-link :to="'/album/' + album.id">
              <div class="aspect-square mb-6 overflow-hidden relative border border-[#e5e2e1]/5">
                <img :src="album.img" :alt="album.title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
              </div>
              <h3 class="font-[Syne] text-2xl text-[#e5e2e1] mb-3 group-hover:text-[#ffb4a4] transition-colors font-bold">{{ album.title }}</h3>
              <div class="flex gap-2">
                <span class="px-2 py-1 border border-[#e5e2e1]/20 font-[Space_Mono] text-[10px] text-[#cfc4c5]">{{ album.year }}</span>
                <span class="px-2 py-1 border border-[#e5e2e1]/20 font-[Space_Mono] text-[10px] text-[#cfc4c5] uppercase">{{ album.type }}</span>
              </div>
            </router-link>
          </div>
        </div>

        <!-- Load More -->
        <div class="mt-32 flex flex-col items-center gap-8">
          <p class="font-[Hanken_Grotesk] text-[16px] text-[#cfc4c5] italic max-w-xl text-center opacity-70">
            Ich schleiban austa be clair es kumpent madre monstere, aus-be aus-can-be flaugen fräulein uske-be clair
          </p>
          <button class="flex flex-col items-center gap-4 group">
            <div class="w-12 h-12 rounded-full border border-[#e5e2e1]/20 flex items-center justify-center group-hover:bg-[#e5e2e1] group-hover:text-[#131313] transition-all">
              <span class="material-symbols-outlined group-hover:translate-y-1 transition-transform">expand_more</span>
            </div>
            <span class="font-[Space_Mono] text-[12px] uppercase tracking-[0.3em]">Load more</span>
          </button>
        </div>
      </section>
    </main>
  </div>

</template>
