export const terminalAchievements = {
  explorer: { name: 'Curious Explorer', icon: 'star' },
  scroll: { name: 'Keeper of the Scroll', icon: 'scroll' },
  fire: { name: 'Will of Fire', icon: 'fire' },
  chakra: { name: 'Chakra Master', icon: 'sphere' },
  ramen: { name: 'Ramen Break', icon: 'bowl' },
}

const storageKey = 'retro-terminal-achievements'

export function readAchievements() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(storageKey))
    if (Array.isArray(saved)) {
      return Object.keys(terminalAchievements).filter((key) => saved.includes(key))
    }
  } catch {
    // The terminal still works when storage is unavailable or contains invalid data.
  }
  return []
}

export function saveAchievements(unlocked) {
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(unlocked))
  } catch {
    // In-memory progress stays available until the page is closed.
  }
}
