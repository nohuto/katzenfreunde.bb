import type { ImageMetadata } from 'astro';

const sources = import.meta.glob<{ default: ImageMetadata }>(
  '../image-sources/**/*.{jpg,png,webp}',
  { eager: true },
);

const photos = new Map(
  Object.entries(sources).map(([path, source]) => [
    path.replace(/^.*\/|\.\w+$/g, ''),
    source.default,
  ]),
);

export function photo(name: string): ImageMetadata {
  const source = photos.get(name);
  if (!source) throw new Error(`Missing photo: ${name}`);
  return source;
}
