import '@testing-library/jest-dom'

// jsdom does not implement matchMedia, which sonner's Toaster calls on mount.
// Real browsers have it; this keeps component tests from tripping over the gap.
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }),
})
