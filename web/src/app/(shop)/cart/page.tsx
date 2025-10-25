"use client";
import Link from "next/link";
import products from "@/data/products.json";
import { useEffect, useMemo, useState } from "react";
import { CartItem } from "@/lib/types";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function format(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [code, setCode] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("cart");
    setItems(raw ? JSON.parse(raw) : []);
  }, []);

  const enriched = useMemo(() => {
    return items.map((i) => ({
      ...i,
      product: products.find((p) => p.id === i.productId)!,
    }));
  }, [items]);

  const subtotal = enriched.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const discount = code.trim().toUpperCase() === "SWEET10" ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;

  const updateQty = (pid: string, q: number) => {
    const next = items.map((i) => (i.productId === pid ? { ...i, quantity: Math.max(1, q) } : i));
    setItems(next);
    localStorage.setItem("cart", JSON.stringify(next));
  };

  const removeItem = (pid: string) => {
    const next = items.filter((i) => i.productId !== pid);
    setItems(next);
    localStorage.setItem("cart", JSON.stringify(next));
  };

  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-4">
          <h1 className="font-serif text-3xl">Your Cart</h1>
          {enriched.length === 0 ? (
            <p>Your cart is empty. <Link href="/" className="underline">Start shopping</Link>.</p>
          ) : (
            enriched.map((i) => (
              <div key={i.productId} className="grid grid-cols-5 gap-4 items-center rounded-xl border bg-white p-3">
                <div className="col-span-3">
                  <p className="font-medium">{i.product.name}</p>
                  <p className="text-sm text-neutral-600">{Object.entries(i.selectedOptions || {}).map(([k, v]) => `${k}: ${v}`).join(", ")}</p>
                </div>
                <input type="number" min={1} value={i.quantity} onChange={(e) => updateQty(i.productId, Number(e.target.value))} className="w-20 rounded-md border px-2 py-1" aria-label={`Quantity for ${i.product.name}`} />
                <div className="text-right">
                  <p>{format(i.product.price * i.quantity)}</p>
                  <button onClick={() => removeItem(i.productId)} className="text-sm underline mt-1">Remove</button>
                </div>
              </div>
            ))
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border bg-white p-4">
            <h2 className="font-serif text-xl">Order Summary</h2>
            <div className="mt-2 text-sm space-y-1">
              <div className="flex justify-between"><span>Subtotal</span><span>{format(subtotal)}</span></div>
              <div className="flex justify-between"><span>Discount</span><span>-{format(discount)}</span></div>
              <div className="flex justify-between font-medium"><span>Total</span><span>{format(total)}</span></div>
            </div>

            <div className="mt-4">
              <label htmlFor="code" className="text-sm">Discount code</label>
              <input id="code" value={code} onChange={(e) => setCode(e.target.value)} className="mt-1 w-full rounded-md border px-3 py-2" placeholder="Enter code (try SWEET10)" />
            </div>

            <Link href="/checkout" className="mt-4 block text-center rounded-full bg-accent px-5 py-3 text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent">Checkout</Link>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
