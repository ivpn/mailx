// See the @preline/* alias in vite.config.ts for why this module exists.
import '@preline/accordion/index.js'
import type HSAccordion from '@preline/accordion/index.js'

declare global {
    interface Window {
        HSAccordion: typeof HSAccordion
    }
}

export default window.HSAccordion
