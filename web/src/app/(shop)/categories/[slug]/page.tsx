import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import products from "@/data/products.json";

const categoryNames: Record<string, string> = {
  birthday: "Birthday Cakes",
  wedding: "Wedding Cakes",
  cupcakes: "Cupcakes",
  custom: "Custom Cakes",
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const name = categoryNames[params.slug];
  if (!name) return notFound();

  const filtered = products.filter((p) => p.category === params.slug);

  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-10">
        <h1 className="font-serif text-3xl">{name}</h1>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => (
            <Link key={p.id} href={`/product/${p.slug}`} className="group rounded-xl border overflow-hidden bg-white">
              <div className="relative aspect-square">
                <Image src={p.images[0]} alt={p.name} fill className="object-cover" loading="lazy" />
              </div>
              <div className="p-3">
                <h3 className="line-clamp-1" aria-describedby={`rating-${p.id}`}>{p.name}</h3>
                <p className="mt-1 text-sm text-neutral-600 line-clamp-2">{p.description}</p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-medium">${(p.price / 100).toFixed(2)}</span>
                  <span id={`rating-${p.id}`} aria-label={`${p.rating} out of 5 stars`}>
                    {"★".repeat(Math.round(p.rating))}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
