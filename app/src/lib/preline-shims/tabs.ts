// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/tabs/index.js'
import type HSTabs from '@preline/tabs/index.js'

declare global {
    interface Window {
        HSTabs: typeof HSTabs
    }
}

export default window.HSTabs
