"use client";
import { useEffect, useState } from "react";
import { Address, CartItem } from "@/lib/types";
import products from "@/data/products.json";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function emptyAddress(): Address {
  return { fullName: "", line1: "", city: "", state: "", postalCode: "", country: "" };
}

export default function CheckoutPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [shipping, setShipping] = useState<Address>(emptyAddress());
  const [billing, setBilling] = useState<Address>(emptyAddress());
  const [payment, setPayment] = useState<"card" | "paypal">("card");
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("cart");
    setItems(raw ? JSON.parse(raw) : []);
  }, []);

  const subtotal = items.reduce((sum, i) => sum + (products.find((p) => p.id === i.productId)?.price || 0) * i.quantity, 0);

  return (
    <div className="min-h-screen bg-pastel-cream">
      <Navbar />
      <main className="container py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
          <h1 className="font-serif text-3xl">Checkout</h1>

          <nav aria-label="Progress" className="flex gap-2 text-sm">
            <span className={`px-3 py-1 rounded-full ${step >= 1 ? "bg-accent text-white" : "bg-black/10"}`}>Shipping</span>
            <span className={`px-3 py-1 rounded-full ${step >= 2 ? "bg-accent text-white" : "bg-black/10"}`}>Billing</span>
            <span className={`px-3 py-1 rounded-full ${step >= 3 ? "bg-accent text-white" : "bg-black/10"}`}>Payment</span>
          </nav>

          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-labelledby="shipping-heading">
              <h2 id="shipping-heading" className="sr-only">Shipping Address</h2>
              {(["fullName","line1","city","state","postalCode","country"] as const).map((k) => (
                <div key={k} className="flex flex-col">
                  <label className="text-sm mb-1 capitalize" htmlFor={`ship-${k}`}>{k}</label>
                  <input id={`ship-${k}`} required value={(shipping as any)[k] || ""} onChange={(e) => setShipping((s) => ({ ...s, [k]: e.target.value }))} className="rounded-md border px-3 py-2" />
                </div>
              ))}
              <div className="md:col-span-2">
                <button className="rounded-full bg-accent px-5 py-2 text-white">Continue to Billing</button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }} className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-labelledby="billing-heading">
              <h2 id="billing-heading" className="sr-only">Billing Address</h2>
              {(["fullName","line1","city","state","postalCode","country"] as const).map((k) => (
                <div key={k} className="flex flex-col">
                  <label className="text-sm mb-1 capitalize" htmlFor={`bill-${k}`}>{k}</label>
                  <input id={`bill-${k}`} required value={(billing as any)[k] || ""} onChange={(e) => setBilling((s) => ({ ...s, [k]: e.target.value }))} className="rounded-md border px-3 py-2" />
                </div>
              ))}
              <div className="md:col-span-2">
                <button className="rounded-full bg-accent px-5 py-2 text-white">Continue to Payment</button>
              </div>
            </form>
          )}

          {step === 3 && (
            <form onSubmit={(e) => { e.preventDefault(); alert("Order placed! (demo)"); localStorage.removeItem("cart"); window.location.href = "/"; }} className="space-y-4" aria-labelledby="payment-heading">
              <h2 id="payment-heading" className="sr-only">Payment</h2>
              <div className="flex gap-3">
                <label className="inline-flex items-center gap-2"><input type="radio" name="pm" checked={payment === "card"} onChange={() => setPayment("card")} /> Credit Card</label>
                <label className="inline-flex items-center gap-2"><input type="radio" name="pm" checked={payment === "paypal"} onChange={() => setPayment("paypal")} /> PayPal</label>
              </div>
              <button className="rounded-full bg-accent px-5 py-2 text-white">Place Order</button>
            </form>
          )}
        </section>

        <aside className="space-y-4">
          <div className="rounded-xl border bg-white p-4">
            <h2 className="font-serif text-xl">Summary</h2>
            <div className="mt-2 flex justify-between"><span>Subtotal</span><span>${(subtotal / 100).toFixed(2)}</span></div>
          </div>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
