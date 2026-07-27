declare global {
  interface Window {
    __spawnGroundCrack?: (pos: { x: number; z: number }) => void
  }
}

export function spawnGroundCrack(x: number, z: number) {
  window.__spawnGroundCrack?.({ x, z })
}
