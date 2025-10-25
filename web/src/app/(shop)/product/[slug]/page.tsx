"use client";
import { useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import products from "@/data/products.json";
import { Product } from "@/lib/types";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products.find((p) => p.slug === params.slug) as Product | undefined;
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>({});

  if (!product) return null;

  const addToCart = () => {
    const raw = localStorage.getItem("cart");
    const cart = raw ? JSON.parse(raw) : [];
    cart.push({ productId: product.id, quantity, selectedOptions: selected });
    localStorage.setItem("cart", JSON.stringify(cart));
    window.location.href = "/cart";
  };

  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="grid grid-cols-4 gap-2">
          <div className="relative col-span-4 aspect-square rounded-xl overflow-hidden bg-white">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover" priority />
          </div>
        </div>
        <div>
          <h1 className="font-serif text-3xl">{product.name}</h1>
          <p className="mt-2 text-neutral-700">{product.description}</p>
          <p className="mt-2" aria-label={`${product.rating} out of 5 stars`}>
            {"★".repeat(Math.round(product.rating))} <span className="text-sm text-neutral-600">({product.ratingCount})</span>
          </p>
          <p className="mt-4 text-2xl font-semibold">${(product.price / 100).toFixed(2)}</p>

          {product.options.map((opt) => (
            <div key={opt.id} className="mt-4">
              <label className="block text-sm font-medium mb-1">{opt.name}</label>
              <select
                className="w-full rounded-md border px-3 py-2"
                value={selected[opt.name] || ""}
                onChange={(e) => setSelected((s) => ({ ...s, [opt.name]: e.target.value }))}
                aria-label={opt.name}
              >
                <option value="" disabled>
                  Choose {opt.name.toLowerCase()}
                </option>
                {opt.values.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          ))}

          <div className="mt-4 flex items-center gap-3">
            <label htmlFor="qty" className="text-sm">Quantity</label>
            <input
              id="qty"
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
              className="w-20 rounded-md border px-3 py-2"
            />
          </div>

          <button onClick={addToCart} className="mt-6 rounded-full bg-accent px-6 py-3 text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent">
            Add to Cart
          </button>

          <div className="mt-8">
            <h2 className="font-serif text-xl">Ingredients</h2>
            <ul className="mt-2 list-disc pl-6 text-sm text-neutral-700">
              {product.ingredients.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
