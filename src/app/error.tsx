"use client";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 py-16 text-center">
      <p>Sorry, we could not load the products.</p>
      <button
        type="button"
        onClick={() => retry()}
        className="cursor-pointer rounded bg-blue-700 px-4 py-2 font-medium text-white hover:bg-blue-800"
      >
        Try again
      </button>
    </div>
  );
}
