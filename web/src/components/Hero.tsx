import Image from "next/image";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <Image
          src="/window.svg"
          alt="An assortment of beautifully decorated cakes and cupcakes"
          fill
          className="object-cover"
          priority
        />
      </div>
      <div className="relative container py-20 md:py-32 lg:py-40">
        <div className="max-w-2xl rounded-xl bg-white/80 p-6 md:p-10 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60">
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">Handcrafted Cakes for Every Celebration</h1>
          <p className="mt-4 text-lg text-neutral-700">From whimsical birthdays to elegant weddings, our artisanal cakes are baked to delight. Custom flavors, premium ingredients, and stunning designs.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/categories/birthday" className="rounded-full bg-accent px-5 py-2 text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-accent">Shop Birthday</Link>
            <Link href="/categories/wedding" className="rounded-full border px-5 py-2 hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-accent">Wedding Cakes</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
