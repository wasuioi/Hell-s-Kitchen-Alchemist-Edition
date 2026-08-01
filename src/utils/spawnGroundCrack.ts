// Extracted from GroundCracks.tsx so that file only exports its component
// (satisfies react-refresh/only-export-components). The actual crack pool
// is still owned by the <GroundCracks/> component; this is the thin
// global-hook wrapper other modules call.

declare global {
  interface Window {
    __spawnGroundCrack?: (pos: { x: number; z: number }) => void
  }
}

export function spawnGroundCrack(x: number, z: number) {
  window.__spawnGroundCrack?.({ x, z })
}
