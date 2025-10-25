import products from "@/data/products.json";

export default function SearchPage({ searchParams }: { searchParams: { q?: string } }) {
  const q = (searchParams.q || "").toLowerCase();
  const results = q
    ? products.filter((p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    : [];

  return (
    <main className="min-h-screen bg-pastel-cream p-6">
      <div className="container">
        <h1 className="font-serif text-3xl">Search</h1>
        {q && <p className="mt-2 text-sm text-neutral-700">Results for “{q}”</p>}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((p) => (
            <a href={`/product/${p.slug}`} key={p.id} className="rounded-xl border bg-white p-3">
              <div className="aspect-square bg-white/50" />
              <p className="mt-2 font-medium">{p.name}</p>
              <p className="text-sm">${(p.price / 100).toFixed(2)}</p>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
