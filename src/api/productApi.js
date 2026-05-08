import { products, featuredCollection } from './mock/products'
import { delay } from './helpers'

export function getProducts() {
  return delay(() => products)
}

export function getNewArrivals() {
  return delay(() => products.filter(p => p.category === 'new-arrivals'))
}

export function getVaultProducts() {
  return delay(() => products.filter(p => p.category === 'vault'))
}

export function getProductById(id) {
  return delay(() => products.find(p => p.id === id) || null)
}

export function getFeaturedCollection() {
  return delay(() => featuredCollection)
}
