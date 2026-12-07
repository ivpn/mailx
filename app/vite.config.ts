/// <reference types="vitest/config" />
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: [
      // Since 5.x the @preline/* entry files (index.js) export nothing: they only register the class
      // as window.HS<Name> and install its window `load` autoInit and global handlers, while their
      // typings still declare a default export. The `non-auto` entry does export the class, but
      // without those handlers (overlay's Escape/backdrop handling among them). Each shim imports
      // index.js for its side effects and re-exports window.HS<Name>, so the bare
      // `import dropdown from '@preline/dropdown'` yields the class with those handlers installed
      // (vi.mock('@preline/...') in specs goes through here too). Exact match only: the shims
      // import '@preline/<name>/index.js' themselves.
      {
        find: /^@preline\/(accordion|dropdown|overlay|select|tabs|tooltip)$/,
        replacement: fileURLToPath(new URL('./src/lib/preline-shims/$1.ts', import.meta.url)),
      },
    ],
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./vitest.setup.ts'],
  },
})
