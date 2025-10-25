"use client";
import Link from "next/link";
import { useState } from "react";

const categories = [
  { name: "Birthday Cakes", slug: "birthday" },
  { name: "Wedding Cakes", slug: "wedding" },
  { name: "Cupcakes", slug: "cupcakes" },
  { name: "Custom Cakes", slug: "custom" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 border-b border-black/5">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-2 focus:outline-none">
          <span className="rounded-md bg-pastel-pink px-2 py-1 text-sm font-semibold text-accent-contrast">Sweet</span>
          <span className="font-serif text-xl">Crumbs</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="text-sm hover:underline underline-offset-4">
              {c.name}
            </Link>
          ))}
          <Link href="/blog" className="text-sm hover:underline underline-offset-4">Blog</Link>
          <Link href="/contact" className="text-sm hover:underline underline-offset-4">Contact</Link>
        </nav>

        <div className="flex items-center gap-2">
          <form action="/search" className="hidden sm:block" role="search" aria-label="site">
            <label htmlFor="q" className="sr-only">Search</label>
            <input id="q" name="q" placeholder="Search cakes..." className="rounded-full border px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </form>
          <Link href="/cart" className="rounded-full px-3 py-1 text-sm bg-accent text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent">Cart</Link>
          <button className="md:hidden rounded p-2 focus:outline-none focus:ring-2 focus:ring-accent" aria-expanded={open} aria-controls="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
            <span className="block h-0.5 w-5 bg-current mb-1"></span>
            <span className="block h-0.5 w-5 bg-current mb-1"></span>
            <span className="block h-0.5 w-5 bg-current"></span>
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`${open ? "block" : "hidden"} md:hidden border-t bg-white`}>
        <nav className="container py-3 flex flex-col gap-2" aria-label="Mobile Primary">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="py-2">
              {c.name}
            </Link>
          ))}
          <Link href="/blog" className="py-2">Blog</Link>
          <Link href="/contact" className="py-2">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
