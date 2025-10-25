import { notFound } from "next/navigation";
import posts from "@/data/blog.json";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function BlogPost({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.slug === params.slug);
  if (!post) return notFound();
  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-10 prose max-w-none">
        <h1 className="font-serif">{post.title}</h1>
        <article dangerouslySetInnerHTML={{ __html: post.html }} />
      </main>
      <Footer />
    </div>
  );
}
