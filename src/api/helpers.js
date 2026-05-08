// Utility: simulate network delay
export function delay(fn, ms = 200) {
  return new Promise(resolve => {
    setTimeout(() => resolve(fn()), ms)
  })
}
