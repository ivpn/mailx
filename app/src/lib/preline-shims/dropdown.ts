// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/dropdown/index.js'
import type HSDropdown from '@preline/dropdown/index.js'

declare global {
    interface Window {
        HSDropdown: typeof HSDropdown
    }
}

export default window.HSDropdown
