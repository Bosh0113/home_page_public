import type { ImageMetadata } from 'astro';

const all = import.meta.glob<{ default: ImageMetadata }>('/src/assets/img/**/*.{jpg,jpeg,png,JPG,PNG}', {
  eager: true,
});

const num = (p: string) => Number(p.match(/(\d+)\.\w+$/)?.[1] ?? 0);

/** All images in src/assets/img/<folder>/, sorted by their numeric file name. */
export function imagesIn(folder?: string): ImageMetadata[] {
  if (!folder) return [];
  const prefix = `/src/assets/img/${folder}/`;
  return Object.keys(all)
    .filter((k) => k.startsWith(prefix) && !k.slice(prefix.length).includes('/'))
    .sort((a, b) => num(a) - num(b))
    .map((k) => all[k].default);
}

export function image(path: string): ImageMetadata {
  const hit = all[`/src/assets/img/${path}`];
  if (!hit) throw new Error(`Image not found: ${path}`);
  return hit.default;
}
