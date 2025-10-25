export default function ContactPage() {
  return (
    <div className="min-h-screen bg-pastel-cream">
      <main className="container py-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        <section>
          <h1 className="font-serif text-3xl">Contact Us</h1>
          <p className="mt-2 text-neutral-700">We love to hear from you. Send us a message and we’ll get back soon.</p>
          <form className="mt-6 space-y-4" aria-label="Contact form">
            <div>
              <label htmlFor="name" className="text-sm">Name</label>
              <input id="name" className="mt-1 w-full rounded-md border px-3 py-2" required />
            </div>
            <div>
              <label htmlFor="email" className="text-sm">Email</label>
              <input id="email" type="email" className="mt-1 w-full rounded-md border px-3 py-2" required />
            </div>
            <div>
              <label htmlFor="message" className="text-sm">Message</label>
              <textarea id="message" className="mt-1 w-full rounded-md border px-3 py-2" rows={5} required />
            </div>
            <button className="rounded-full bg-accent px-5 py-2 text-white">Send</button>
          </form>
        </section>
        <section>
          <div className="rounded-xl overflow-hidden border aspect-video bg-white">
            <iframe
              title="Google Map"
              width="100%"
              height="100%"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.835434509374!2d144.95373531550415!3d-37.816279742011446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ5JzAwLjYiUyAxNDTCsDU3JzE0LjQiRQ!5e0!3m2!1sen!2s!4v1614030000000"></iframe>
          </div>
          <div className="mt-4 text-sm text-neutral-700">
            <p><strong>Phone:</strong> (555) 123-4567</p>
            <p><strong>Address:</strong> 123 Bakery Lane, Sweet City</p>
          </div>
        </section>
      </main>
    </div>
  );
}
