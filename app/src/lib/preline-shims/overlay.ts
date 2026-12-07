// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/overlay/index.js'
import type HSOverlay from '@preline/overlay/index.js'

declare global {
    interface Window {
        HSOverlay: typeof HSOverlay
    }
}

export default window.HSOverlay
