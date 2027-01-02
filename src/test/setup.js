// Setup file para configurar el ambiente de testing
import '@testing-library/jest-dom'

// Node 22+/25 ships an experimental globalThis.localStorage stub without
// --localstorage-file where methods like .clear() are undefined under jsdom.
if (
  typeof globalThis.localStorage === 'undefined' ||
  typeof globalThis.localStorage.clear !== 'function'
) {
  let store = Object.create(null)
  const memoryStorage = {
    getItem(key) {
      const k = String(key)
      return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null
    },
    setItem(key, value) {
      store[String(key)] = String(value)
    },
    removeItem(key) {
      delete store[String(key)]
    },
    clear() {
      store = Object.create(null)
    },
    key(index) {
      return Object.keys(store)[index] ?? null
    },
    get length() {
      return Object.keys(store).length
    },
  }
  Object.defineProperty(globalThis, 'localStorage', {
    value: memoryStorage,
    configurable: true,
    writable: true,
  })
  if (typeof window !== 'undefined') {
    Object.defineProperty(window, 'localStorage', {
      value: memoryStorage,
      configurable: true,
      writable: true,
    })
  }
}
