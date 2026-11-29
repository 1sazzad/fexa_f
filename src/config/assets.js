// Resolve public assets against the active Vite deployment base.
export function publicAsset(path) {
  return import.meta.env.BASE_URL + path.replace(/^\/+/, "");
}
