// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/select/index.js'
import type HSSelect from '@preline/select/index.js'

declare global {
    interface Window {
        HSSelect: typeof HSSelect
    }
}

export default window.HSSelect
