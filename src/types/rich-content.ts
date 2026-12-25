/** The props of each content type. Add a new type here first. */
export type RichContentPropsMap = {
  "promo-banner": { title: string };
};

export type RichContentType = keyof RichContentPropsMap;

/** One block of content in the grid. The type decides which props it needs. */
export type RichContentBlock<T extends RichContentType = RichContentType> = {
  [K in T]: {
    id: string;
    type: K;
    /** Counts product rows. 2 means after the second row of products. */
    afterRow: number;
    props: RichContentPropsMap[K];
  };
}[T];
