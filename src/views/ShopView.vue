<script setup>
import { ref, onMounted } from 'vue'
import { getNewArrivals, getFeaturedCollection } from '../api/productApi'

const products = ref([])
const featured = ref(null)
const loading = ref(true)

onMounted(async () => {
  const [items, feat] = await Promise.all([
    getNewArrivals(),
    getFeaturedCollection()
  ])
  products.value = items
  featured.value = feat
  loading.value = false
})
</script>

<template>
  <div class="flex min-h-screen">
    <!-- Sidebar -->
    <aside class="hidden md:flex flex-col gap-[8px] py-10 h-full w-64 fixed left-0 top-20 border-r border-[#e5e2e1]/10 bg-[#131313] z-40">
      <div class="px-8 mb-10">
        <div class="w-12 h-12 bg-[#e5e2e1]/10 flex items-center justify-center font-[Syne] text-[32px] font-bold text-[#e5e2e1] mb-2">G</div>
        <h3 class="font-[Syne] text-[20px] text-[#e5e2e1] leading-tight font-bold">Collections</h3>
        <p class="font-[Space_Mono] text-[10px] text-[#cfc4c5] uppercase">Lady Gaga Discography</p>
      </div>
      <nav class="flex flex-col">
        <router-link to="/" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] hover:translate-x-1 duration-300 transition-all flex items-center gap-4">
          <span class="material-symbols-outlined">grid_view</span>
          All Music
        </router-link>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] hover:translate-x-1 duration-300 transition-all flex items-center gap-4">
          <span class="material-symbols-outlined">album</span>
          Albums
        </a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] hover:translate-x-1 duration-300 transition-all flex items-center gap-4">
          <span class="material-symbols-outlined">audiotrack</span>
          Singles
        </a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] hover:translate-x-1 duration-300 transition-all flex items-center gap-4">
          <span class="material-symbols-outlined">library_music</span>
          EPs
        </a>
        <a href="#" class="font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] hover:translate-x-1 duration-300 transition-all flex items-center gap-4">
          <span class="material-symbols-outlined">movie</span>
          Soundtracks
        </a>
      </nav>
      <div class="mt-auto px-4 pb-10">
        <router-link to="/shop" class="w-full block text-center font-[Space_Mono] text-[12px] uppercase tracking-widest border border-[#e5e2e1] py-3 hover:bg-[#e5e2e1] hover:text-[#131313] transition-colors">Store</router-link>
        <a href="#" class="mt-6 font-[Space_Mono] text-[12px] uppercase tracking-widest text-[#cfc4c5] pl-4 py-3 hover:text-[#e5e2e1] flex items-center gap-4">
          <span class="material-symbols-outlined">settings</span>
          Settings
        </a>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 md:ml-64 px-8 md:px-16 py-32">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
        <!-- Left: Newsletter -->
        <section class="flex flex-col">
          <span class="font-[Space_Mono] text-[12px] uppercase tracking-[0.4em] text-[#cfc4c5] mb-6">Exclusive Access</span>
          <h1 class="font-[Syne] text-[84px] leading-none tracking-tight font-extrabold uppercase mb-8">
            Join The <br /> <span class="text-[#e5e2e1]">Mayhem</span>
          </h1>
          <p class="font-[Hanken_Grotesk] text-[18px] leading-[1.6] text-[#cfc4c5] max-w-lg mb-8">
            Be the first to receive updates on limited edition vinyl drops, tour dates, and exclusive behind-the-scenes content from the Haus of Gaga.
          </p>
          <form class="space-y-8 max-w-md" @submit.prevent>
            <div class="relative">
              <input type="email" placeholder="EMAIL ADDRESS" class="w-full bg-transparent border-b border-[#e5e2e1]/20 py-4 font-[Space_Mono] text-[12px] focus:outline-none focus:border-[#e5e2e1] transition-colors placeholder:text-[#cfc4c5]/50" />
            </div>
            <div class="flex items-center gap-4 mt-8">
              <button type="submit" class="bg-[#e5e2e1] text-[#131313] font-[Space_Mono] text-[12px] uppercase tracking-widest px-10 py-5 hover:bg-[#cfc4c5] transition-colors duration-200">
                Subscribe
              </button>
            </div>
          </form>
          <div class="mt-32 grid grid-cols-2 gap-8">
            <div class="border border-[#e5e2e1]/10 p-8 aspect-[4/5] flex flex-col justify-end bg-[#0e0e0e]">
              <div class="h-2 w-full bg-[#e5e2e1]/5 mb-4 overflow-hidden relative">
                <div class="absolute inset-0 bg-[#e5e2e1] w-1/3"></div>
              </div>
              <span class="font-[Space_Mono] text-[10px] text-[#cfc4c5] uppercase">Current Status</span>
              <span class="font-[Syne] text-[24px] text-[#e5e2e1] uppercase font-bold">Chaos Imminent</span>
            </div>
            <div class="aspect-[4/5] overflow-hidden">
              <img class="w-full h-full object-cover grayscale hover:scale-105 transition-transform duration-700" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC07UZCmuNEoZlz3AMk7D0CzQRaN7Pn5qgS9Ki4Sp26P7KOyIyl-hx42zxNR9qQk2aIQHQtY3cZvhtwJIapp9V0qqm8VJnu0vaUIKziCly2vxw2_bJbzYNIw-pvaq0xj4mBJqnoY_t4gXH-yLRfPLOD3HXi0b2zJdaVxFUTxom10FWYgPJdln-YQRumgtgMVyC7REbUgGDQ7KLOH6Ll05L8khmKbbjbDOqbo3--eNpI6DxntjUw_sTwxRWBL4d4VKucBfCbDUsnuFur" alt="Editorial" />
            </div>
          </div>
        </section>

        <!-- Right: Shop -->
        <section class="flex flex-col lg:pt-24">
          <div class="flex justify-between items-end mb-8">
            <h2 class="font-[Syne] text-[48px] leading-[1.1] tracking-tight font-bold uppercase">Shop New Arrivals</h2>
            <a href="#" class="font-[Space_Mono] text-[12px] uppercase border-b border-[#e5e2e1] pb-1">View All</a>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div v-for="product in products" :key="product.title" class="group cursor-pointer">
              <div class="aspect-square bg-[#20201f] mb-6 overflow-hidden relative">
                <img :src="product.img" :alt="product.title" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div v-if="product.badge" class="absolute top-4 right-4 bg-[#131313] text-[#e5e2e1] font-[Space_Mono] text-[10px] px-3 py-1 uppercase tracking-widest">
                  {{ product.badge }}
                </div>
              </div>
              <h4 class="font-[Space_Mono] text-[12px] uppercase text-[#e5e2e1]">{{ product.title }}</h4>
              <p class="font-[Space_Mono] text-[12px] text-[#cfc4c5] mt-2">{{ product.price }}</p>
            </div>
            <!-- Featured Collection Banner -->
            <div v-if="featured" class="md:col-span-2 group cursor-pointer mt-8">
              <div class="aspect-[16/9] bg-[#20201f] mb-6 overflow-hidden relative">
                <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" :src="featured.img" :alt="featured.title" />
                <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
                  <span class="font-[Space_Mono] text-[12px] text-[#e5e2e1] uppercase tracking-widest mb-2">{{ featured.season }}</span>
                  <h3 class="font-[Syne] text-[32px] uppercase text-[#e5e2e1] font-bold">{{ featured.title }}</h3>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  </div>

  <!-- FAB -->
  <div class="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-2">
    <button class="w-16 h-16 rounded-full bg-[#e5e2e1] text-[#131313] flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-transform">
      <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">shopping_cart</span>
    </button>
  </div>
</template>
