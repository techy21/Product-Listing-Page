export function PromoBanner({ title }: { title: string }) {
  return (
    <section className="rounded-lg border-2 border-dashed border-blue-500 bg-blue-50 px-4 py-12 text-center">
      <h2 className="text-xl font-semibold sm:text-2xl">{title}</h2>
    </section>
  );
}
