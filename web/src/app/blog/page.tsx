import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import posts from "@/data/blog.json";

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-10">
        <h1 className="font-serif text-3xl">From the Bakery</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="rounded-xl border bg-white p-4">
              <h3 className="font-medium">{p.title}</h3>
              <p className="text-sm text-neutral-600 line-clamp-3">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
