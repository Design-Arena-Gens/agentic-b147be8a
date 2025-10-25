"use client";
import { useEffect, useState } from "react";
import { Address, Order } from "@/lib/types";

export default function ProfilePage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);

  useEffect(() => {
    const o = localStorage.getItem("orders");
    const a = localStorage.getItem("addresses");
    setOrders(o ? JSON.parse(o) : []);
    setAddresses(a ? JSON.parse(a) : []);
  }, []);

  return (
    <main className="min-h-screen bg-pastel-cream p-6">
      <div className="mx-auto max-w-4xl grid md:grid-cols-2 gap-6">
        <section className="rounded-xl border bg-white p-4">
          <h2 className="font-serif text-xl">Order History</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-neutral-700">No orders yet.</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm">
              {orders.map((o) => (
                <li key={o.id} className="flex justify-between">
                  <span>{new Date(o.createdAt).toLocaleDateString()} · {o.status}</span>
                  <span>${(o.totalCents / 100).toFixed(2)}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section className="rounded-xl border bg-white p-4">
          <h2 className="font-serif text-xl">Saved Addresses</h2>
          {addresses.length === 0 ? (
            <p className="text-sm text-neutral-700">No saved addresses.</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm">
              {addresses.map((a, idx) => (
                <li key={idx}>{a.fullName}, {a.line1}, {a.city}</li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}
