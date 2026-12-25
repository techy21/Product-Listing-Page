import type { ReactNode } from "react";
import { PromoBanner } from "@/components/promo-banner";
import type {
  RichContentBlock,
  RichContentPropsMap,
  RichContentType,
} from "@/types/rich-content";

type RichContentRegistry = {
  [T in RichContentType]: (props: RichContentPropsMap[T]) => ReactNode;
};

/** How to draw each content type. Add a new type here too. */
const registry: RichContentRegistry = {
  "promo-banner": (props) => <PromoBanner {...props} />,
};

export function RichContent<T extends RichContentType>({
  block,
}: {
  block: RichContentBlock<T>;
}) {
  const render = registry[block.type];
  return render(block.props);
}
