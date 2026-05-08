import { defaultUser, recentlyPlayedDisplay, likedTracksDisplay } from './mock/user'
import { products } from './mock/products'
import { delay } from './helpers'

// Simulated auth state
let currentUser = null

export function login(email, password) {
  return delay(() => {
    // Mock: accept any non-empty credentials
    if (email && password) {
      currentUser = { ...defaultUser, email }
      return { success: true, user: currentUser }
    }
    return { success: false, error: 'Invalid credentials' }
  }, 500)
}

export function logout() {
  return delay(() => {
    currentUser = null
    return { success: true }
  })
}

export function getCurrentUser() {
  return delay(() => currentUser)
}

export function mockLogin() {
  // Auto-login for demo purposes
  currentUser = { ...defaultUser }
  return currentUser
}

export function getRecentlyPlayed() {
  return delay(() => recentlyPlayedDisplay)
}

export function getLikedTracks() {
  return delay(() => likedTracksDisplay)
}

export function getSavedProducts() {
  return delay(() => {
    if (!currentUser) return []
    return products.filter(p => currentUser.savedProducts.includes(p.id))
  })
}

export function toggleLikeTrack(trackId) {
  return delay(() => {
    if (!currentUser) return { success: false }
    const idx = currentUser.likedTracks.indexOf(trackId)
    if (idx > -1) {
      currentUser.likedTracks.splice(idx, 1)
    } else {
      currentUser.likedTracks.push(trackId)
    }
    return { success: true, liked: idx === -1 }
  })
}

export function saveProduct(productId) {
  return delay(() => {
    if (!currentUser) return { success: false }
    const idx = currentUser.savedProducts.indexOf(productId)
    if (idx > -1) {
      currentUser.savedProducts.splice(idx, 1)
    } else {
      currentUser.savedProducts.push(productId)
    }
    return { success: true, saved: idx === -1 }
  })
}
