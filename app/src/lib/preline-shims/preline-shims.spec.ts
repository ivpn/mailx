import { describe, expect, it } from 'vitest'
import accordion from '@preline/accordion'
import dropdown from '@preline/dropdown'
import overlay from '@preline/overlay'
import select from '@preline/select'
import tabs from '@preline/tabs'
import tooltip from '@preline/tooltip'

// A Preline upgrade that changes what its entry files export breaks the app only at runtime
// (`X.autoInit is not a function`); the build still passes. These go through the vite.config.ts
// alias exactly as the components do.
describe('@preline/* imports', () => {
    it.each([
        ['accordion', accordion, 'HSAccordion'],
        ['dropdown', dropdown, 'HSDropdown'],
        ['overlay', overlay, 'HSOverlay'],
        ['select', select, 'HSSelect'],
        ['tabs', tabs, 'HSTabs'],
        ['tooltip', tooltip, 'HSTooltip'],
    ] as const)('%s default-exports the plugin class', (_, plugin, global) => {
        expect(typeof plugin).toBe('function')
        expect(typeof plugin.autoInit).toBe('function')
        expect(typeof plugin.getInstance).toBe('function')
        expect(plugin).toBe((window as unknown as Record<string, unknown>)[global])
    })

    it('exposes the statics src/lib/preline.ts and the components call', () => {
        expect(typeof dropdown.closeCurrentlyOpened).toBe('function')
        expect(typeof overlay.open).toBe('function')
        expect(typeof overlay.close).toBe('function')
        expect(typeof tooltip.show).toBe('function')
        expect(typeof accordion.hide).toBe('function')
    })
})
