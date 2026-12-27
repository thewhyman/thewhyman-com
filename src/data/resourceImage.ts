import map from './resourceImages.json';

/** Vendored preview image (og:image / YouTube thumbnail) for an external resource URL, if one was harvested. */
export function resourceImage(url?: string): string | undefined {
  return url ? (map.images as Record<string, string>)[url] : undefined;
}
