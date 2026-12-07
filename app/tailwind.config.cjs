// Preline's hs-* variants. Preline >= 3 ships them only as Tailwind 4 `@custom-variant` CSS
// (node_modules/@preline/<name>/variants.css) and no longer has a Tailwind 3 plugin, so these are
// ported by hand from the 5.1.0 variants.css of every @preline package the app imports. Re-check
// them against those files when upgrading Preline.
//
// A state on the element itself is written `.open&`, not `&.open` as in variants.css. Both match
// the same element when used as a class, but under @apply Tailwind 3 substitutes the whole parent
// selector for `&`: in `.hs-overlay { & > div { @apply hs-overlay-open:opacity-100 } }` the suffix
// form yields `.hs-overlay > div.open` (never matches, so modals open invisible) while the prefix
// form yields `.open.hs-overlay > div`, which is what the Preline 2.x plugin generated.
const prelineVariants = {
  // @preline/accordion
  'hs-accordion-active': [
    '.hs-accordion.active&',
    '.hs-accordion.active>&',
    '.hs-accordion.active>.hs-accordion-toggle &',
    '.hs-accordion.active>.hs-accordion-heading>.hs-accordion-toggle &',
    '.hs-accordion.active>.hs-accordion-toggle&',
    '.hs-accordion.active>.hs-accordion-heading>.hs-accordion-toggle&',
    '.hs-accordion.active .hs-accordion-force-active&',
  ],
  'hs-accordion-selected': ['.hs-accordion .selected&'],
  'hs-accordion-outside-active': ['.active&'],
  // @preline/dropdown
  'hs-dropdown-open': [
    '.hs-dropdown-menu.open&',
    '.hs-dropdown.open>&',
    '.hs-dropdown.open>.hs-dropdown-toggle &',
    '.hs-dropdown.open>.hs-dropdown-menu>&',
  ],
  'hs-dropdown-item-disabled': ['.hs-dropdown.open>.hs-dropdown-menu .disabled&'],
  'hs-dropdown-item-checked': [
    ".hs-dropdown.open .hs-dropdown-menu [aria-checked='true'] &",
    ".hs-dropdown.open .hs-dropdown-menu [aria-checked='true']&",
  ],
  // @preline/overlay
  'hs-overlay-open': ['.open&', '.open &'],
  'hs-overlay-layout-open': ['.hs-overlay-body-open&', '.hs-overlay-body-open &'],
  'hs-overlay-minified': ['.minified&', '.minified &', '.hs-overlay-minified &'],
  'hs-overlay-backdrop-open': ['.hs-overlay-backdrop&', '.hs-overlay-backdrop &'],
  // @preline/select
  'hs-selected': ['.selected&', '.selected &'],
  'hs-select-disabled': ['.disabled&', '.disabled &'],
  'hs-select-active': ['.active&', '.active &'],
  'hs-select-opened': ['.opened&'],
  // @preline/tabs
  'hs-tab-active': ['[data-hs-tab].active&', '[data-hs-tab].active &'],
  // @preline/tooltip
  'hs-tooltip-shown': ['.hs-tooltip-content.show&', '.hs-tooltip.show &'],
}

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    // Classes Preline adds from JS at runtime.
    "./node_modules/@preline/*/index.js",
  ],
  theme: {
    extend: {
      colors: {
        "light-gray": {
          1: '#fcfcfd',
          2: '#f9f9fb',
          3: '#eff0f3',
          4: '#e7e8ec',
          5: '#e0e1e6',
          6: '#d8d9e0',
          7: '#cdced7',
          8: '#b9bbc6',
          9: '#8b8d98',
          10: '#80828d',
          11: '#62636c',
          12: '#281d1d',
        },
        "light-neutral": {
          1: '#fcfcfc',
          2: '#f9f9f9',
          3: '#f1f1f1',
          4: '#e8e8e8',
          5: '#e0e0e0',
          6: '#d8d8d8',
          7: '#cecece',
          8: '#bbbbbb',
          9: '#8d8d8d',
          10: '#838383',
          11: '#646464',
          12: '#202020',
        },
        "light-blue": {
          1: '#fbfdff',
          2: '#f5f9ff',
          3: '#e9f3ff',
          4: '#d9ecff',
          5: '#c7e2ff',
          6: '#b1d5ff',
          7: '#97c3ff',
          8: '#6faaff',
          9: '#007aff',
          10: '#006cf0',
          11: '#0068eb',
          12: '#04316a',
        },
        "light-blue-alpha": {
          1: 'rgba(0, 128, 255, 1.18)',
          2: 'rgba(0, 102, 255, 3.92)',
          3: 'rgba(0, 116, 255, 0.0863)',
          4: 'rgba(0, 128, 255, 14.899999999999999)',
          5: 'rgba(0, 123, 255, 21.959999999999997)',
          6: 'rgba(0, 118, 255, 30.59)',
          7: 'rgba(0, 108, 255, 40.78)',
          8: 'rgba(0, 105, 255, 56.47)',
          9: '#007aff',
          10: '#006cf0',
          11: '#0068eb',
          12: 'rgba(0, 46, 104, 98.42999999999999)',
        },
        "dark-gray": {
          1: '#111113',
          2: '#19191b',
          3: '#222325',
          4: '#292a2e',
          5: '#303136',
          6: '#393a40',
          7: '#46484f',
          8: '#5f606a',
          9: '#6c6e79',
          10: '#797b86',
          11: '#b2b3bd',
          12: '#1e1f24',
        },
        "dark-neutral": {
          1: '#0f0f0f',
          2: '#191919',
          3: '#222222',
          4: '#292929',
          5: '#313131',
          6: '#3a3a3a',
          7: '#484848',
          8: '#606060',
          9: '#6e6e6e',
          10: '#7b7b7b',
          11: '#b4b4b4',
          12: '#eeeeee',
        },
        "dark-blue": {
          1: '#09111d',
          2: '#0e1827',
          3: '#0b264c',
          4: '#032f68',
          5: '#093b7b',
          6: '#15488d',
          7: '#1f57a4',
          8: '#2567c2',
          9: '#007aff',
          10: '#006cf0',
          11: '#7ab6ff',
          12: '#cce3ff',
        },
        "semantic-information": {
          900: '#082052',
          800: '#0a2a6b',
          700: '#0d388f',
          600: '#104bbf',
          500: '#1665ff',
          400: '#689aff',
          300: '#9ebeff',
          200: '#bed4ff',
          100: '#d5e3fe',
          50: '#e8efff',
          25: '#f3f7ff',
        },
        "semantic-success": {
          900: '#003e20',
          800: '#00522a',
          700: '#016d39',
          600: '#00924c',
          500: '#03c365',
          400: '#5ad89b',
          300: '#95e6be',
          200: '#b8eed4',
          100: '#d1f4e3',
          50: '#e5f9ef',
          25: '#f2fcf7',
        },
        "semantic-warning": {
          900: '#4e3900',
          800: '#674b00',
          700: '#886500',
          600: '#b88500',
          500: '#f5b201',
          400: '#f8cd58',
          300: '#fbdf95',
          200: '#fce9b9',
          100: '#fdf1d1',
          50: '#fef7e5',
          25: '#fffbf2',
        },
        "semantic-danger": {
          900: '#530012',
          800: '#6c0018',
          700: '#8f0020',
          600: '#bf012b',
          500: '#ff0039',
          400: '#ff597e',
          300: '#ff94ac',
          200: '#ffb8c8',
          100: '#ffd1db',
          50: '#ffe5eb',
          25: '#fff2f5',
        },
      },
    },
  },
  plugins: [
    ({ addVariant }) => {
      for (const [name, selectors] of Object.entries(prelineVariants)) addVariant(name, selectors)
    },
    require("@tailwindcss/forms")({
      strategy: 'class',
    }),
  ],
  darkMode: 'selector',
}
