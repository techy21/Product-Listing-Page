// Keep these three in sync. Tailwind's "lg" starts at 64rem.
export const GRID_COLUMNS = { mobile: 2, desktop: 4 };
export const GRID_CLASS_NAME = "grid grid-cols-2 gap-4 lg:grid-cols-4";
export const DESKTOP_MEDIA_QUERY = "(min-width: 64rem)";

/** How many products to show at first, and to add on each scroll. */
export const PAGE_SIZE = 8;

/** Tells the browser how wide a tile image is, so it downloads the right size. */
export const TILE_IMAGE_SIZES = "(min-width: 64rem) 25vw, 50vw";
