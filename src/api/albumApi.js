import { albums, featuredAlbum } from './mock/albums'
import { delay } from './helpers'

export function getAlbums() {
  return delay(() => albums)
}

export function getAlbumById(id) {
  return delay(() => albums.find(a => a.id === id) || null)
}

export function getFeaturedAlbum() {
  return delay(() => featuredAlbum)
}
