import type { AbsolooApi } from './index'

declare global {
  interface Window {
    absoloo: AbsolooApi
  }
}

export {}
