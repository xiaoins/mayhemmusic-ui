import { tracks, lyrics } from './mock/tracks'
import { delay } from './helpers'

export function getTracksByAlbum(albumId) {
  return delay(() => tracks.filter(t => t.albumId === albumId))
}

export function getTrackById(id) {
  return delay(() => tracks.find(t => t.id === id) || null)
}

export function getLyrics(trackId) {
  return delay(() => lyrics[trackId] || null)
}

export function getAllTracks() {
  return delay(() => tracks)
}
