import { tourDates } from './mock/tourDates'
import { delay } from './helpers'

export function getTourDates() {
  return delay(() => tourDates)
}
