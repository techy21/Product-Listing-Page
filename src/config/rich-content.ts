import type { RichContentBlock } from "@/types/rich-content";

/** The content shown between the products. Change afterRow to move a block. */
export const RICH_CONTENT_BLOCKS: RichContentBlock[] = [
  {
    id: "discover-more",
    type: "promo-banner",
    afterRow: 2,
    props: { title: "Discover more products" },
  },
];
