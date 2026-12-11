"use client"

import { useEffect, useState } from "react"

// Start with CSS during hydration. Phone/in-app browsers keep that fallback so
// opening the card does not compete with another full-screen GPU renderer.
export function useEnhancedGraphics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(
      "(min-width: 768px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    )
    let supported: boolean | undefined
    const update = () => {
      if (media.matches && supported === undefined) {
        // Three.js requires WebGL2. An exposed API does not guarantee that the
        // browser can allocate a context (e.g. a disabled or exhausted GPU).
        try {
          const context = document.createElement("canvas").getContext("webgl2")
          supported = Boolean(context)
          context?.getExtension("WEBGL_lose_context")?.loseContext()
        } catch {
          supported = false
        }
      }
      setEnabled(media.matches && supported === true)
    }
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return enabled
}
