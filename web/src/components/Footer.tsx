export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-white">
      <div className="container py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-pastel-pink px-2 py-1 text-sm font-semibold text-accent-contrast">Sweet</span>
            <span className="font-serif text-xl">Crumbs</span>
          </div>
          <p className="mt-3 text-sm text-neutral-600">Artisanal cakes, lovingly crafted in small batches.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2 text-sm">
            <li><a className="hover:underline" href="/contact">Contact</a></li>
            <li><a className="hover:underline" href="/blog">Blog</a></li>
            <li><a className="hover:underline" href="/categories/birthday">Birthday Cakes</a></li>
            <li><a className="hover:underline" href="/categories/wedding">Wedding Cakes</a></li>
          </ul>
        </nav>
        <div className="text-sm text-neutral-600">
          <p>© {new Date().getFullYear()} Sweet Crumbs. All rights reserved.</p>
          <p className="mt-2">123 Bakery Lane, Sweet City</p>
        </div>
      </div>
    </footer>
  );
}
