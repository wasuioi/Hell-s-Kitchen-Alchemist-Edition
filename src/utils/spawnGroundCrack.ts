// Thin wrapper around the global ground-crack spawn hook set up by
// GroundCracks.tsx. Lives outside the component file so importers don't
// break Fast Refresh (react-refresh/only-export-components).

declare global {
  interface Window {
    __spawnGroundCrack?: (pos: { x: number; z: number }) => void
  }
}

export function spawnGroundCrack(x: number, z: number): void {
  if (typeof window === 'undefined') return
  window.__spawnGroundCrack?.({ x, z })
}
