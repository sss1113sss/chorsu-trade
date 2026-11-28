// The component was originally written for the Claude.ai artifact runtime, which
// provides a small persistent key-value API at `window.storage`. Outside that
// runtime this API doesn't exist, so we polyfill it here with plain
// localStorage — same get/set/delete shape, just backed by the browser instead
// of Claude's storage.
if (!window.storage) {
  window.storage = {
    async get(key) {
      const value = localStorage.getItem(key);
      if (value === null) return null;
      return { key, value, shared: false };
    },
    async set(key, value) {
      localStorage.setItem(key, value);
      return { key, value, shared: false };
    },
    async delete(key) {
      const existed = localStorage.getItem(key) !== null;
      localStorage.removeItem(key);
      return { key, deleted: existed, shared: false };
    },
    async list(prefix = "") {
      const keys = Object.keys(localStorage).filter((k) => k.startsWith(prefix));
      return { keys, prefix, shared: false };
    },
  };
}
