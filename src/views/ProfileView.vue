<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { getRecentlyPlayed, getLikedTracks, getSavedProducts } from '../api/userApi'

const router = useRouter()
const { state: userState, demoLogin } = useUserStore()

const recentlyPlayed = ref([])
const likedTracks = ref([])
const products = ref([])
const loading = ref(true)

onMounted(async () => {
  // Auto-login for demo if not logged in
  if (!userState.isLoggedIn) {
    demoLogin()
  }
  const [recent, liked, saved] = await Promise.all([
    getRecentlyPlayed(),
    getLikedTracks(),
    getSavedProducts()
  ])
  recentlyPlayed.value = recent
  likedTracks.value = liked
  products.value = saved
  loading.value = false
})

const user = ref(null)
import { watch } from 'vue'
watch(() => userState.user, (u) => { user.value = u }, { immediate: true })
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="hidden lg:flex flex-col gap-[8px] py-10 bg-[#131313] text-[#e5e2e1] h-full w-64 fixed left-0 top-20 border-r border-[#e5e2e1]/10 z-40">
      <div class="px-8 mb-10">
        <h3 class="font-[Syne] text-[32px] leading-[1.2] font-bold text-[#e5e2e1]">Collections</h3>
        <p class="font-[Space_Mono] text-[10px] uppercase text-[#cfc4c5] tracking-widest">Lady Gaga Discography</p>
      </div>
      <nav class="flex flex-col gap-2">
        <router-link to="/" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">grid_view</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">All Music</span>
        </router-link>
        <a href="#" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">album</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">Albums</span>
        </a>
        <a href="#" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">audiotrack</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">Singles</span>
        </a>
        <a href="#" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">library_music</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">EPs</span>
        </a>
        <a href="#" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">movie</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">Soundtracks</span>
        </a>
      </nav>
      <div class="mt-auto px-4 pb-20">
        <a href="#" class="text-[#cfc4c5] pl-4 hover:text-[#e5e2e1] transition-all flex items-center gap-3 py-3 hover:bg-[#1c1b1b] duration-300">
          <span class="material-symbols-outlined">settings</span>
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-widest">Settings</span>
        </a>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 lg:ml-64 w-full">
      <!-- Profile Hero -->
      <section class="px-8 md:px-16 pt-8 md:pt-16">
        <div class="flex flex-col md:flex-row items-end gap-8 mb-32">
          <div class="relative group">
            <div class="w-48 h-48 md:w-64 md:h-64 overflow-hidden border border-[#e5e2e1]/20">
              <img :src="user.avatar" :alt="user.name" class="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110" />
            </div>
            <div class="absolute -bottom-4 -right-4 bg-[#c6c6c6] text-[#303030] p-3">
              <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">verified</span>
            </div>
          </div>
          <div class="flex-1">
            <span class="font-[Space_Mono] text-[12px] uppercase tracking-[0.3em] text-[#cfc4c5] block mb-2">Member Since {{ user.memberSince }}</span>
            <h1 class="font-[Syne] text-[48px] md:text-[84px] leading-none tracking-tight font-extrabold uppercase mb-4">{{ user.name }}</h1>
            <div class="flex gap-8">
              <div class="flex flex-col">
                <span class="font-[Syne] text-[32px] leading-[1.2] font-bold">{{ user.rank }}</span>
                <span class="font-[Space_Mono] text-[12px] uppercase text-[#cfc4c5]">Inner Circle Rank</span>
              </div>
              <div class="flex flex-col">
                <span class="font-[Syne] text-[32px] leading-[1.2] font-bold">{{ user.concerts }}</span>
                <span class="font-[Space_Mono] text-[12px] uppercase text-[#cfc4c5]">Concerts Attended</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Recently Played -->
      <section class="mb-32">
        <div class="px-8 md:px-16 flex justify-between items-end mb-10">
          <h2 class="font-[Syne] text-[48px] leading-[1.1] tracking-tight font-bold uppercase">Recently Played</h2>
          <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] hover:text-[#e5e2e1] transition-colors border-b border-[#cfc4c5]/30 pb-1">View All</a>
        </div>
        <div class="flex overflow-x-auto hide-scrollbar gap-8 px-8 md:px-16 pb-8">
          <div v-for="item in recentlyPlayed" :key="item.title" class="min-w-[300px] group cursor-pointer">
            <div class="aspect-square bg-[#20201f] overflow-hidden mb-4 relative">
              <img :src="item.img" :alt="item.title" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span class="material-symbols-outlined text-white text-6xl">play_circle</span>
              </div>
            </div>
            <h3 class="font-[Syne] text-[20px] uppercase font-bold">{{ item.title }}</h3>
            <p class="font-[Space_Mono] text-[12px] uppercase text-[#cfc4c5]">{{ item.type }} • {{ item.year }}</p>
          </div>
        </div>
      </section>

      <!-- Liked Tracks Bento -->
      <section class="px-8 md:px-16 mb-32">
        <div class="mb-10">
          <h2 class="font-[Syne] text-[48px] leading-[1.1] tracking-tight font-bold uppercase">Liked Tracks</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-12 gap-8">
          <!-- Featured -->
          <div class="md:col-span-7 bg-[#1c1b1b] border border-[#e5e2e1]/5 p-8 flex flex-col justify-between group cursor-pointer">
            <div class="flex justify-between items-start">
              <div>
                <span class="font-[Space_Mono] text-[12px] uppercase text-[#ffb4a4] tracking-widest mb-4 block">Most Played</span>
                <h3 class="font-[Syne] text-[48px] leading-tight uppercase mb-2 group-hover:text-[#c6c6c6] transition-colors font-extrabold">Obsidian Sky</h3>
                <p class="font-[Syne] text-[24px] uppercase text-[#cfc4c5] font-bold">Lady Gaga ft. Bloodpop</p>
              </div>
              <span class="material-symbols-outlined text-4xl" style="font-variation-settings: 'FILL' 1;">favorite</span>
            </div>
            <div class="mt-12 h-64 overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC25U13OeZj9J9jr4NIjEDs3DcKtUhtDCgEbIdXubuxPhHuyyYHveAp9cWFIQuJDMWQpPh8XeG9ksHh34lncRD3MerVJsPy8EV95k0VOKll1NBqQ3TDxPppxIaH8XOlo7WeAUeZsDdJkmE2xawAYELm3_mGucMELIPQGmCuJH8O5sH6LuLkqPXMYYwYBcaVSy42iCSr9Wo7Odfru4_w4VS2Oy2tk2uD_bF4m0yYXzn5EpLIhNsrNQL22QFQ-3UPQ8NRQQPdi8v7DtAL" alt="Track Art" class="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700" />
            </div>
          </div>
          <!-- Track List -->
          <div class="md:col-span-5 flex flex-col gap-[8px]">
            <div v-for="track in likedTracks" :key="track.num" class="flex items-center gap-4 py-4 border-b border-[#e5e2e1]/10 hover:bg-[#20201f] transition-colors px-4 group">
              <span class="font-[Space_Mono] text-[#cfc4c5]">{{ track.num }}</span>
              <div class="w-12 h-12 bg-[#353535] flex-shrink-0">
                <img :src="track.img" :alt="track.title" class="w-full h-full object-cover" />
              </div>
              <div class="flex-1">
                <h4 class="font-[Space_Mono] text-[14px] uppercase group-hover:text-[#c6c6c6] transition-colors">{{ track.title }}</h4>
                <p class="text-[10px] uppercase text-[#cfc4c5]">{{ track.album }}</p>
              </div>
              <span class="material-symbols-outlined text-[#cfc4c5]">more_vert</span>
            </div>
          </div>
        </div>
      </section>

      <!-- Inner Circle Vault -->
      <section class="px-8 md:px-16 mb-32">
        <div class="flex justify-between items-end mb-10">
          <div>
            <h2 class="font-[Syne] text-[48px] leading-[1.1] tracking-tight font-bold uppercase">Inner Circle Vault</h2>
            <p class="font-[Space_Mono] text-[12px] uppercase text-[#cfc4c5] mt-2">Saved from Shop</p>
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div v-for="product in products" :key="product.title" class="group">
            <div class="aspect-[3/4] bg-[#1c1b1b] mb-6 overflow-hidden relative">
              <img :src="product.img" :alt="product.title" class="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105" />
              <div v-if="product.badge" class="absolute top-4 right-4 bg-[#c6c6c6] text-[#303030] px-3 py-1 font-[Space_Mono] text-[10px] uppercase">{{ product.badge }}</div>
            </div>
            <h3 class="font-[Space_Mono] text-[14px] uppercase tracking-widest">{{ product.title }}</h3>
            <p class="font-[Syne] text-[18px] uppercase font-bold">{{ product.price }}</p>
            <button class="mt-4 w-full border border-[#e5e2e1]/20 py-3 font-[Space_Mono] text-[10px] uppercase tracking-widest hover:bg-[#e5e2e1] hover:text-[#131313] transition-colors">Add to Bag</button>
          </div>
        </div>
      </section>
    </main>
  </div>

  <!-- Background Decoration -->
  <div class="fixed inset-0 pointer-events-none -z-10 opacity-20">
    <div class="absolute top-0 right-0 w-[800px] h-[800px] bg-[#ffb4a4]/10 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
    <div class="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#c6c6c6]/5 blur-[120px] rounded-full translate-y-1/3 -translate-x-1/4"></div>
  </div>
</template>
