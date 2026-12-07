// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/tooltip/index.js'
import type HSTooltip from '@preline/tooltip/index.js'

declare global {
    interface Window {
        HSTooltip: typeof HSTooltip
    }
}

export default window.HSTooltip
