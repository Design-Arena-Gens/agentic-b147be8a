import { cookies } from "next/headers";

export default async function AdminPage() {
  const cookieStore = await cookies();
  const user = cookieStore.get("user")?.value ? JSON.parse(cookieStore.get("user")!.value) : null;
  return (
    <main className="min-h-screen bg-pastel-cream p-6">
      <div className="mx-auto max-w-4xl space-y-4">
        <h1 className="font-serif text-3xl">Admin Dashboard</h1>
        <p>Welcome{user?.name ? `, ${user.name}` : ""}. Here you can manage products, orders, and users. (Demo)</p>
      </div>
    </main>
  );
}
