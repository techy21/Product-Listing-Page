import { GRID_CLASS_NAME, GRID_COLUMNS } from "@/config/grid";

const PLACEHOLDER_ROWS = 2;
const placeholders = Array.from(
  { length: GRID_COLUMNS.desktop * PLACEHOLDER_ROWS },
  (_, index) => index,
);

export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Loading products</span>
      <div aria-hidden="true" className={`${GRID_CLASS_NAME} animate-pulse`}>
        {placeholders.map((index) => (
          <div
            key={index}
            className="flex flex-col gap-2 rounded-lg border border-gray-200 p-3 sm:p-4"
          >
            <div className="aspect-square rounded bg-gray-200" />
            <div className="h-10 rounded bg-gray-200 sm:h-12" />
            <div className="h-6 w-1/2 rounded bg-gray-200" />
            <div className="h-5 w-2/3 rounded bg-gray-200" />
            <div className="h-9 rounded bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}
