import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main>
        <Hero />
        <section className="container py-12">
          <h2 className="font-serif text-2xl">Shop by Category</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {["birthday", "wedding", "cupcakes", "custom"].map((slug) => (
              <a key={slug} href={`/categories/${slug}`} className="group relative rounded-xl overflow-hidden border">
                <div className="aspect-[4/3] bg-pastel-blue/50 group-hover:opacity-90" />
                <div className="absolute inset-0 flex items-end p-3">
                  <span className="rounded bg-white/90 px-2 py-1 text-sm capitalize">{slug.replace("-", " ")}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
