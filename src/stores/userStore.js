import { reactive } from 'vue'
import { login as apiLogin, logout as apiLogout, mockLogin, toggleLikeTrack as apiToggleLike, saveProduct as apiSaveProduct } from '../api/userApi'

const state = reactive({
  user: null,
  isLoggedIn: false,
  loading: false
})

export function useUserStore() {
  async function login(email, password) {
    state.loading = true
    const result = await apiLogin(email, password)
    if (result.success) {
      state.user = result.user
      state.isLoggedIn = true
    }
    state.loading = false
    return result
  }

  async function logout() {
    await apiLogout()
    state.user = null
    state.isLoggedIn = false
  }

  function demoLogin() {
    state.user = mockLogin()
    state.isLoggedIn = true
  }

  async function toggleLikeTrack(trackId) {
    if (!state.isLoggedIn) return { success: false }
    return await apiToggleLike(trackId)
  }

  async function toggleSaveProduct(productId) {
    if (!state.isLoggedIn) return { success: false }
    return await apiSaveProduct(productId)
  }

  function isTrackLiked(trackId) {
    return state.user?.likedTracks?.includes(trackId) || false
  }

  function isProductSaved(productId) {
    return state.user?.savedProducts?.includes(productId) || false
  }

  return {
    state,
    login,
    logout,
    demoLogin,
    toggleLikeTrack,
    toggleSaveProduct,
    isTrackLiked,
    isProductSaved
  }
}
