/// <reference types="vite/client" />

interface Window {
  /** Google tag (gtag.js), loaded in index.html. Absent if blocked by the visitor. */
  gtag?: (...args: unknown[]) => void;
}
