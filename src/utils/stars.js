/**
 * Render star string for a given rating (0-5)
 * e.g. 3.7 → "★★★¾☆"
 */
export function renderStars(rate) {
  const full  = Math.floor(rate)
  const half  = rate - full >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty)
}
