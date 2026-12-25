import { imageSizes } from "./data/imageSizes";

/** srcSet for the site's own photos, so phones download the small file. */
export function srcSetFor(src: string): string | undefined {
  const name = src.match(/^\/images\/(.+)\.webp$/)?.[1];
  const sizes = name ? imageSizes[name] : undefined;
  return sizes ? `/images/${name}-m.webp ${sizes[0]}w, ${src} ${sizes[1]}w` : undefined;
}

/** A photo as wide as the screen. Phones have very dense screens: 75vw is still sharp and much lighter. */
export const FULL_WIDTH = "(max-width: 640px) 75vw, 100vw";
/** A photo in the card grids: one, two, then three columns. */
export const CARD_WIDTH = "(min-width: 1280px) 400px, (min-width: 640px) 50vw, 75vw";
